import { NextRequest, NextResponse } from "next/server";
import {
  getUserSavedSearches,
  createSavedSearch,
  deleteSavedSearch,
} from "@/lib/saved-searches";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || undefined;

    const searches = await getUserSavedSearches(userId);

    return NextResponse.json({
      success: true,
      data: searches,
      total: searches.length,
    });
  } catch (error) {
    console.error("GET /api/saved-searches error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch saved searches" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.query && !body.filters?.corridor) {
      return NextResponse.json(
        { success: false, error: "Query or Corridor filter is required" },
        { status: 400 }
      );
    }

    const newSearch = await createSavedSearch({
      userId: body.userId || "user-1",
      query: body.query || `Corridor Alert (${body.filters?.corridor || "All India"})`,
      filters: body.filters,
      alertEmail: body.alertEmail,
      alertInApp: body.alertInApp,
      frequency: body.frequency,
    });

    return NextResponse.json({
      success: true,
      message: "Radar alert search saved successfully",
      data: newSearch,
    });
  } catch (error) {
    console.error("POST /api/saved-searches error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save search" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing 'id' parameter" },
        { status: 400 }
      );
    }

    const ok = await deleteSavedSearch(id);

    return NextResponse.json({
      success: ok,
      message: ok ? "Saved search deleted" : "Saved search not found",
    });
  } catch (error) {
    console.error("DELETE /api/saved-searches error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete saved search" },
      { status: 500 }
    );
  }
}
