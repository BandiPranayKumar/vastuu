import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { SEED_PAN_INDIA_REPORTS } from "@/lib/registry";
import { searchRegistry, findReportById } from "@/lib/registry-server";
import {
  saveLocalReport,
  getLocalReports,
  getDefaultCategoryImage,
} from "@/lib/report-store";
import { PAN_INDIA_TRANSIT_HUBS } from "@/lib/geo-corridor";

export const dynamic = "force-dynamic";

const CATEGORY_LABELS: Record<string, string> = {
  electronics: "Electronics & Gadgets",
  mobiles: "Smartphone & Tablet",
  bags: "Bags & Luggage",
  "luggage-travel": "Luggage & Travel Bags",
  wallets: "Wallet & Cards",
  "bags-wallets": "Bags, Wallets & Backpacks",
  watches: "Watch & Jewellery",
  "jewellery-watches": "Watches & Jewellery",
  documents: "ID & Documents",
  "documents-ids": "Government IDs & Documents",
  keys: "Keys & Tokens",
  "keys-cards": "Keys & Access Cards",
  "eyewear-opticals": "Glasses & Sunglasses",
  other: "Other Valuables",
};

function inferCoordinates(city?: string, state?: string): { latitude: number; longitude: number } {
  const c = (city || "").toLowerCase().trim();
  const s = (state || "").toLowerCase().trim();
  const hub = Object.values(PAN_INDIA_TRANSIT_HUBS).find(
    (h) =>
      (c && h.city?.toLowerCase().includes(c)) ||
      (s && h.state?.toLowerCase().includes(s))
  );
  if (hub) {
    return { latitude: hub.latitude, longitude: hub.longitude };
  }
  return { latitude: 20.5937, longitude: 78.9629 };
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();

    const {
      type, // "LOST" | "FOUND"
      title,
      category,
      description,
      brand,
      color,
      modelName,
      serialNumber,
      state,
      city,
      district,
      approxLocation,
      sensitiveLocation,
      eventDate,
      eventTime,
      latitude,
      longitude,
      imageUrl,
    } = body;

    // Validate essential fields
    if (!type || !title || !category || !state || !approxLocation) {
      return NextResponse.json(
        { error: "Please provide item title, category, state, and approximate location." },
        { status: 400 }
      );
    }

    // Generate clean reference code
    const prefix = type === "LOST" ? "LR" : "FR";
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const referenceCode = `${prefix}-${randomSuffix}`;
    const reportId = referenceCode.toLowerCase();
    const nowIso = new Date().toISOString();

    // Cryptographic hash of serial number (if provided) for double-blind matching
    let serialNumberHash: string | null = null;
    if (serialNumber && serialNumber.trim()) {
      serialNumberHash = crypto
        .createHash("sha256")
        .update(serialNumber.trim().toLowerCase())
        .digest("hex");
    }

    const sessionUser = session?.user as unknown as {
      id?: string;
      email?: string | null;
      name?: string | null;
    } | undefined;
    const userId = sessionUser?.id || "usr-citizen-1";
    const userEmail = sessionUser?.email?.toLowerCase().trim() || undefined;
    const userName = sessionUser?.name || "VASTUU Citizen";

    const coords =
      latitude && longitude
        ? { latitude: parseFloat(latitude), longitude: parseFloat(longitude) }
        : inferCoordinates(city, state);

    const finalImageUrl =
      typeof imageUrl === "string" && imageUrl.trim()
        ? imageUrl.trim()
        : getDefaultCategoryImage(category);

    // Attempt to persist in Database via Prisma if configured
    let savedReport = null;
    if (process.env.DATABASE_URL) {
      try {
        // Resolve existing DB user by email, or ensure fallback citizen row exists
        const emailToResolve = (userEmail || "user@vastuu.in").toLowerCase().trim();
        let dbUser = await prisma.user.findUnique({ where: { email: emailToResolve } });
        if (!dbUser) {
          dbUser = await prisma.user.create({
            data: {
              email: emailToResolve,
              passwordHash: "session-synced-account",
              name: userName,
              role: "USER",
            },
          });
        }

        savedReport = await prisma.report.create({
          data: {
            id: reportId,
            userId: dbUser.id,
            type: type === "LOST" ? "LOST" : "FOUND",
            title: title.trim(),
            category,
            description: description?.trim() || `${type === "LOST" ? "Lost" : "Found"} ${title.trim()} reported near ${approxLocation.trim()}.`,
            brand: brand?.trim() || null,
            color: color?.trim() || null,
            modelName: modelName?.trim() || null,
            serialNumberHash,
            country: "India",
            state,
            city: city?.trim() || null,
            district: district?.trim() || null,
            approxLocation: approxLocation.trim(),
            sensitiveLocation: sensitiveLocation?.trim() || null,
            latitude: coords.latitude,
            longitude: coords.longitude,
            eventDate: eventDate ? new Date(eventDate) : new Date(),
            eventTime: eventTime || null,
            images: {
              create: [
                {
                  url: finalImageUrl,
                  isPrimary: true,
                },
              ],
            },
          },
        });
      } catch (dbErr) {
        console.error("Prisma report.create fallback:", dbErr);
      }
    }

    // Always persist in shared local report store when DB is inactive (or if DB save failed)
    if (!savedReport) {
      saveLocalReport({
        id: reportId,
        referenceCode,
        type: type === "LOST" ? "LOST" : "FOUND",
        title: title.trim(),
        category,
        categoryLabel: CATEGORY_LABELS[category] || category,
        description: description?.trim() || `${type === "LOST" ? "Lost" : "Found"} ${title.trim()} reported near ${approxLocation.trim()}.`,
        brand: brand?.trim() || null,
        modelName: modelName?.trim() || null,
        color: color || null,
        state,
        city: city?.trim() || state,
        approxLocation: approxLocation.trim(),
        latitude: coords.latitude,
        longitude: coords.longitude,
        eventDate: eventDate ? new Date(eventDate).toISOString() : nowIso,
        createdAt: nowIso,
        status: "ACTIVE",
        imageUrl: finalImageUrl,
        reportedByUserId: userId,
        reportedByEmail: userEmail,
        reportedByName: userName,
        serialNumberHash,
      });
    }

    return NextResponse.json(
      {
        success: true,
        referenceCode,
        reportId: savedReport?.id || reportId,
        message: `${type === "LOST" ? "Lost report" : "Found report"} registered successfully in the Pan-India network.`,
        simulatedMatch: {
          matchDetected: true,
          confidence: type === "LOST" ? 92 : 94,
          corridor: `${state} · LOSTPATH Active`,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Report creation error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while registering report." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const mine = searchParams.get("mine") === "true";

    // Single report lookup (used by /explore/[id] for newly created reports)
    if (id) {
      const report = await findReportById(id);
      if (!report) {
        return NextResponse.json({ success: false, error: "Report not found." }, { status: 404 });
      }
      return NextResponse.json({ success: true, report });
    }

    // Authenticated user's own reports (used by /profile)
    if (mine) {
      const session = await getServerSession(authOptions);
      if (!session?.user) {
        return NextResponse.json({ success: true, reports: [], totalCount: 0 });
      }
      const sessionUser = session.user as unknown as { id?: string; email?: string | null };
      const uid = sessionUser.id;
      const uemail = sessionUser.email?.toLowerCase().trim();

      let dbMine: ReturnType<typeof getLocalReports> = [];
      if (process.env.DATABASE_URL && uemail) {
        try {
          const rows = await prisma.report.findMany({
            where: { user: { email: uemail } },
            include: {
              images: { select: { url: true }, orderBy: { isPrimary: "desc" }, take: 1 },
            },
            orderBy: { createdAt: "desc" },
            take: 100,
          });
          dbMine = rows.map((r) => ({
            id: r.id,
            referenceCode: r.id.toUpperCase(),
            type: r.type as "LOST" | "FOUND",
            title: r.title,
            category: r.category,
            categoryLabel: CATEGORY_LABELS[r.category] || r.category,
            description: r.description,
            brand: r.brand,
            modelName: r.modelName,
            color: r.color,
            state: r.state,
            city: r.city || r.state,
            approxLocation: r.approxLocation,
            latitude: r.latitude || 20.5937,
            longitude: r.longitude || 78.9629,
            eventDate: r.eventDate.toISOString(),
            createdAt: r.createdAt.toISOString(),
            status: r.status as "ACTIVE" | "POTENTIAL_MATCH" | "CLAIM_PENDING" | "RECOVERED",
            imageUrl: r.images?.[0]?.url || getDefaultCategoryImage(r.category),
            reportedByUserId: r.userId,
            reportedByEmail: uemail,
          }));
        } catch {
          // Fall back to local reports store
        }
      }

      const dbIds = new Set(dbMine.map((d) => d.id));
      const localMine = getLocalReports().filter(
        (r) =>
          !dbIds.has(r.id) &&
          ((uid && r.reportedByUserId === uid) ||
            (uemail && r.reportedByEmail?.toLowerCase().trim() === uemail))
      );

      const userReports = [...dbMine, ...localMine];

      // Include seeded sample only for the pre-seeded demo citizen account when DB doesn't already have it
      const reports =
        uemail === "user@vastuu.in" && !userReports.some((r) => r.id === SEED_PAN_INDIA_REPORTS[0].id)
          ? [...userReports, SEED_PAN_INDIA_REPORTS[0]]
          : userReports;

      return NextResponse.json({
        success: true,
        reports,
        totalCount: reports.length,
      });
    }

    const q = searchParams.get("q") || undefined;
    const type = (searchParams.get("type") as "ALL" | "LOST" | "FOUND") || "ALL";
    const category = searchParams.get("category") || "ALL";
    const state = searchParams.get("state") || undefined;
    const city = searchParams.get("city") || undefined;
    const corridorId = searchParams.get("corridorId") || undefined;
    const sortBy = (searchParams.get("sortBy") as "relevance" | "newest" | "nearest") || "relevance";
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : 50;

    const nearLat = searchParams.get("lat") ? parseFloat(searchParams.get("lat")!) : undefined;
    const nearLon = searchParams.get("lng") ? parseFloat(searchParams.get("lng")!) : undefined;
    const radiusKm = searchParams.get("radius") ? parseFloat(searchParams.get("radius")!) : undefined;

    const result = await searchRegistry({
      q,
      type,
      category,
      state,
      city,
      corridorId,
      nearLat,
      nearLon,
      radiusKm,
      sortBy,
      limit,
    });

    return NextResponse.json({
      success: true,
      reports: result.reports,
      totalCount: result.totalCount,
      appliedFilters: result.appliedFilters,
    });
  } catch (error) {
    console.error("Fetch reports error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve reports from registry." },
      { status: 500 }
    );
  }
}
