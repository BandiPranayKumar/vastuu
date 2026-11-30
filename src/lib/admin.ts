/**
 * VASTUU Admin Command Centre & Platform Safety Engine
 * Oversees Pan-India platform telemetry, moderation, user governance,
 * DPDPA 2023 statutory audit logging, and national emergency broadcasts.
 */

import { Role } from "@/lib/roles";

export type RiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export type ModerationStatus = "PENDING" | "APPROVED" | "QUARANTINED" | "DISMISSED";
export type UserStatus = "ACTIVE" | "SUSPENDED" | "FLAGGED";
export type BroadcastSeverity = "AMBER" | "HIGH" | "ADVISORY";

export interface ModerationItem {
  id: string;
  reportId: string;
  itemTitle: string;
  reporterMaskedName: string;
  category: string;
  city: string;
  state: string;
  flagReason: string;
  riskLevel: RiskLevel;
  flagCount: number;
  status: ModerationStatus;
  reportedAt: string;
  details: string;
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  city: string;
  state: string;
  registeredAt: string;
  reportsCount: number;
  claimsCount: number;
  status: UserStatus;
  verifiedIdentity: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorEmail: string;
  actorRole: Role;
  action: string;
  targetResource: string;
  targetId: string;
  ipAddress: string;
  sha256Checksum: string;
  dpdpaCategory: "IDENTITY_ACCESS" | "EVIDENCE_EXPORT" | "HANDOVER_OVERRIDE" | "ACCOUNT_MODERATION" | "SYSTEM_CONFIG";
}

export interface EmergencyBroadcast {
  id: string;
  title: string;
  severity: BroadcastSeverity;
  targetRegion: string;
  transitCorridor: string;
  description: string;
  activeFrom: string;
  expiresAt: string;
  status: "ACTIVE" | "EXPIRED" | "CANCELLED";
  reportedBy: string;
}

export interface SystemTelemetry {
  totalReports: number;
  activeItems: number;
  recoveredItems: number;
  recoveryRate: number;
  activeDesks: number;
  totalUsers: number;
  moderationPending: number;
  matchEngineLatencyMs: number;
  apiErrorRate: number;
  uptimePercent: number;
  memoryCacheMB: number;
  lastBackupTime: string;
}

// In-Memory Seed State
let moderationQueueState: ModerationItem[] = [
  {
    id: "mod-101",
    reportId: "rep-del-8921",
    itemTitle: "Rolex Submariner Date (Black Dial)",
    reporterMaskedName: "R*** S***",
    category: "Jewellery & Watches",
    city: "New Delhi",
    state: "Delhi",
    flagReason: "High-value asset report with duplicate image hash match",
    riskLevel: "CRITICAL",
    flagCount: 3,
    status: "PENDING",
    reportedAt: "2026-11-30 08:42",
    details: "Found near T3 Security Gate 4. Image fingerprint matches a previous cancelled claim from Mumbai.",
  },
  {
    id: "mod-102",
    reportId: "rep-bom-4412",
    itemTitle: "Indian Passport & OCI Booklet (US Citizen)",
    reporterMaskedName: "A*** P***",
    category: "Government IDs & Documents",
    city: "Mumbai",
    state: "Maharashtra",
    flagReason: "Sensitive sovereign document requires zero-PII masking check",
    riskLevel: "HIGH",
    flagCount: 1,
    status: "PENDING",
    reportedAt: "2026-11-30 07:15",
    details: "Claimant submitted passport number directly into description field. Automated PII redaction pending approval.",
  },
  {
    id: "mod-103",
    reportId: "rep-blr-7731",
    itemTitle: "MacBook Pro M3 Max 16-inch (Space Black)",
    reporterMaskedName: "K*** V***",
    category: "Electronics & Gadgets",
    city: "Bengaluru",
    state: "Karnataka",
    flagReason: "Rapid-fire claims (4 submissions within 12 minutes)",
    riskLevel: "HIGH",
    flagCount: 4,
    status: "PENDING",
    reportedAt: "2026-11-29 22:30",
    details: "Multiple claimants attempting answer guessing on secret lock screen wallpaper question.",
  },
  {
    id: "mod-104",
    reportId: "rep-hyd-2219",
    itemTitle: "Samsonite Carbon Hard Trolley Bag",
    reporterMaskedName: "V*** M***",
    category: "Luggage & Travel Bags",
    city: "Hyderabad",
    state: "Telangana",
    flagReason: "Inconsistent location: reported lost in flight 6E-204 but logged at railway cloak room",
    riskLevel: "MEDIUM",
    flagCount: 2,
    status: "PENDING",
    reportedAt: "2026-11-29 19:10",
    details: "Corridor discrepancy between Rajiv Gandhi Airport and Secunderabad Junction.",
  },
  {
    id: "mod-105",
    reportId: "rep-ccu-9904",
    itemTitle: "Sony WH-1000XM5 Noise Canceling Headphones",
    reporterMaskedName: "D*** B***",
    category: "Electronics & Gadgets",
    city: "Kolkata",
    state: "West Bengal",
    flagReason: "Potential spam / commercial advertisement text in notes",
    riskLevel: "LOW",
    flagCount: 1,
    status: "PENDING",
    reportedAt: "2026-11-29 15:45",
    details: "User included external Telegram link in the recovery instructions.",
  },
];

