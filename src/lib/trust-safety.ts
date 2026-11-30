/**
 * VASTUU Phase 8 — Trust & Safety Engine
 * Evidence vault, stolen-item cross-matching, flagging system,
 * police/civic authority query interface, and audit chain.
 */

// ─── Evidence Vault ───────────────────────────────────────────────────────────

export type EvidenceType =
  | "PURCHASE_RECEIPT"
  | "OWNERSHIP_PHOTO"
  | "SERIAL_PROOF"
  | "IDENTITY_DOCUMENT"
  | "WITNESS_STATEMENT"
  | "IMEI_CERTIFICATE"
  | "INSURANCE_DOCUMENT"
  | "VIDEO_CLIP";

export type EvidenceStatus =
  | "PENDING_REVIEW"
  | "VERIFIED"
  | "REJECTED"
  | "ESCALATED";

export interface EvidenceEntry {
  id: string;
  claimId: string;
  itemId: string;
  uploadedAt: string;
  evidenceType: EvidenceType;
  fileHash: string; // SHA-256 of file bytes
  maskedUploader: string; // e.g. "R***j K***r"
  status: EvidenceStatus;
  reviewedBy?: string;
  reviewNote?: string;
  confidenceScore: number; // 0–100
  isDoubleBlind: boolean; // true = both claimant & finder are masked
}

// ─── Flag / Report System ─────────────────────────────────────────────────────

export type FlagReason =
  | "SUSPECTED_FRAUD"
  | "DUPLICATE_CLAIM"
  | "STOLEN_SUSPECTED"
  | "COERCIVE_HANDOVER"
  | "FAKE_EVIDENCE"
  | "WRONG_ITEM"
  | "HARASSMENT";

export type FlagStatus = "OPEN" | "UNDER_REVIEW" | "RESOLVED" | "ESCALATED_TO_POLICE";

export interface TrustFlag {
  id: string;
  raisedAt: string;
  itemId: string;
  itemTitle: string;
  reason: FlagReason;
  details: string;
  raisedByMasked: string;
  status: FlagStatus;
  assignedOfficer?: string;
  resolution?: string;
  resolvedAt?: string;
  policeRef?: string; // FIR / police reference number
}

// ─── Stolen Item Cross-Reference ──────────────────────────────────────────────

export type StolenMatchLevel = "HIGH" | "MEDIUM" | "LOW" | "CLEARED";

export interface StolenItemRecord {
  id: string;
  firNumber: string;
  policeStation: string;
  district: string;
  state: string;
  reportedDate: string;
  itemCategory: string;
  itemDescription: string;
  brand?: string;
  model?: string;
  serialOrImei?: string;
  color: string;
  estimatedValue: number; // INR
  victimMasked: string;
  caseOfficer: string;
  status: "ACTIVE" | "RECOVERED" | "CLOSED" | "COURT_PENDING";
  crossMatchItemId?: string; // VASTUU item ID if matched
  matchLevel?: StolenMatchLevel;
  matchConfidence?: number; // 0–100
}

// ─── Authority Officers ───────────────────────────────────────────────────────

export type AuthorityType = "POLICE" | "CIVIC" | "RAILWAY_RPF" | "CUSTOMS" | "COURT";

export interface AuthorityOfficer {
  id: string;
  name: string;
  badge: string;
  rank: string;
  unit: string;
  authorityType: AuthorityType;
  jurisdiction: string;
  state: string;
  contactEmail: string;
  verifiedAt: string;
  isActive: boolean;
}

// ─── Audit Trail ──────────────────────────────────────────────────────────────

export type AuditAction =
  | "ITEM_FLAGGED"
  | "EVIDENCE_SUBMITTED"
  | "EVIDENCE_VERIFIED"
  | "CLAIM_ESCALATED"
  | "POLICE_QUERIED"
  | "FIR_LINKED"
  | "ITEM_FROZEN"
  | "ITEM_RELEASED"
  | "OFFICER_COMMENT"
  | "HANDOVER_WITNESSED";

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: AuditAction;
  itemId: string;
  actorId: string;
  actorMasked: string;
  actorRole: string;
  details: string;
  ipMasked: string;
  signature: string; // simulated cryptographic signature
}

