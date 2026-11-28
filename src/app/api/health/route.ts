import { NextResponse } from "next/server";

export async function GET() {
  const uptime = process.uptime();
  const memory = process.memoryUsage();

  return NextResponse.json(
    {
      status: "healthy",
      service: "VASTUU Web Application",
      version: "0.1.0",
      timestamp: new Date().toISOString(),
      system: {
        uptimeSeconds: Math.floor(uptime),
        nodeVersion: process.version,
        platform: process.platform,
        memoryUsageMB: {
          heapUsed: Math.round(memory.heapUsed / 1024 / 1024),
          heapTotal: Math.round(memory.heapTotal / 1024 / 1024),
          rss: Math.round(memory.rss / 1024 / 1024),
        },
      },
      panIndiaCoverage: {
        statesCount: 28,
        unionTerritoriesCount: 8,
        defaultScope: "All India",
      },
      phases: {
        phase1: "Completed (Technical Foundation & Audit)",
        current: "Phase 1 - Awaiting User Approval to Proceed",
      },
    },
    { status: 200 }
  );
}
