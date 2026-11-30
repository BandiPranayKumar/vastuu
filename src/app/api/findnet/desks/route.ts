import { NextRequest, NextResponse } from "next/server";
import { getDesks, getDeskById } from "@/lib/findnet";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const desk = await getDeskById(id);
      if (!desk) {
        return NextResponse.json(
          { success: false, error: "Desk not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, desk });
    }

    const desks = await getDesks();
    return NextResponse.json({
      success: true,
      desks,
      total: desks.length,
    });
  } catch (error) {
    console.error("GET /api/findnet/desks error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load FINDNET desks" },
      { status: 500 }
    );
  }
}