// ─── Seed Data ───────────────────────────────────────────────────────────────

const seedEvidence: EvidenceEntry[] = [
  {
    id: "ev-001",
    claimId: "clm-01",
    itemId: "item-del-001",
    uploadedAt: "2026-11-25T10:30:00Z",
    evidenceType: "PURCHASE_RECEIPT",
    fileHash: "a3f8e1d2c9b04756f1c23d8e9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8",
    maskedUploader: "R***j K***r",
    status: "VERIFIED",
    reviewedBy: "Staff-DEL-T3",
    reviewNote: "Receipt confirms purchase date and serial match",
    confidenceScore: 92,
    isDoubleBlind: true,
  },
  {
    id: "ev-002",
    claimId: "clm-01",
    itemId: "item-del-001",
    uploadedAt: "2026-11-25T10:35:00Z",
    evidenceType: "OWNERSHIP_PHOTO",
    fileHash: "b4a9f2e3d0c15867g2d34e9f0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9",
    maskedUploader: "R***j K***r",
    status: "VERIFIED",
    reviewedBy: "Staff-DEL-T3",
    reviewNote: "Photo with item in home context, lighting consistent",
    confidenceScore: 78,
    isDoubleBlind: true,
  },
  {
    id: "ev-003",
    claimId: "clm-02",
    itemId: "item-bom-002",
    uploadedAt: "2026-11-26T14:20:00Z",
    evidenceType: "IMEI_CERTIFICATE",
    fileHash: "c5b0g3f4e1d26978h3e45f0g1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0",
    maskedUploader: "P***a S***i",
    status: "PENDING_REVIEW",
    confidenceScore: 65,
    isDoubleBlind: true,
  },
  {
    id: "ev-004",
    claimId: "clm-03",
    itemId: "item-blr-003",
    uploadedAt: "2026-11-27T09:10:00Z",
    evidenceType: "SERIAL_PROOF",
    fileHash: "d6c1h4g5f2e37089i4f56g1h2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1",
    maskedUploader: "A***v M***a",
    status: "ESCALATED",
    reviewedBy: "ADMIN-BLR",
    reviewNote: "Serial partially obscured — escalated to supervisor",
    confidenceScore: 44,
    isDoubleBlind: true,
  },
];

const seedFlags: TrustFlag[] = [
  {
    id: "flag-001",
    raisedAt: "2026-11-24T08:45:00Z",
    itemId: "item-del-001",
    itemTitle: "Dell XPS 15 Laptop",
    reason: "SUSPECTED_FRAUD",
    details: "Claimant provided conflicting answers to two secret questions in separate sessions.",
    raisedByMasked: "FINDNET Staff DEL-T3",
    status: "UNDER_REVIEW",
    assignedOfficer: "Insp. R. Sharma, Palam Police Station",
  },
  {
    id: "flag-002",
    raisedAt: "2026-11-26T15:00:00Z",
    itemId: "item-bom-002",
    itemTitle: "iPhone 15 Pro (Gold)",
    reason: "STOLEN_SUSPECTED",
    details: "IMEI cross-reference returned positive hit on Maharashtra Police stolen device database.",
    raisedByMasked: "AI Cross-Match Engine",
    status: "ESCALATED_TO_POLICE",
    policeRef: "FIR/MH/2026/48291",
    assignedOfficer: "SI M. Patil, Dadar Police Station",
    resolution: undefined,
  },
  {
    id: "flag-003",
    raisedAt: "2026-11-28T11:30:00Z",
    itemId: "item-blr-003",
    itemTitle: "Wildcraft Backpack (Olive)",
    reason: "DUPLICATE_CLAIM",
    details: "Three separate users attempted to claim the same item within 6 hours.",
    raisedByMasked: "System Auto-Detect",
    status: "OPEN",
  },
  {
    id: "flag-004",
    raisedAt: "2026-11-29T07:20:00Z",
    itemId: "item-dmrc-004",
    itemTitle: "Gold Pendant Necklace",
    reason: "COERCIVE_HANDOVER",
    details: "Finder reported receiving pressure to hand over item outside of verified FINDNET desk.",
    raisedByMasked: "F***r (Community Finder)",
    status: "RESOLVED",
    assignedOfficer: "FINDNET Admin BLR",
    resolution: "Item transferred to secured FINDNET vault. Parties warned. No criminal intent confirmed.",
    resolvedAt: "2026-11-29T16:00:00Z",
  },
];

