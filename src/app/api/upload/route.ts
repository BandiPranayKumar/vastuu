import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_BYTES = 4 * 1024 * 1024; // 4 MB
const UPLOAD_DIR = path.join(process.cwd(), ".vastuu-uploads");

function getExtension(mimeType: string, originalName: string): string {
  const fromName = path.extname(originalName || "").toLowerCase();
  if ([".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(fromName)) {
    return fromName;
  }
  switch (mimeType) {
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    case "image/gif":
      return ".gif";
    default:
      return ".jpg";
  }
}

async function uploadToCloudinary(
  buffer: Buffer,
  fileName: string,
  mimeType: string
): Promise<string | null> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloudName || (!uploadPreset && (!apiKey || !apiSecret))) {
    return null;
  }

  const form = new FormData();
  const blob = new Blob([new Uint8Array(buffer)], { type: mimeType });
  form.append("file", blob, fileName);
  form.append("folder", "vastuu-reports");

  if (apiKey && apiSecret) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const paramsToSign = `folder=vastuu-reports&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");
    form.append("api_key", apiKey);
    form.append("timestamp", timestamp);
    form.append("signature", signature);
  } else if (uploadPreset) {
    form.append("upload_preset", uploadPreset);
  }

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    {
      method: "POST",
      body: form,
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloudinary upload failed: ${errText}`);
  }

  const json = (await res.json()) as { secure_url?: string };
  return json.secure_url || null;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "Please attach an image file." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Unsupported image format. Please upload JPG, PNG, WebP, or GIF.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { success: false, error: "Image must be 4 MB or smaller." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");

    // 1. Upload to Cloudinary CDN if credentials are configured
    try {
      const cloudUrl = await uploadToCloudinary(buffer, file.name, file.type);
      if (cloudUrl) {
        return NextResponse.json(
          {
            success: true,
            url: cloudUrl,
            provider: "cloudinary",
            sha256,
          },
          { status: 201 }
        );
      }
    } catch (cloudErr) {
      console.error("Cloudinary upload error, checking fallback:", cloudErr);
    }

    // 2. Fallback: persist file cleanly in .vastuu-uploads and serve via /api/uploads/[filename]
    const ext = getExtension(file.type, file.name);
    const safeFilename = `img-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;

    try {
      if (!fs.existsSync(UPLOAD_DIR)) {
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      }
      fs.writeFileSync(path.join(UPLOAD_DIR, safeFilename), buffer);

      return NextResponse.json(
        {
          success: true,
          url: `/api/uploads/${safeFilename}`,
          provider: "local-storage",
          sha256,
        },
        { status: 201 }
      );
    } catch {
      // 3. Last-resort read-only filesystem fallback: data URL
      const base64 = buffer.toString("base64");
      return NextResponse.json(
        {
          success: true,
          url: `data:${file.type};base64,${base64}`,
          provider: "inline-data",
          sha256,
        },
        { status: 201 }
      );
    }
  } catch (error) {
    console.error("Upload API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process image upload." },
      { status: 500 }
    );
  }
}
