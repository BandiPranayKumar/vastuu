/**
 * VASTUU Server-Only Registry Search & Lookup Engine
 * Combines PostgreSQL Prisma queries, local fallback report store (.vastuu-local-reports.json),
 * and Pan-India seed data with multilingual and corridor ranking.
 */

import { prisma } from "@/lib/prisma";
import {
  POPULAR_CORRIDORS,
  calculateHaversineDistance,
  isWithinTransitCorridor,
} from "./geo-corridor";
import { expandCrossLingualQuery } from "./multilingual";
import {
  getLocalReports,
  findLocalReportById,
  getDefaultCategoryImage,
  StoredReportItem,
} from "./report-store";
import {
  PublicReportItem,
  SearchOptions,
  SEED_PAN_INDIA_REPORTS,
} from "./registry";

/**
 * Executes a resilient, weighted full-text and geospatial search across the Pan-India registry.
 */
export async function searchRegistry(options: SearchOptions): Promise<{
  reports: PublicReportItem[];
  totalCount: number;
  appliedFilters: {
    query?: string;
    type: string;
    category: string;
    state?: string;
    corridorName?: string;
    sortBy: string;
  };
}> {
  const {
    q = "",
    type = "ALL",
    category = "ALL",
    state = "",
    city = "",
    corridorId = "",
    nearLat,
    nearLon,
    radiusKm = 50,
    sortBy = "relevance",
    limit = 50,
  } = options;

  const localReports = getLocalReports();
  const localIds = new Set(localReports.map((r) => r.id));
  let allItems: PublicReportItem[] = [
    ...localReports,
    ...SEED_PAN_INDIA_REPORTS.filter((s) => !localIds.has(s.id)),
  ];

  // Try fetching fresh items from PostgreSQL if Prisma is configured
  if (process.env.DATABASE_URL) {
    try {
      const dbReports = await prisma.report.findMany({
        where: {
          status: { in: ["ACTIVE", "POTENTIAL_MATCH", "CLAIM_PENDING"] },
        },
        select: {
          id: true,
          type: true,
          title: true,
          category: true,
          description: true,
          brand: true,
          color: true,
          modelName: true,
          state: true,
          city: true,
          approxLocation: true,
          latitude: true,
          longitude: true,
          eventDate: true,
          createdAt: true,
          status: true,
          images: {
            select: { url: true },
            orderBy: { isPrimary: "desc" },
            take: 1,
          },
        },
        orderBy: { createdAt: "desc" },
        take: 100,
      });

      if (dbReports && dbReports.length > 0) {
        const mappedDbItems: PublicReportItem[] = dbReports.map((r) => ({
          id: r.id,
          type: r.type as "LOST" | "FOUND",
          title: r.title,
          category: r.category,
          categoryLabel: r.category.charAt(0).toUpperCase() + r.category.slice(1),
          description: r.description,
          brand: r.brand,
          color: r.color,
          modelName: r.modelName,
          state: r.state,
          city: r.city || "Pan-India",
          approxLocation: r.approxLocation,
          latitude: r.latitude || 20.5937,
          longitude: r.longitude || 78.9629,
          eventDate: r.eventDate.toISOString(),
          createdAt: r.createdAt.toISOString(),
          status: r.status as PublicReportItem["status"],
          imageUrl: r.images?.[0]?.url || getDefaultCategoryImage(r.category),
        }));

        const existingIds = new Set(mappedDbItems.map((i) => i.id));
        allItems = [
          ...mappedDbItems,
          ...allItems.filter((s) => !existingIds.has(s.id)),
        ];
      }
    } catch {
      // Gracefully operate with local + seed registry
    }
  }

  const categoryAliases: Record<string, string[]> = {
    electronics: ["electronics", "mobiles"],
    "bags-wallets": ["bags-wallets", "bags", "wallets"],
    "luggage-travel": ["luggage-travel", "bags"],
    "jewellery-watches": ["jewellery-watches", "watches"],
    "documents-ids": ["documents-ids", "documents"],
    "keys-cards": ["keys-cards", "keys"],
  };

  const targetCorridor = corridorId
    ? POPULAR_CORRIDORS.find((c) => c.id === corridorId)
    : null;

  const scoredItems = allItems
    .filter((item) => {
      if (type !== "ALL" && item.type !== type) return false;

      if (category !== "ALL") {
        const accepted = categoryAliases[category] || [category];
        if (!accepted.includes(item.category)) return false;
      }

      if (state && item.state.toLowerCase() !== state.toLowerCase()) return false;

      if (city && item.city.toLowerCase() !== city.toLowerCase()) return false;

      if (targetCorridor) {
        const { inCorridor } = isWithinTransitCorridor(
          item.latitude,
          item.longitude,
          targetCorridor
        );
        if (!inCorridor) return false;
      }

      if (nearLat !== undefined && nearLon !== undefined) {
        const dist = calculateHaversineDistance(nearLat, nearLon, item.latitude, item.longitude);
        if (dist > radiusKm) return false;
      }

      return true;
    })
    .map((item) => {
      let score = 0;
      let corridorMatchInfo = null;

      if (targetCorridor) {
        const { inCorridor, distanceKm } = isWithinTransitCorridor(
          item.latitude,
          item.longitude,
          targetCorridor
        );
        if (inCorridor) {
          corridorMatchInfo = {
            corridorId: targetCorridor.id,
            corridorName: targetCorridor.name,
            distanceKm,
          };
          score += 25;
        }
      } else {
        for (const c of POPULAR_CORRIDORS) {
          const { inCorridor, distanceKm } = isWithinTransitCorridor(
            item.latitude,
            item.longitude,
            c
          );
          if (inCorridor) {
            corridorMatchInfo = {
              corridorId: c.id,
              corridorName: c.name,
              distanceKm,
            };
            break;
          }
        }
      }

      let distKm: number | undefined;
      if (nearLat !== undefined && nearLon !== undefined) {
        distKm = calculateHaversineDistance(nearLat, nearLon, item.latitude, item.longitude);
      }

      const cleanQ = q.trim().toLowerCase();
      if (cleanQ) {
        const expandedSynonyms = expandCrossLingualQuery(cleanQ);
        const tokens = Array.from(new Set([...cleanQ.split(/\s+/).filter(Boolean), ...expandedSynonyms]));
        const titleLower = item.title.toLowerCase();
        const descLower = item.description.toLowerCase();
        const brandLower = (item.brand || "").toLowerCase();
        const modelLower = (item.modelName || "").toLowerCase();
        const locLower = `${item.city} ${item.state} ${item.approxLocation}`.toLowerCase();

        if (titleLower.includes(cleanQ)) score += 50;
        if (brandLower.includes(cleanQ)) score += 35;
        if (modelLower.includes(cleanQ)) score += 30;
        if (descLower.includes(cleanQ)) score += 20;
        if (locLower.includes(cleanQ)) score += 15;

        tokens.forEach((token) => {
          if (titleLower.includes(token)) score += 18;
          if (brandLower.includes(token)) score += 14;
          if (modelLower.includes(token)) score += 12;
          if (descLower.includes(token)) score += 8;
          if (locLower.includes(token)) score += 5;
        });
      } else {
        score = localIds.has(item.id) ? 95 : 80;
      }

      return {
        ...item,
        relevanceScore: Math.min(100, Math.round(score)),
        corridorMatch: corridorMatchInfo,
        distanceKm: distKm,
      };
    })
    .filter((item) => {
      if (q.trim()) {
        return (item.relevanceScore || 0) > 0;
      }
      return true;
    });

  scoredItems.sort((a, b) => {
    if (sortBy === "relevance") {
      return (b.relevanceScore || 0) - (a.relevanceScore || 0);
    }
    if (sortBy === "newest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === "nearest") {
      return (a.distanceKm || 999999) - (b.distanceKm || 999999);
    }
    return 0;
  });

  return {
    reports: scoredItems.slice(0, limit),
    totalCount: scoredItems.length,
    appliedFilters: {
      query: q.trim() || undefined,
      type,
      category,
      state: state || undefined,
      corridorName: targetCorridor?.name,
      sortBy,
    },
  };
}

