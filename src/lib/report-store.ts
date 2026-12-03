import fs from "fs";
import path from "path";
import { PublicReportItem } from "./registry";

export interface StoredReportItem extends PublicReportItem {
  referenceCode?: string;
  reportedByUserId?: string;
  reportedByEmail?: string;
  reportedByName?: string;
  serialNumberHash?: string | null;
}

const REPORT_STORE_FILE = path.join(process.cwd(), ".vastuu-local-reports.json");

declare global {
  // eslint-disable-next-line no-var
  var __vastuuLocalReports: Map<string, StoredReportItem> | undefined;
}

function getReportStore(): Map<string, StoredReportItem> {
  if (!global.__vastuuLocalReports) {
    const map = new Map<string, StoredReportItem>();
    try {
      if (fs.existsSync(REPORT_STORE_FILE)) {
        const raw = fs.readFileSync(REPORT_STORE_FILE, "utf8");
        const parsed = JSON.parse(raw) as StoredReportItem[];
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item?.id) {
              map.set(item.id.toLowerCase().trim(), item);
            }
          }
        }
      }
    } catch {
      // Non-fatal: continue with empty in-memory map if unreadable
    }
    global.__vastuuLocalReports = map;
  }
  return global.__vastuuLocalReports;
}

function persistReportStore(map: Map<string, StoredReportItem>): void {
  try {
    fs.writeFileSync(
      REPORT_STORE_FILE,
      JSON.stringify(Array.from(map.values()), null, 2),
      "utf8"
    );
  } catch {
    // Non-fatal on read-only filesystems
  }
}

export function saveLocalReport(report: StoredReportItem): StoredReportItem {
  const store = getReportStore();
  const normalizedId = report.id.toLowerCase().trim();
  const record: StoredReportItem = { ...report, id: normalizedId };
  store.set(normalizedId, record);
  persistReportStore(store);
  return record;
}

export function getLocalReports(): StoredReportItem[] {
  return Array.from(getReportStore().values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function findLocalReportById(id: string): StoredReportItem | undefined {
  return getReportStore().get(id.toLowerCase().trim());
}

export function getDefaultCategoryImage(category: string): string {
  switch (category.toLowerCase()) {
    case "electronics":
      return "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80";
    case "mobiles":
      return "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80";
    case "watches":
    case "jewellery-watches":
      return "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80";
    case "bags":
    case "luggage-travel":
      return "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80";
    case "wallets":
    case "bags-wallets":
      return "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80";
    case "documents":
    case "documents-ids":
      return "https://plus.unsplash.com/premium_photo-1684407617236-9baf926474ad?w=400&q=80";
    case "eyewear-opticals":
      return "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80";
    default:
      return "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80";
  }
}
