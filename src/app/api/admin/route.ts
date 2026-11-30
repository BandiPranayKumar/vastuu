import { NextRequest, NextResponse } from "next/server";
import {
  getSystemTelemetry,
  getModerationQueue,
  updateModerationStatus,
  getManagedUsers,
  updateUserRole,
  updateUserStatus,
  getAuditLogs,
  getEmergencyBroadcasts,
  createEmergencyBroadcast,
  cancelEmergencyBroadcast,
  ModerationStatus,
  UserStatus,
} from "@/lib/admin";
import { Role } from "@/lib/roles";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action");

    if (action === "telemetry") {
      return NextResponse.json({ success: true, telemetry: getSystemTelemetry() });
    }

    if (action === "moderation") {
      return NextResponse.json({ success: true, moderation: getModerationQueue() });
    }

    if (action === "users") {
      return NextResponse.json({ success: true, users: getManagedUsers() });
    }

    if (action === "audit") {
      return NextResponse.json({ success: true, auditLogs: getAuditLogs() });
    }

    if (action === "broadcasts") {
      return NextResponse.json({ success: true, broadcasts: getEmergencyBroadcasts() });
    }

    // Default: full dashboard package
    return NextResponse.json({
      success: true,
      telemetry: getSystemTelemetry(),
      moderation: getModerationQueue(),
      users: getManagedUsers(),
      auditLogs: getAuditLogs(),
      broadcasts: getEmergencyBroadcasts(),
    });
  } catch (error) {
    console.error("Admin API GET error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "moderate") {
      const { id, status, notes } = body;
      if (!id || !status) {
        return NextResponse.json({ success: false, error: "Missing id or status" }, { status: 400 });
      }
      const updated = updateModerationStatus(id, status as ModerationStatus, notes);
      return NextResponse.json({ success: true, item: updated });
    }

    if (action === "update_role") {
      const { userId, role } = body;
      if (!userId || !role) {
        return NextResponse.json({ success: false, error: "Missing userId or role" }, { status: 400 });
      }
      const updatedUser = updateUserRole(userId, role as Role);
      return NextResponse.json({ success: true, user: updatedUser });
    }

    if (action === "update_status") {
      const { userId, status } = body;
      if (!userId || !status) {
        return NextResponse.json({ success: false, error: "Missing userId or status" }, { status: 400 });
      }
      const updatedUser = updateUserStatus(userId, status as UserStatus);
      return NextResponse.json({ success: true, user: updatedUser });
    }

    if (action === "create_broadcast") {
      const { title, severity, targetRegion, transitCorridor, description, expiresAt, reportedBy } = body;
      if (!title || !description || !targetRegion) {
        return NextResponse.json(
          { success: false, error: "Missing required broadcast parameters" },
          { status: 400 }
        );
      }
      const newBroadcast = createEmergencyBroadcast({
        title,
        severity: severity || "AMBER",
        targetRegion,
        transitCorridor: transitCorridor || "Pan-India Multi-Hub",
        description,
        expiresAt: expiresAt || "2026-12-05 23:59",
        reportedBy: reportedBy || "Central Command Authority",
      });
      return NextResponse.json({ success: true, broadcast: newBroadcast }, { status: 201 });
    }

    if (action === "cancel_broadcast") {
      const { id } = body;
      if (!id) {
        return NextResponse.json({ success: false, error: "Missing broadcast id" }, { status: 400 });
      }
      const success = cancelEmergencyBroadcast(id);
      return NextResponse.json({ success });
    }

    return NextResponse.json({ success: false, error: `Unknown action: ${action}` }, { status: 400 });
  } catch (error) {
    console.error("Admin API POST error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
