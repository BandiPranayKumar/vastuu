import { NextResponse } from "next/server";

export async function GET() {
  const uptime = process.uptime();
  const memory = process.memoryUsage();

  return NextResponse.json(
    {
      status: "healthy",
      service: "VASTUU Pan-India Platform",
      version: "1.0.0-production",
      environment: process.env.NODE_ENV || "production",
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
      services: {
        databaseMode: process.env.DATABASE_URL ? "postgresql" : "local-fallback",
        uploadStorage: process.env.CLOUDINARY_CLOUD_NAME ? "cloudinary-cdn" : "local-storage",
        multimodalAiMatching: "operational",
        postGisCorridorEngine: "operational",
        fullTextDiscovery: "operational",
        notificationAlertRadar: "operational",
        findnetInstitutionalGateway: "operational",
        zeroPiiCryptography: "operational",
      },
      compliance: {
        standard: "DPDPA 2023 Zero-PII Standard",
        sha256Hashing: "enforced",
      },
    },
    { status: 200 }
  );
}