let managedUsersState: ManagedUser[] = [
  {
    id: "usr-super-1",
    name: "VASTUU Platform Admin",
    email: "superadmin@vastuu.in",
    role: "PLATFORM_ADMIN",
    city: "New Delhi",
    state: "Delhi",
    registeredAt: "2024-01-01",
    reportsCount: 14,
    claimsCount: 0,
    status: "ACTIVE",
    verifiedIdentity: true,
  },
  {
    id: "usr-admin-1",
    name: "Capt. Rajesh Iyer",
    email: "admin@findnet.in",
    role: "FINDNET_ADMIN",
    city: "Mumbai",
    state: "Maharashtra",
    registeredAt: "2024-02-15",
    reportsCount: 142,
    claimsCount: 88,
    status: "ACTIVE",
    verifiedIdentity: true,
  },
  {
    id: "usr-staff-1",
    name: "Vikram Malhotra",
    email: "staff@findnet.in",
    role: "FINDNET_STAFF",
    city: "Delhi",
    state: "Delhi",
    registeredAt: "2024-03-10",
    reportsCount: 96,
    claimsCount: 64,
    status: "ACTIVE",
    verifiedIdentity: true,
  },
  {
    id: "usr-finder-1",
    name: "Pooja Reddy",
    email: "finder@vastuu.in",
    role: "FINDER",
    city: "Bengaluru",
    state: "Karnataka",
    registeredAt: "2024-04-20",
    reportsCount: 18,
    claimsCount: 2,
    status: "ACTIVE",
    verifiedIdentity: true,
  },
  {
    id: "usr-citizen-1",
    name: "Aarav Sharma",
    email: "user@vastuu.in",
    role: "USER",
    city: "Hyderabad",
    state: "Telangana",
    registeredAt: "2024-05-18",
    reportsCount: 4,
    claimsCount: 3,
    status: "ACTIVE",
    verifiedIdentity: true,
  },
  {
    id: "usr-citizen-2",
    name: "Meera Nair",
    email: "meera.nair@example.com",
    role: "USER",
    city: "Kochi",
    state: "Kerala",
    registeredAt: "2024-06-02",
    reportsCount: 2,
    claimsCount: 1,
    status: "ACTIVE",
    verifiedIdentity: true,
  },
  {
    id: "usr-flagged-1",
    name: "Suresh Rao",
    email: "suresh.spammer@tempmail.org",
    role: "USER",
    city: "Chennai",
    state: "Tamil Nadu",
    registeredAt: "2024-08-11",
    reportsCount: 9,
    claimsCount: 12,
    status: "FLAGGED",
    verifiedIdentity: false,
  },
];

