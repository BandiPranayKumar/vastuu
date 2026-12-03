import { NextResponse } from "next/server";
import { SEED_PAN_INDIA_REPORTS } from "@/lib/registry";
import { searchRegistry } from "@/lib/registry-server";
import {
  evaluateMatchPair,
  findMatchesForReport,
  SHOWCASE_MATCH_PAIRS,
} from "@/lib/ai-matcher";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const reportId = searchParams.get("reportId");
    const minScore = searchParams.get("minScore")
      ? parseInt(searchParams.get("minScore")!)
      : 50;

    // 1. If reportId is specified, find candidates for this specific item
    if (reportId) {
      const allReportsResult = await searchRegistry({ limit: 100 });
      const target = allReportsResult.reports.find(
        (r) => r.id === reportId || r.id.toLowerCase() === reportId.toLowerCase()
      );

      if (!target) {
        // Fallback to searching in seed
        const seedTarget = SEED_PAN_INDIA_REPORTS.find(
          (r) => r.id === reportId || r.id.toLowerCase() === reportId.toLowerCase()
        );

        if (!seedTarget) {
          return NextResponse.json(
            { error: `Report '${reportId}' not found in registry.` },
            { status: 404 }
          );
        }

        const matches = findMatchesForReport(seedTarget, SEED_PAN_INDIA_REPORTS).filter(
          (m) => m.overallScore >= minScore
        );

        return NextResponse.json({
          success: true,
          targetReport: seedTarget,
          matchCount: matches.length,
          matches,
        });
      }

      const matches = findMatchesForReport(target, allReportsResult.reports).filter(
        (m) => m.overallScore >= minScore
      );

      return NextResponse.json({
        success: true,
        targetReport: target,
        matchCount: matches.length,
        matches,
      });
    }

    // 2. Default: Return active showcase match pairs across Pan-India corridors
    return NextResponse.json({
      success: true,
      activeAlertsCount: SHOWCASE_MATCH_PAIRS.length,
      matches: SHOWCASE_MATCH_PAIRS,
      algorithmVersion: "VASTUU-Multimodal-BGE-M3-OpenCLIP-v2.4",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("AI Matches API Error:", error);
    return NextResponse.json(
      { error: "Failed to evaluate candidate matches." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { lostReport, foundReport } = body;

    if (!lostReport || !foundReport) {
      return NextResponse.json(
        { error: "Please provide both lostReport and foundReport objects for evaluation." },
        { status: 400 }
      );
    }

    const evaluation = evaluateMatchPair(lostReport, foundReport);

    return NextResponse.json({
      success: true,
      evaluation,
      evaluatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Match Evaluation Error:", error);
    return NextResponse.json(
      { error: "Failed to compute match vectors." },
      { status: 500 }
    );
  }
}
