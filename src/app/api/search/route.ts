import { NextResponse } from "next/server";
import { searchRegistry } from "@/lib/registry-server";
import { POPULAR_CORRIDORS, PAN_INDIA_TRANSIT_HUBS } from "@/lib/geo-corridor";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const type = (searchParams.get("type") as "ALL" | "LOST" | "FOUND") || "ALL";
    const category = searchParams.get("category") || "ALL";
    const state = searchParams.get("state") || undefined;
    const corridorId = searchParams.get("corridorId") || undefined;
    const sortBy = (searchParams.get("sortBy") as "relevance" | "newest" | "nearest") || "relevance";

    const searchResults = await searchRegistry({
      q,
      type,
      category,
      state,
      corridorId,
      sortBy,
      limit: 25,
    });

    return NextResponse.json({
      success: true,
      query: q,
      totalMatches: searchResults.totalCount,
      results: searchResults.reports,
      availableCorridors: POPULAR_CORRIDORS.map((c) => ({
        id: c.id,
        name: c.name,
        mode: c.mode,
        bufferKm: c.bufferKm,
      })),
      hubSuggestions: Object.entries(PAN_INDIA_TRANSIT_HUBS).slice(0, 8).map(([code, hub]) => ({
        code,
        name: hub.name,
        city: hub.city,
        state: hub.state,
      })),
    });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { error: "Search execution encountered an issue." },
      { status: 500 }
    );
  }
}