let auditLogsState: AuditLogEntry[] = [
  {
    id: "aud-901",
    timestamp: "2026-11-30 14:15:22 IST",
    actorEmail: "superadmin@vastuu.in",
    actorRole: "PLATFORM_ADMIN",
    action: "MODERATION_OVERRIDE_APPROVE",
    targetResource: "REPORT",
    targetId: "rep-del-8820",
    ipAddress: "103.21.244.18 (Noida Gateway)",
    sha256Checksum: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    dpdpaCategory: "ACCOUNT_MODERATION",
  },
  {
    id: "aud-902",
    timestamp: "2026-11-30 13:48:10 IST",
    actorEmail: "admin@findnet.in",
    actorRole: "FINDNET_ADMIN",
    action: "DOUBLE_BLIND_EVIDENCE_INSPECT",
    targetResource: "CLAIM",
    targetId: "clm-bom-4102",
    ipAddress: "115.112.98.54 (CR Mumbai LAN)",
    sha256Checksum: "7d793037a0760186574b0282f2f435e70d63877d7f689f1ae6d790e21ea60a4e",
    dpdpaCategory: "EVIDENCE_EXPORT",
  },
  {
    id: "aud-903",
    timestamp: "2026-11-30 12:20:05 IST",
    actorEmail: "staff@findnet.in",
    actorRole: "FINDNET_STAFF",
    action: "BIOMETRIC_HANDOVER_DISPATCH",
    targetResource: "HANDOVER_OTP",
    targetId: "rec-del-t3-994",
    ipAddress: "10.40.12.9 (DIAL T3 CISF Terminal)",
    sha256Checksum: "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72",
    dpdpaCategory: "HANDOVER_OVERRIDE",
  },
  {
    id: "aud-904",
    timestamp: "2026-11-30 11:05:44 IST",
    actorEmail: "superadmin@vastuu.in",
    actorRole: "PLATFORM_ADMIN",
    action: "DPDPA_COMPLIANCE_EXPORT",
    targetResource: "CITIZEN_REGISTRY",
    targetId: "ALL_ACTIVE_RECORDS",
    ipAddress: "103.21.244.18 (Noida Gateway)",
    sha256Checksum: "6a5c171e167389476b7e51c8f1f727de7d6928e46955d8175f7823f46f3453b3",
    dpdpaCategory: "IDENTITY_ACCESS",
  },
  {
    id: "aud-905",
    timestamp: "2026-11-30 09:30:18 IST",
    actorEmail: "superadmin@vastuu.in",
    actorRole: "PLATFORM_ADMIN",
    action: "RADAR_EMERGENCY_BROADCAST_ISSUE",
    targetResource: "LOSTPATH_CORRIDOR",
    targetId: "CORR-DEL-BOM-RAJ",
    ipAddress: "103.21.244.18 (Noida Gateway)",
    sha256Checksum: "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    dpdpaCategory: "SYSTEM_CONFIG",
  },
];

let emergencyBroadcastsState: EmergencyBroadcast[] = [
  {
    id: "bc-2026-01",
    title: "VITAL MEDICAL LUGGAGE: Life-Saving Insulin Carrier",
    severity: "AMBER",
    targetRegion: "National Capital Region (Delhi/Noida/Gurugram)",
    transitCorridor: "Delhi Metro Airport Express Line & T3 Terminal",
    description: "Insulated silver medic pouch with pediatric temperature-sensitive medicine. Lost between Shivaji Stadium & IGI Airport.",
    activeFrom: "2026-11-30 06:00",
    expiresAt: "2026-12-01 06:00",
    status: "ACTIVE",
    reportedBy: "AIIMS New Delhi Critical Care Unit",
  },
  {
    id: "bc-2026-02",
    title: "High-Priority Diplomatic Pouch & Consular Passports",
    severity: "HIGH",
    targetRegion: "Mumbai Metropolitan Region",
    transitCorridor: "Western Railway: Mumbai Central - Bandra Terminus",
    description: "Black leather briefcase with embossed seal. High-level recovery priority under Ministry protocol.",
    activeFrom: "2026-11-29 18:00",
    expiresAt: "2026-11-30 18:00",
    status: "ACTIVE",
    reportedBy: "Mumbai Central Railway Bureau",
  },
];

/**
 * Accessor Functions
 */

export function getSystemTelemetry(): SystemTelemetry {
  const pendingMod = moderationQueueState.filter((m) => m.status === "PENDING").length;
  return {
    totalReports: 5740,
    activeItems: 1240,
    recoveredItems: 4500,
    recoveryRate: 88.7,
    activeDesks: 17,
    totalUsers: managedUsersState.length + 840,
    moderationPending: pendingMod,
    matchEngineLatencyMs: 42,
    apiErrorRate: 0.02,
    uptimePercent: 99.98,
    memoryCacheMB: 128.4,
    lastBackupTime: "2026-11-30 04:00 IST",
  };
}

