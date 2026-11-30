import { NextRequest, NextResponse } from "next/server";
import {
  getAllFlags,
  getFlagsByStatus,
  raiseFlag,
  FlagReason,
  FlagStatus,
} from "@/lib/trust-safety";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") as FlagStatus | null;

  if (status) {
    return NextResponse.json({ flags: getFlagsByStatus(status) });
  }
  return NextResponse.json({ flags: getAllFlags() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { itemId, itemTitle, reason, details, raisedByMasked } = body as {
      itemId: string;
      itemTitle: string;
      reason: FlagReason;
      details: string;
      raisedByMasked: string;
    };

    if (!itemId || !reason || !details) {
      return NextResponse.json({ error: "itemId, reason, details required" }, { status: 400 });
    }

    const flag = raiseFlag({
      itemId,
      itemTitle: itemTitle || "Unknown Item",
      reason,
      details,
      raisedByMasked: raisedByMasked || "Anonymous",
    });

    return NextResponse.json({ success: true, flag }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
