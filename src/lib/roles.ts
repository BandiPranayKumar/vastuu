/**
 * VASTUU Role-Based Access Control (RBAC) Architecture
 * 
 * 6 Primary Roles:
 * - PUBLIC: Unauthenticated visitor (can search, browse, view public info)
 * - USER: Registered citizen (can report lost items, submit claims, track status)
 * - FINDER: Community finder (can report found items, coordinate verified safe handovers)
 * - FINDNET_STAFF: Institutional lost & found desk custodian (airports, railways, metros)
 * - FINDNET_ADMIN: Institutional manager (manages station desk team, audits, bulk logs)
 * - PLATFORM_ADMIN: System administrator (full platform moderation, analytics, network config)
 */

export type Role =
  | "PUBLIC"
  | "USER"
  | "FINDER"
  | "FINDNET_STAFF"
  | "FINDNET_ADMIN"
  | "PLATFORM_ADMIN";

export interface RoleDefinition {
  id: Role;
  label: string;
  badgeColor: string;
  description: string;
  permissions: string[];
}

export const ROLES: Record<Role, RoleDefinition> = {
  PUBLIC: {
    id: "PUBLIC",
    label: "Public Visitor",
    badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
    description: "Search active registries across India under Zero-PII masking.",
    permissions: ["items:read", "ai:search", "faq:read"],
  },
  USER: {
    id: "USER",
    label: "Citizen User",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    description: "Submit lost item reports, manage ownership claims, and receive AI match alerts.",
    permissions: [
      "items:read",
      "items:report_lost",
      "claims:submit",
      "profile:edit",
      "notifications:read",
    ],
  },
  FINDER: {
    id: "FINDER",
    label: "Community Finder",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    description: "Report found items safely and route them to verified FINDNET desks.",
    permissions: [
      "items:read",
      "items:report_found",
      "handovers:initiate",
      "profile:edit",
    ],
  },
  FINDNET_STAFF: {
    id: "FINDNET_STAFF",
    label: "FINDNET Desk Staff",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    description: "Authorized institutional custody officer at airport, metro, or railway desks.",
    permissions: [
      "items:read",
      "items:manage_custody",
      "claims:verify_proof",
      "handovers:execute",
      "chain_of_custody:log",
    ],
  },
  FINDNET_ADMIN: {
    id: "FINDNET_ADMIN",
    label: "FINDNET Hub Admin",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    description: "Institutional manager overseeing station lost-and-found desks and audit logs.",
    permissions: [
      "items:manage_custody",
      "staff:manage",
      "claims:override",
      "audit:read",
      "analytics:export",
    ],
  },
  PLATFORM_ADMIN: {
    id: "PLATFORM_ADMIN",
    label: "Platform Super Admin",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    description: "Full moderation, network node registry, and Pan-India system oversight.",
    permissions: ["*"],
  },
};

export function hasPermission(role: Role, requiredPermission: string): boolean {
  if (role === "PLATFORM_ADMIN") return true;
  const def = ROLES[role];
  if (!def) return false;
  return def.permissions.includes(requiredPermission) || def.permissions.includes("*");
}

export function isInstitutional(role: Role): boolean {
  return role === "FINDNET_STAFF" || role === "FINDNET_ADMIN" || role === "PLATFORM_ADMIN";
}