const seedStolenItems: StolenItemRecord[] = [
  {
    id: "stolen-001",
    firNumber: "FIR/MH/2026/48291",
    policeStation: "Dadar Police Station",
    district: "Mumbai City",
    state: "Maharashtra",
    reportedDate: "2026-11-15T00:00:00Z",
    itemCategory: "Electronics",
    itemDescription: "iPhone 15 Pro Gold 256GB — snatched on Mumbai local train",
    brand: "Apple",
    model: "iPhone 15 Pro",
    serialOrImei: "35****04****12",
    color: "Gold",
    estimatedValue: 134900,
    victimMasked: "P***a S***i",
    caseOfficer: "SI M. Patil",
    status: "ACTIVE",
    crossMatchItemId: "item-bom-002",
    matchLevel: "HIGH",
    matchConfidence: 94,
  },
  {
    id: "stolen-002",
    firNumber: "FIR/DL/2026/71045",
    policeStation: "Palam Police Station",
    district: "South West Delhi",
    state: "Delhi",
    reportedDate: "2026-11-10T00:00:00Z",
    itemCategory: "Electronics",
    itemDescription: "Dell XPS 15 laptop left in taxi at IGI Airport T3",
    brand: "Dell",
    model: "XPS 15 (11th Gen)",
    serialOrImei: "DL-XPS-7****",
    color: "Platinum Silver",
    estimatedValue: 185000,
    victimMasked: "R***j K***r",
    caseOfficer: "Insp. R. Sharma",
    status: "ACTIVE",
    crossMatchItemId: "item-del-001",
    matchLevel: "MEDIUM",
    matchConfidence: 61,
  },
  {
    id: "stolen-003",
    firNumber: "FIR/KA/2026/23801",
    policeStation: "Koramangala Police Station",
    district: "Bengaluru Urban",
    state: "Karnataka",
    reportedDate: "2026-10-29T00:00:00Z",
    itemCategory: "Accessories",
    itemDescription: "Gold pendant necklace (22 karat, floral motif) — lost in metro",
    brand: undefined,
    model: undefined,
    serialOrImei: undefined,
    color: "Gold",
    estimatedValue: 48000,
    victimMasked: "S***a R***n",
    caseOfficer: "HC P. Kumar",
    status: "COURT_PENDING",
    crossMatchItemId: "item-dmrc-004",
    matchLevel: "HIGH",
    matchConfidence: 88,
  },
  {
    id: "stolen-004",
    firNumber: "FIR/UP/2026/19023",
    policeStation: "Lucknow Cantonment Police Station",
    district: "Lucknow",
    state: "Uttar Pradesh",
    reportedDate: "2026-11-01T00:00:00Z",
    itemCategory: "Documents",
    itemDescription: "Passport and boarding card wallet — missing from Lucknow airport",
    brand: undefined,
    model: undefined,
    serialOrImei: "Z6****78 (Passport No.)",
    color: "Navy Blue",
    estimatedValue: 5000,
    victimMasked: "M***l T***r",
    caseOfficer: "SI R. Verma",
    status: "RECOVERED",
  },
];

