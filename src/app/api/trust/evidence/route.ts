import { NextRequest, NextResponse } from "next/server";
import {
  getAllEvidence,
  getEvidenceByClaimId,
  submitEvidenceEntry,
  EvidenceType,
} from "@/lib/trust-safety";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const claimId = searchParams.get("claimId");

  if (claimId) {
    return NextResponse.json({ evidence: getEvidenceByClaimId(claimId) });
  }
  return NextResponse.json({ evidence: getAllEvidence() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { claimId, itemId, evidenceType, maskedUploader } = body as {
      claimId: string;
      itemId: string;
      evidenceType: EvidenceType;
      maskedUploader: string;
    };

    if (!claimId || !itemId || !evidenceType) {
      return NextResponse.json({ error: "claimId, itemId, evidenceType required" }, { status: 400 });
    }

    const entry = submitEvidenceEntry({
      claimId,
      itemId,
      evidenceType,
      maskedUploader: maskedUploader || "A***s U***r",
    });

    return NextResponse.json({ success: true, entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