export function getModerationQueue(): ModerationItem[] {
  return [...moderationQueueState];
}

export function updateModerationStatus(
  id: string,
  newStatus: ModerationStatus,
  actionNotes?: string
): ModerationItem | undefined {
  const item = moderationQueueState.find((m) => m.id === id);
  if (item) {
    item.status = newStatus;
    if (actionNotes) {
      item.details = `${item.details} | Moderator note: ${actionNotes}`;
    }
    // Automatically log audit event
    logAuditEvent(
      `MODERATION_${newStatus}`,
      "REPORT",
      item.reportId,
      "superadmin@vastuu.in",
      "PLATFORM_ADMIN"
    );
  }
  return item;
}

export function getManagedUsers(): ManagedUser[] {
  return [...managedUsersState];
}

export function updateUserRole(userId: string, newRole: Role): ManagedUser | undefined {
  const user = managedUsersState.find((u) => u.id === userId);
  if (user) {
    user.role = newRole;
    logAuditEvent(
      `USER_ROLE_CHANGED_TO_${newRole}`,
      "USER_ACCOUNT",
      userId,
      "superadmin@vastuu.in",
      "PLATFORM_ADMIN"
    );
  }
  return user;
}

export function updateUserStatus(userId: string, newStatus: UserStatus): ManagedUser | undefined {
  const user = managedUsersState.find((u) => u.id === userId);
  if (user) {
    user.status = newStatus;
    logAuditEvent(
      `USER_STATUS_SET_${newStatus}`,
      "USER_ACCOUNT",
      userId,
      "superadmin@vastuu.in",
      "PLATFORM_ADMIN"
    );
  }
  return user;
}

export function getAuditLogs(): AuditLogEntry[] {
  return [...auditLogsState];
}

export function logAuditEvent(
  action: string,
  targetResource: string,
  targetId: string,
  actorEmail: string = "superadmin@vastuu.in",
  actorRole: Role = "PLATFORM_ADMIN"
): AuditLogEntry {
  const randomHash = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  const now = new Date();
  const timeStr = `${now.toISOString().split("T")[0]} ${now.toTimeString().split(" ")[0]} IST`;

  const newLog: AuditLogEntry = {
    id: `aud-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: timeStr,
    actorEmail,
    actorRole,
    action,
    targetResource,
    targetId,
    ipAddress: "103.21.244.18 (Noida Gateway)",
    sha256Checksum: `sha256-${randomHash}`,
    dpdpaCategory: "ACCOUNT_MODERATION",
  };

  auditLogsState = [newLog, ...auditLogsState];
  return newLog;
}

export function getEmergencyBroadcasts(): EmergencyBroadcast[] {
  return [...emergencyBroadcastsState];
}

export function createEmergencyBroadcast(
  data: Omit<EmergencyBroadcast, "id" | "status" | "activeFrom">
): EmergencyBroadcast {
  const id = `bc-${Date.now().toString().slice(-6)}`;
  const now = new Date();
  const timeStr = `${now.toISOString().split("T")[0]} ${now.toTimeString().split(" ")[0]}`;

  const newBroadcast: EmergencyBroadcast = {
    ...data,
    id,
    activeFrom: timeStr,
    status: "ACTIVE",
  };

  emergencyBroadcastsState = [newBroadcast, ...emergencyBroadcastsState];

  logAuditEvent(
    "RADAR_EMERGENCY_BROADCAST_CREATED",
    "EMERGENCY_BROADCAST",
    id,
    "superadmin@vastuu.in",
    "PLATFORM_ADMIN"
  );

  return newBroadcast;
}

export function cancelEmergencyBroadcast(id: string): boolean {
  const b = emergencyBroadcastsState.find((item) => item.id === id);
  if (b) {
    b.status = "CANCELLED";
    logAuditEvent(
      "RADAR_EMERGENCY_BROADCAST_CANCELLED",
      "EMERGENCY_BROADCAST",
      id,
      "superadmin@vastuu.in",
      "PLATFORM_ADMIN"
    );
    return true;
  }
  return false;
}