const seedOfficers: AuthorityOfficer[] = [
  {
    id: "off-001",
    name: "Insp. Rajesh Sharma",
    badge: "DL/IPS/4521",
    rank: "Inspector",
    unit: "Palam Police Station",
    authorityType: "POLICE",
    jurisdiction: "South West Delhi",
    state: "Delhi",
    contactEmail: "r.sharma@delhipolice.gov.in",
    verifiedAt: "2026-10-01T00:00:00Z",
    isActive: true,
  },
  {
    id: "off-002",
    name: "SI Meera Patil",
    badge: "MH/IPS/8834",
    rank: "Sub-Inspector",
    unit: "Dadar Police Station",
    authorityType: "POLICE",
    jurisdiction: "Mumbai City",
    state: "Maharashtra",
    contactEmail: "m.patil@mumbaipolice.gov.in",
    verifiedAt: "2026-10-15T00:00:00Z",
    isActive: true,
  },
  {
    id: "off-003",
    name: "HC Prakash Kumar",
    badge: "KA/PSI/3309",
    rank: "Head Constable",
    unit: "Koramangala Police Station",
    authorityType: "POLICE",
    jurisdiction: "Bengaluru Urban",
    state: "Karnataka",
    contactEmail: "p.kumar@ksp.gov.in",
    verifiedAt: "2026-11-01T00:00:00Z",
    isActive: true,
  },
  {
    id: "off-004",
    name: "RPF Insp. Deepa Nair",
    badge: "RPF/SR/0291",
    rank: "Inspector",
    unit: "Railway Protection Force, Southern Railway",
    authorityType: "RAILWAY_RPF",
    jurisdiction: "Chennai Division",
    state: "Tamil Nadu",
    contactEmail: "d.nair@rpf.indianrailways.gov.in",
    verifiedAt: "2026-10-20T00:00:00Z",
    isActive: true,
  },
];

const seedAuditTrail: AuditEntry[] = [
  {
    id: "aud-001",
    timestamp: "2026-11-15T09:30:00Z",
    action: "ITEM_FLAGGED",
    itemId: "item-bom-002",
    actorId: "sys-crossmatch",
    actorMasked: "AI Cross-Match Engine",
    actorRole: "SYSTEM",
    details: "IMEI cross-reference returned HIGH confidence stolen match (FIR/MH/2026/48291)",
    ipMasked: "192.168.***.*4",
    signature: "sha256:aab3f1d2...e9c04",
  },
  {
    id: "aud-002",
    timestamp: "2026-11-15T11:00:00Z",
    action: "POLICE_QUERIED",
    itemId: "item-bom-002",
    actorId: "off-002",
    actorMasked: "SI M. Patil",
    actorRole: "POLICE",
    details: "Authority query submitted for iPhone 15 Pro in FINDNET BOM-CSMT custody",
    ipMasked: "10.0.***.22",
    signature: "sha256:bbc4g2e3...f0d15",
  },
  {
    id: "aud-003",
    timestamp: "2026-11-15T12:30:00Z",
    action: "ITEM_FROZEN",
    itemId: "item-bom-002",
    actorId: "admin-bom",
    actorMasked: "FINDNET Admin BOM",
    actorRole: "FINDNET_ADMIN",
    details: "Item placed on custody hold pending police verification. Claimant handover suspended.",
    ipMasked: "172.16.***.5",
    signature: "sha256:ccd5h3f4...g1e26",
  },
  {
    id: "aud-004",
    timestamp: "2026-11-25T14:00:00Z",
    action: "EVIDENCE_VERIFIED",
    itemId: "item-del-001",
    actorId: "staff-del-t3",
    actorMasked: "Staff-DEL-T3",
    actorRole: "FINDNET_STAFF",
    details: "Purchase receipt and ownership photo verified. Confidence score: 92/100",
    ipMasked: "10.0.***.14",
    signature: "sha256:dde6i4g5...h2f37",
  },
  {
    id: "aud-005",
    timestamp: "2026-11-26T09:00:00Z",
    action: "FIR_LINKED",
    itemId: "item-bom-002",
    actorId: "off-002",
    actorMasked: "SI M. Patil",
    actorRole: "POLICE",
    details: "FIR/MH/2026/48291 formally linked to VASTUU item record. Court proceedings initiated.",
    ipMasked: "10.0.***.22",
    signature: "sha256:eef7j5h6...i3g48",
  },
];

