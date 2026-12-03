import fs from "fs";
import path from "path";

export type StoredClaimStatus = "SUBMITTED" | "UNDER_REVIEW" | "APPROVED" | "REJECTED";

export interface StoredClaim {
  id: string;
  auditId: string;
  reportId: string;
  reportTitle: string;
  reportType: "LOST" | "FOUND";
  matchCandidateId?: string;
  claimantUserId: string;
  claimantEmail?: string;
  claimantName: string;
  proofDetails: string;
  challengeQuestion?: string;
  status: StoredClaimStatus;
  createdAt: string;
  updatedAt: string;
}

const CLAIM_STORE_FILE = path.join(process.cwd(), ".vastuu-local-claims.json");

declare global {
  // eslint-disable-next-line no-var
  var __vastuuLocalClaims: Map<string, StoredClaim> | undefined;
  // eslint-disable-next-line no-var
  var __vastuuLocalClaimsMtime: number | undefined;
}

function getClaimStore(): Map<string, StoredClaim> {
  if (!global.__vastuuLocalClaims) {
    global.__vastuuLocalClaims = new Map<string, StoredClaim>();
  }
  const map = global.__vastuuLocalClaims;

  try {
    if (fs.existsSync(CLAIM_STORE_FILE)) {
      const mtime = fs.statSync(CLAIM_STORE_FILE).mtimeMs;
      if (global.__vastuuLocalClaimsMtime !== mtime) {
        const raw = fs.readFileSync(CLAIM_STORE_FILE, "utf8");
        const parsed = JSON.parse(raw) as StoredClaim[];
        if (Array.isArray(parsed)) {
          for (const claim of parsed) {
            if (claim?.id) {
              map.set(claim.id, claim);
            }
          }
        }
        global.__vastuuLocalClaimsMtime = mtime;
      }
    }
  } catch {
    // Non-fatal: continue with in-memory map
  }

  return map;
}

function persistClaimStore(map: Map<string, StoredClaim>): void {
  try {
    fs.writeFileSync(
      CLAIM_STORE_FILE,
      JSON.stringify(Array.from(map.values()), null, 2),
      "utf8"
    );
    global.__vastuuLocalClaimsMtime = fs.statSync(CLAIM_STORE_FILE).mtimeMs;
  } catch {
    // Non-fatal on read-only filesystems
  }
}

export function saveLocalClaim(claim: StoredClaim): StoredClaim {
  const store = getClaimStore();
  store.set(claim.id, claim);
  persistClaimStore(store);
  return claim;
}

export function getLocalClaims(): StoredClaim[] {
  return Array.from(getClaimStore().values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function updateLocalClaimStatus(
  id: string,
  status: StoredClaimStatus
): StoredClaim | null {
  const store = getClaimStore();
  const existing = store.get(id);
  if (!existing) return null;
  const updated: StoredClaim = {
    ...existing,
    status,
    updatedAt: new Date().toISOString(),
  };
  store.set(id, updated);
  persistClaimStore(store);
  return updated;
}
