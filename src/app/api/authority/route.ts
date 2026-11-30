import { NextRequest, NextResponse } from "next/server";
import {
  getAllStolenItems,
  getStolenItemMatches,
  getAllOfficers,
  getAuditTrail,
  getTrustDashboardStats,
} from "@/lib/trust-safety";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const view = searchParams.get("view");

  switch (view) {
    case "stolen":
      return NextResponse.json({ stolen: getAllStolenItems() });
    case "matches":
      return NextResponse.json({ matches: getStolenItemMatches() });
    case "officers":
      return NextResponse.json({ officers: getAllOfficers() });
    case "audit":
      const itemId = searchParams.get("itemId") || undefined;
      return NextResponse.json({ audit: getAuditTrail(itemId) });
    case "stats":
      return NextResponse.json({ stats: getTrustDashboardStats() });
    default:
      return NextResponse.json({
        stats: getTrustDashboardStats(),
        stolenMatches: getStolenItemMatches(),
        officers: getAllOfficers(),
      });
  }
}