// ─── Accessors ────────────────────────────────────────────────────────────────

export function getAllEvidence(): EvidenceEntry[] {
  return [...seedEvidence];
}

export function getEvidenceByClaimId(claimId: string): EvidenceEntry[] {
  return seedEvidence.filter((e) => e.claimId === claimId);
}

export function getAllFlags(): TrustFlag[] {
  return [...seedFlags];
}

export function getFlagsByStatus(status: FlagStatus): TrustFlag[] {
  return seedFlags.filter((f) => f.status === status);
}

export function getAllStolenItems(): StolenItemRecord[] {
  return [...seedStolenItems];
}

export function getStolenItemMatches(): StolenItemRecord[] {
  return seedStolenItems.filter((s) => s.crossMatchItemId && s.matchLevel);
}

export function getAllOfficers(): AuthorityOfficer[] {
  return [...seedOfficers];
}

export function getAuditTrail(itemId?: string): AuditEntry[] {
  if (itemId) return seedAuditTrail.filter((a) => a.itemId === itemId);
  return [...seedAuditTrail];
}

// ─── Mutation helpers (in-memory for demo) ───────────────────────────────────

export function submitEvidenceEntry(
  partial: Pick<EvidenceEntry, "claimId" | "itemId" | "evidenceType" | "maskedUploader">
): EvidenceEntry {
  const entry: EvidenceEntry = {
    id: `ev-${Date.now()}`,
    claimId: partial.claimId,
    itemId: partial.itemId,
    uploadedAt: new Date().toISOString(),
    evidenceType: partial.evidenceType,
    fileHash: `sha256:${Math.random().toString(36).slice(2).repeat(3)}`,
    maskedUploader: partial.maskedUploader,
    status: "PENDING_REVIEW",
    confidenceScore: Math.floor(Math.random() * 40) + 50,
    isDoubleBlind: true,
  };
  seedEvidence.push(entry);
  return entry;
}

export function raiseFlag(
  partial: Pick<TrustFlag, "itemId" | "itemTitle" | "reason" | "details" | "raisedByMasked">
): TrustFlag {
  const flag: TrustFlag = {
    id: `flag-${Date.now()}`,
    raisedAt: new Date().toISOString(),
    itemId: partial.itemId,
    itemTitle: partial.itemTitle,
    reason: partial.reason,
    details: partial.details,
    raisedByMasked: partial.raisedByMasked,
    status: "OPEN",
  };
  seedFlags.push(flag);
  return flag;
}

// ─── Stat summary for authority dashboard ────────────────────────────────────

export function getTrustDashboardStats() {
  return {
    activeFlags: seedFlags.filter((f) => f.status === "OPEN" || f.status === "UNDER_REVIEW").length,
    escalatedToPolice: seedFlags.filter((f) => f.status === "ESCALATED_TO_POLICE").length,
    resolvedFlags: seedFlags.filter((f) => f.status === "RESOLVED").length,
    pendingEvidence: seedEvidence.filter((e) => e.status === "PENDING_REVIEW").length,
    verifiedEvidence: seedEvidence.filter((e) => e.status === "VERIFIED").length,
    stolenMatches: seedStolenItems.filter((s) => s.crossMatchItemId).length,
    activeOfficers: seedOfficers.filter((o) => o.isActive).length,
    auditEntries: seedAuditTrail.length,
  };
}
