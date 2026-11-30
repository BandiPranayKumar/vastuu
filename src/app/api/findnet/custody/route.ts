import { NextRequest, NextResponse } from "next/server";
import {
  getDeskCustodialItems,
  getDeskClaims,
  getDeskRecoveryRecords,
  registerNewCustodialIntake,
  getDeskById,
} from "@/lib/findnet";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const deskId = searchParams.get("deskId") || "desk-del-t3";

    const desk = await getDeskById(deskId);
    const items = await getDeskCustodialItems(deskId);
    const claims = await getDeskClaims(deskId);
    const records = await getDeskRecoveryRecords(desk?.code);

    return NextResponse.json({
      success: true,
      desk,
      items,
      claims,
      records,
    });
  } catch (error) {
    console.error("GET /api/findnet/custody error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch custody ledger" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || !body.deskId || !body.secretQuestion) {
      return NextResponse.json(
        { success: false, error: "Title, Desk ID, and Secret Question are required" },
        { status: 400 }
      );
    }

    const newItem = await registerNewCustodialIntake({
      deskId: body.deskId,
      title: body.title,
      category: body.category,
      brand: body.brand,
      color: body.color,
      condition: body.condition,
      lockerId: body.lockerId,
      secretQuestion: body.secretQuestion,
      serialNumber: body.serialNumber,
      intakeStaff: body.intakeStaff || "Custody Officer",
    });

    return NextResponse.json({
      success: true,
      message: "Custodial item logged and tagged successfully",
      item: newItem,
    });
  } catch (error) {
    console.error("POST /api/findnet/custody error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to register custodial intake" },
      { status: 500 }
    );
  }
}
