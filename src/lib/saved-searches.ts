/**
 * VASTUU Saved Searches & LOSTPATH Radar Subscriptions
 * Enables citizens and institutions to watch transit corridors and receive automated match alerts.
 */

export interface SavedSearchItem {
  id: string;
  userId: string;
  query: string;
  filters: {
    category?: string;
    state?: string;
    corridor?: string;
    itemType?: "LOST" | "FOUND" | "ALL";
  };
  alertEmail: boolean;
  alertInApp: boolean;
  frequency: "INSTANT" | "DAILY_DIGEST";
  matchCount: number;
  lastCheckedAt: string;
  createdAt: string;
}

export const SEED_SAVED_SEARCHES: SavedSearchItem[] = [
  {
    id: "search-01",
    userId: "user-1",
    query: "Dell XPS 15 laptop",
    filters: {
      category: "ELECTRONICS",
      corridor: "DEL-BOM",
      itemType: "FOUND",
    },
    alertEmail: true,
    alertInApp: true,
    frequency: "INSTANT",
    matchCount: 2,
    lastCheckedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: "search-02",
    userId: "user-1",
    query: "Wildcraft rucksack 45L",
    filters: {
      category: "BAGS_LUGGAGE",
      corridor: "HYD-BLR",
      itemType: "FOUND",
    },
    alertEmail: false,
    alertInApp: true,
    frequency: "INSTANT",
    matchCount: 1,
    lastCheckedAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
  },
  {
    id: "search-03",
    userId: "user-1",
    query: "Titan Edge Slim watch",
    filters: {
      category: "JEWELRY_WATCHES",
      state: "Maharashtra",
      itemType: "FOUND",
    },
    alertEmail: true,
    alertInApp: true,
    frequency: "DAILY_DIGEST",
    matchCount: 0,
    lastCheckedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
];

let memorySearches: SavedSearchItem[] = [...SEED_SAVED_SEARCHES];

export async function getUserSavedSearches(userId?: string): Promise<SavedSearchItem[]> {
  return memorySearches;
}

export async function createSavedSearch(data: {
  userId: string;
  query: string;
  filters?: {
    category?: string;
    state?: string;
    corridor?: string;
    itemType?: "LOST" | "FOUND" | "ALL";
  };
  alertEmail?: boolean;
  alertInApp?: boolean;
  frequency?: "INSTANT" | "DAILY_DIGEST";
}): Promise<SavedSearchItem> {
  const newSearch: SavedSearchItem = {
    id: `search-${Date.now().toString(36)}`,
    userId: data.userId || "user-1",
    query: data.query,
    filters: data.filters || {},
    alertEmail: data.alertEmail !== undefined ? data.alertEmail : true,
    alertInApp: data.alertInApp !== undefined ? data.alertInApp : true,
    frequency: data.frequency || "INSTANT",
    matchCount: 1,
    lastCheckedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };

  memorySearches.unshift(newSearch);
  return newSearch;
}

export async function deleteSavedSearch(id: string): Promise<boolean> {
  const initLen = memorySearches.length;
  memorySearches = memorySearches.filter((s) => s.id !== id);
  return memorySearches.length < initLen;
}