/**
 * Looks up a single report by ID across local submissions, PostgreSQL (when enabled), and seed data.
 */
export async function findReportById(id: string): Promise<StoredReportItem | PublicReportItem | null> {
  if (!id) return null;
  const normalized = id.toLowerCase().trim();

  const localHit = findLocalReportById(normalized);
  if (localHit) return localHit;

  if (process.env.DATABASE_URL) {
    try {
      const dbReport = await prisma.report.findUnique({
        where: { id: normalized },
        include: {
          images: {
            select: { url: true },
            orderBy: { isPrimary: "desc" },
            take: 1,
          },
        },
      });
      if (dbReport) {
        return {
          id: dbReport.id,
          type: dbReport.type as "LOST" | "FOUND",
          title: dbReport.title,
          category: dbReport.category,
          categoryLabel: dbReport.category.charAt(0).toUpperCase() + dbReport.category.slice(1),
          description: dbReport.description,
          brand: dbReport.brand,
          color: dbReport.color,
          modelName: dbReport.modelName,
          state: dbReport.state,
          city: dbReport.city || "Pan-India",
          approxLocation: dbReport.approxLocation,
          latitude: dbReport.latitude || 20.5937,
          longitude: dbReport.longitude || 78.9629,
          eventDate: dbReport.eventDate.toISOString(),
          createdAt: dbReport.createdAt.toISOString(),
          status: dbReport.status as PublicReportItem["status"],
          imageUrl: dbReport.images?.[0]?.url || getDefaultCategoryImage(dbReport.category),
        };
      }
    } catch {
      // Fallback to seed list
    }
  }

  return (
    SEED_PAN_INDIA_REPORTS.find(
      (r) => r.id === id || r.id.toLowerCase() === normalized
    ) || null
  );
}
