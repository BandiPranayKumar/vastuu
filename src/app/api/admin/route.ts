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
import { getAllLocalUsers } from "@/lib/auth-store";
import { getLocalReports } from "@/lib/report-store";
import { prisma } from "@/lib/prisma";

async function getEnrichedUsers() {
  const baseUsers = getManagedUsers();
  const baseEmails = new Set(baseUsers.map((u) => u.email.toLowerCase()));
  const localReports = getLocalReports();

  let dbUsersMapped: typeof baseUsers = [];
  if (process.env.DATABASE_URL) {
    try {
      const dbUsers = await prisma.user.findMany({
        include: {
          profile: true,
          _count: { select: { reports: true, claims: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 100,
      });
      dbUsersMapped = dbUsers
        .filter((du) => !baseEmails.has(du.email.toLowerCase()))
        .map((du) => ({
          id: du.id,
          name: du.name || "VASTUU Citizen",
          email: du.email,
          role: (du.role as Role) || "USER",
          city: du.profile?.city || "India",
          state: du.profile?.state || "Pan-India",
          registeredAt: du.createdAt.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          reportsCount: du._count?.reports || 0,
          claimsCount: du._count?.claims || 0,
          status: "ACTIVE" as UserStatus,
          verifiedIdentity: du.isVerified,
        }));
    } catch {
      // Fall back to local + base users
    }
  }

  const dbEmails = new Set(dbUsersMapped.map((u) => u.email.toLowerCase()));
  const localUsers = getAllLocalUsers()
    .filter((lu) => !baseEmails.has(lu.email.toLowerCase()) && !dbEmails.has(lu.email.toLowerCase()))
    .map((lu) => {
      const userReps = localReports.filter(
        (r) =>
          r.reportedByUserId === lu.id ||
          r.reportedByEmail?.toLowerCase() === lu.email.toLowerCase()
      );
      return {
        id: lu.id,
        name: lu.name,
        email: lu.email,
        role: lu.role,
        city: lu.city || "India",
        state: lu.state || "Pan-India",
        registeredAt: new Date(lu.createdAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        reportsCount: userReps.length,
        claimsCount: 0,
        status: "ACTIVE" as UserStatus,
        verifiedIdentity: true,
      };
    });

  return [...dbUsersMapped, ...localUsers, ...baseUsers];
}

async function getEnrichedTelemetry() {
  const base = getSystemTelemetry();
  const localReports = getLocalReports();
  const localUsers = getAllLocalUsers();
  let dbReportsCount = 0;
  let dbUsersCount = 0;

  if (process.env.DATABASE_URL) {
    try {
      dbReportsCount = await prisma.report.count();
      dbUsersCount = await prisma.user.count();
    } catch {
      // Non-fatal
    }
  }

  return {
    ...base,
    totalReports: base.totalReports + localReports.length + dbReportsCount,
    activeItems: base.activeItems + localReports.length + dbReportsCount,
    totalUsers: base.totalUsers + localUsers.length + dbUsersCount,
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action");

    if (action === "telemetry") {
      return NextResponse.json({ success: true, telemetry: await getEnrichedTelemetry() });
    }

    if (action === "moderation") {
      return NextResponse.json({ success: true, moderation: getModerationQueue() });
    }

    if (action === "users") {
      return NextResponse.json({ success: true, users: await getEnrichedUsers() });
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
      telemetry: await getEnrichedTelemetry(),
      moderation: getModerationQueue(),
      users: await getEnrichedUsers(),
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
