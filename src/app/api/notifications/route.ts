import { NextRequest, NextResponse } from "next/server";
import {
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from "@/lib/notifications";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || undefined;

    const data = await getUserNotifications(userId);

    return NextResponse.json({
      success: true,
      data: data.notifications,
      unreadCount: data.unreadCount,
    });
  } catch (error) {
    console.error("GET /api/notifications error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.all) {
      const updatedCount = await markAllNotificationsAsRead();
      return NextResponse.json({
        success: true,
        message: "All notifications marked as read",
        updatedCount,
      });
    }

    if (body.id) {
      const ok = await markNotificationAsRead(body.id);
      return NextResponse.json({
        success: ok,
        message: ok ? "Notification marked as read" : "Notification not found",
      });
    }

    return NextResponse.json(
      { success: false, error: "Missing 'id' or 'all' parameter" },
      { status: 400 }
    );
  } catch (error) {
    console.error("PATCH /api/notifications error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update notification" },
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

    const ok = await deleteNotification(id);
    return NextResponse.json({
      success: ok,
      message: ok ? "Notification deleted" : "Notification not found",
    });
  } catch (error) {
    console.error("DELETE /api/notifications error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete notification" },
      { status: 500 }
    );
  }
}
