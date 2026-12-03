import fs from "fs";
import path from "path";
import { Role } from "@/lib/roles";

export interface LocalAuthUser {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  phone?: string;
  role: Role;
  state?: string;
  city?: string;
  createdAt: string;
}

const STORE_FILE = path.join(process.cwd(), ".vastuu-local-users.json");

declare global {
  // eslint-disable-next-line no-var
  var __vastuuLocalUsers: Map<string, LocalAuthUser> | undefined;
  // eslint-disable-next-line no-var
  var __vastuuLocalUsersMtime: number | undefined;
}

function getStore(): Map<string, LocalAuthUser> {
  if (!global.__vastuuLocalUsers) {
    global.__vastuuLocalUsers = new Map<string, LocalAuthUser>();
  }
  const map = global.__vastuuLocalUsers;

  try {
    if (fs.existsSync(STORE_FILE)) {
      const mtime = fs.statSync(STORE_FILE).mtimeMs;
      if (global.__vastuuLocalUsersMtime !== mtime) {
        const raw = fs.readFileSync(STORE_FILE, "utf8");
        const parsed = JSON.parse(raw) as LocalAuthUser[];
        if (Array.isArray(parsed)) {
          for (const user of parsed) {
            if (user?.email) {
              map.set(user.email.toLowerCase().trim(), user);
            }
          }
        }
        global.__vastuuLocalUsersMtime = mtime;
      }
    }
  } catch {
    // Non-fatal: continue with in-memory map if local file is unreadable
  }

  return map;
}

function persistStore(map: Map<string, LocalAuthUser>): void {
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(Array.from(map.values()), null, 2), "utf8");
  } catch {
    // Non-fatal on read-only filesystems; user remains available in memory
  }
}

export function findLocalUserByEmail(email: string): LocalAuthUser | undefined {
  const normalized = email.toLowerCase().trim();
  return getStore().get(normalized);
}

export function saveLocalUser(user: LocalAuthUser): LocalAuthUser {
  const store = getStore();
  const normalized = user.email.toLowerCase().trim();
  const record: LocalAuthUser = { ...user, email: normalized };
  store.set(normalized, record);
  persistStore(store);
  return record;
}

export function getAllLocalUsers(): LocalAuthUser[] {
  return Array.from(getStore().values());
}
