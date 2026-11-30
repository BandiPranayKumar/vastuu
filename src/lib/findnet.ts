/**
 * VASTUU FINDNET Institutional Custody & Desk Terminal Engine
 * Powers verified lost-property offices at airports, railway stations, metro kiosks, and universities.
 */

export interface VerifiedDesk {
  id: string;
  code: string;
  name: string;
  category: "AIRPORT" | "RAILWAY" | "METRO" | "CAMPUS" | "HOTEL";
  city: string;
  state: string;
  terminalLocation: string;
  nodalAuthority: string;
  contactEmail: string;
  contactPhone: string;
  biometricLockersTotal: number;
  biometricLockersOccupied: number;
  statutoryHoldingDays: number;
  digitalSignatureKey: string;
}

export interface CustodialItem {
  id: string;
  deskId: string;
  tagId: string; // e.g. TAG-DEL-8921
  title: string;
  category: string;
  brand: string;
  color: string;
  condition: string;
  lockerId: string; // e.g. "Vault Room A / Locker #14"
  intakeDate: string;
  intakeStaff: string;
  status: "SAFE_CUSTODY" | "CLAIM_PENDING" | "HANDOVER_SCHEDULED" | "RECOVERED";
  secretQuestion: string;
  sha256SerialHash?: string;
  claimId?: string;
  claimantMaskedName?: string;
  claimMatchScore?: number;
}

export interface CustodialClaim {
  id: string;
  itemId: string;
  deskId: string;
  itemTitle: string;
  claimantMaskedName: string;
  claimantAnswer: string;
  matchScore: number;
  status: "PENDING_REVIEW" | "APPROVED_OTP_ISSUED" | "RECOVERED" | "REJECTED";
  otpCode: string;
  submittedAt: string;
  reviewedByStaff?: string;
  staffNotes?: string;
}

export interface RecoveryCertificate {
  certificateNumber: string; // VASTUU-REC-2026-XXXX
  itemTagId: string;
  itemTitle: string;
  deskCode: string;
  deskName: string;
  claimantMaskedName: string;
  handoverOfficer: string;
  handoverTimestamp: string;
  sha256LedgerHash: string;
  handoverType: string;
}

export const VERIFIED_DESKS: VerifiedDesk[] = [
  {
    id: "desk-del-t3",
    code: "DEL-T3-LPO",
    name: "Indira Gandhi International Airport (Terminal 3)",
    category: "AIRPORT",
    city: "New Delhi",
    state: "Delhi",
    terminalLocation: "Terminal 3 Arrival Hall, Custody Suite B",
    nodalAuthority: "Delhi International Airport Ltd (DIAL) & CISF",
    contactEmail: "lpo.t3@newdelhiairport.in",
    contactPhone: "+91 11 4719 7001",
    biometricLockersTotal: 60,
    biometricLockersOccupied: 48,
    statutoryHoldingDays: 90,
    digitalSignatureKey: "dial-cisf-vault-rsa4096-del-t3",
  },
  {
    id: "desk-bom-csmt",
    code: "CR-CSMT-CUS",
    name: "CSMT Central Lost Property Bureau",
    category: "RAILWAY",
    city: "Mumbai",
    state: "Maharashtra",
    terminalLocation: "Platform 1, Station Director Office Complex",
    nodalAuthority: "Central Railway Mumbai Division",
    contactEmail: "custody.csmt@cr.railnet.gov.in",
    contactPhone: "+91 22 2262 0123",
    biometricLockersTotal: 45,
    biometricLockersOccupied: 34,
    statutoryHoldingDays: 90,
    digitalSignatureKey: "ir-cr-csmt-sec-sig-2026",
  },
  {
    id: "desk-blr-t2",
    code: "BLR-BIAL-LP",
    name: "Kempegowda International Airport (Terminal 2)",
    category: "AIRPORT",
    city: "Bengaluru",
    state: "Karnataka",
    terminalLocation: "Terminal 2 Ground Floor, Baggage Services Desk",
    nodalAuthority: "Bangalore International Airport Limited (BIAL)",
    contactEmail: "lostproperty@bialairport.com",
    contactPhone: "+91 80 6678 2424",
    biometricLockersTotal: 75,
    biometricLockersOccupied: 62,
    statutoryHoldingDays: 90,
    digitalSignatureKey: "bial-kempegowda-t2-vault-key",
  },
  {
    id: "desk-del-dmrc",
    code: "DMRC-KG-NET",
    name: "DMRC Kashmere Gate Interchange Kiosk",
    category: "METRO",
    city: "Delhi",
    state: "Delhi",
    terminalLocation: "Concourse Level, Gate 4 Lost Property Bureau",
    nodalAuthority: "Delhi Metro Rail Corporation Ltd",
    contactEmail: "custody@dmrc.org",
    contactPhone: "+91 11 2341 7910",
    biometricLockersTotal: 40,
    biometricLockersOccupied: 29,
    statutoryHoldingDays: 60,
    digitalSignatureKey: "dmrc-metro-kashmeregate-vault",
  },
  {
    id: "desk-iisc-blr",
    code: "IISC-SEC-01",
    name: "Indian Institute of Science Central Custody",
    category: "CAMPUS",
    city: "Bengaluru",
    state: "Karnataka",
    terminalLocation: "Main Security Control Room, Admin Block",
    nodalAuthority: "IISc Security & Estate Office",
    contactEmail: "security.desk@iisc.ac.in",
    contactPhone: "+91 80 2293 2400",
    biometricLockersTotal: 25,
    biometricLockersOccupied: 18,
    statutoryHoldingDays: 120,
    digitalSignatureKey: "iisc-central-custody-rsa2048",
  },
];

export const SEED_CUSTODIAL_ITEMS: CustodialItem[] = [
  {
    id: "cus-01",
    deskId: "desk-del-t3",
    tagId: "TAG-DEL-9821",
    title: "Dell XPS 15 (9520) Silver Laptop",
    category: "electronics",
    brand: "Dell",
    color: "Silver",
    condition: "Intact with neoprene sleeve & 130W charger",
    lockerId: "Vault Room 1 / Biometric Locker #A-14",
    intakeDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    intakeStaff: "Officer R. K. Verma (CISF #4182)",
    status: "CLAIM_PENDING",
    secretQuestion: "What sticker is on the laptop lid and what brand is the USB drive inside the sleeve?",
    sha256SerialHash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    claimId: "clm-01",
    claimantMaskedName: "Aarav S.",
    claimMatchScore: 94,
  },
  {
    id: "cus-02",
    deskId: "desk-del-t3",
    tagId: "TAG-DEL-9844",
    title: "Space Grey iPhone 15 Pro Max",
    category: "mobiles",
    brand: "Apple",
    color: "Space Grey",
    condition: "Locked with clear silicone case, undamaged screen",
    lockerId: "Vault Room 1 / Biometric Locker #A-22",
    intakeDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    intakeStaff: "Officer S. Nair (DIAL Ground Ops)",
    status: "SAFE_CUSTODY",
    secretQuestion: "What wallpaper photo is on the lockscreen?",
    sha256SerialHash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  },
  {
    id: "cus-03",
    deskId: "desk-bom-csmt",
    tagId: "TAG-BOM-4412",
    title: "Wildcraft 45L Camo Green Rucksack",
    category: "bags",
    brand: "Wildcraft",
    color: "Green",
    condition: "Good condition, rain cover attached",
    lockerId: "Safe Room 2 / Rack #B-04",
    intakeDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    intakeStaff: "Superintendent P. Joshi (CR #8841)",
    status: "CLAIM_PENDING",
    secretQuestion: "What book and college ID card is in the top zipper pocket?",
    claimId: "clm-02",
    claimantMaskedName: "Rohan M.",
    claimMatchScore: 89,
  },
  {
    id: "cus-04",
    deskId: "desk-blr-t2",
    tagId: "TAG-BLR-2109",
    title: "Titan Edge Slim Analog Watch",
    category: "watches",
    brand: "Titan",
    color: "Black",
    condition: "Sapphire glass intact, black leather strap",
    lockerId: "Jewelry Safe Vault #C-08",
    intakeDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    intakeStaff: "Officer M. Fernandez (BIAL Security)",
    status: "HANDOVER_SCHEDULED",
    secretQuestion: "What inscription is engraved on the rear caseback?",
    claimId: "clm-03",
    claimantMaskedName: "Priya K.",
    claimMatchScore: 91,
  },
];

export const SEED_CLAIMS: CustodialClaim[] = [
  {
    id: "clm-01",
    itemId: "cus-01",
    deskId: "desk-del-t3",
    itemTitle: "Dell XPS 15 (9520) Silver Laptop",
    claimantMaskedName: "Aarav S.",
    claimantAnswer: "It has a white GitHub Octocat sticker in bottom-left corner and a Sandisk 64GB Extreme red USB drive in the front sleeve pocket.",
    matchScore: 94,
    status: "PENDING_REVIEW",
    otpCode: "482910",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: "clm-02",
    itemId: "cus-03",
    deskId: "desk-bom-csmt",
    itemTitle: "Wildcraft 45L Camo Green Rucksack",
    claimantMaskedName: "Rohan M.",
    claimantAnswer: "Inside the top flap is a copy of 'Atomic Habits' with my name inscribed on page 1 and a blue Hyderabad Metro smartcard.",
    matchScore: 89,
    status: "PENDING_REVIEW",
    otpCode: "719340",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: "clm-03",
    itemId: "cus-04",
    deskId: "desk-blr-t2",
    itemTitle: "Titan Edge Slim Analog Watch",
    claimantMaskedName: "Priya K.",
    claimantAnswer: "The caseback has the laser engraving 'To Priya - With Love 2022' along with serial ending in 904.",
    matchScore: 91,
    status: "APPROVED_OTP_ISSUED",
    otpCode: "553218",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    reviewedByStaff: "Officer M. Fernandez",
    staffNotes: "Engraving matches caseback inspection. 6-Digit Handover OTP generated for physical desk claim.",
  },
];

export const SEED_RECOVERY_RECORDS: RecoveryCertificate[] = [
  {
    certificateNumber: "VASTUU-REC-2026-0914",
    itemTagId: "TAG-DEL-7411",
    itemTitle: "Lenovo ThinkPad X1 Carbon Gen 10",
    deskCode: "DEL-T3-LPO",
    deskName: "Indira Gandhi International Airport (Terminal 3)",
    claimantMaskedName: "Vikram N.",
    handoverOfficer: "Inspector R. K. Verma",
    handoverTimestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    sha256LedgerHash: "7b41982b6c1092e44d32098481ff23091cb641a9981e4b309f4819aa1234bc91",
    handoverType: "In-Person Physical Terminal Desk Release",
  },
  {
    certificateNumber: "VASTUU-REC-2026-0882",
    itemTagId: "TAG-BOM-3901",
    itemTitle: "Bose QuietComfort 45 Headphones (Midnight)",
    deskCode: "CR-CSMT-CUS",
    deskName: "CSMT Central Lost Property Bureau",
    claimantMaskedName: "Ananya G.",
    handoverOfficer: "Superintendent P. Joshi",
    handoverTimestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    sha256LedgerHash: "3f91804bda9081e723910948ac019482b610948aa982310ffbc1094892147712",
    handoverType: "In-Person Station Master Counter Release",
  },
];

// In-memory runtime state
let memoryDesks = [...VERIFIED_DESKS];
let memoryItems = [...SEED_CUSTODIAL_ITEMS];
let memoryClaims = [...SEED_CLAIMS];
let memoryRecords = [...SEED_RECOVERY_RECORDS];

export async function getDesks(): Promise<VerifiedDesk[]> {
  return memoryDesks;
}

export async function getDeskById(id: string): Promise<VerifiedDesk | undefined> {
  return memoryDesks.find((d) => d.id === id || d.code.toLowerCase() === id.toLowerCase());
}

export async function getDeskCustodialItems(deskId: string): Promise<CustodialItem[]> {
  return memoryItems.filter((item) => item.deskId === deskId);
}

export async function getDeskClaims(deskId: string): Promise<CustodialClaim[]> {
  return memoryClaims.filter((claim) => claim.deskId === deskId);
}

export async function getDeskRecoveryRecords(deskCode?: string): Promise<RecoveryCertificate[]> {
  if (!deskCode) return memoryRecords;
  return memoryRecords.filter((rec) => rec.deskCode === deskCode);
}

export async function registerNewCustodialIntake(data: {
  deskId: string;
  title: string;
  category: string;
  brand?: string;
  color?: string;
  condition?: string;
  lockerId: string;
  secretQuestion: string;
  serialNumber?: string;
  intakeStaff: string;
}): Promise<CustodialItem> {
  const desk = memoryDesks.find((d) => d.id === data.deskId) || memoryDesks[0];
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const tagId = `TAG-${desk.code.split("-")[0]}-${randomSuffix}`;

  const newItem: CustodialItem = {
    id: `cus-${Date.now().toString(36)}`,
    deskId: data.deskId,
    tagId,
    title: data.title,
    category: data.category || "other",
    brand: data.brand || "Unbranded",
    color: data.color || "Standard",
    condition: data.condition || "Intact",
    lockerId: data.lockerId || `Biometric Locker #${randomSuffix % 50 + 1}`,
    intakeDate: new Date().toISOString(),
    intakeStaff: data.intakeStaff || "Custody Officer",
    status: "SAFE_CUSTODY",
    secretQuestion: data.secretQuestion,
    sha256SerialHash: data.serialNumber ? `sha256:${data.serialNumber.length}fa981...` : undefined,
  };

  memoryItems.unshift(newItem);
  return newItem;
}

export async function approveClaimOtp(claimId: string, staffName: string): Promise<CustodialClaim | null> {
  const claim = memoryClaims.find((c) => c.id === claimId);
  if (!claim) return null;

  claim.status = "APPROVED_OTP_ISSUED";
  claim.reviewedByStaff = staffName;
  claim.staffNotes = "Proof challenge verified by desk officer. 6-Digit Handover OTP generated.";

  // Update related item status
  const item = memoryItems.find((i) => i.id === claim.itemId);
  if (item) {
    item.status = "HANDOVER_SCHEDULED";
  }

  return claim;
}

export async function executeHandoverWithOtp(
  claimId: string,
  enteredOtp: string,
  staffName: string
): Promise<{ success: boolean; certificate?: RecoveryCertificate; error?: string }> {
  const claim = memoryClaims.find((c) => c.id === claimId);
  if (!claim) {
    return { success: false, error: "Claim record not found in system." };
  }

  if (claim.otpCode !== enteredOtp.trim()) {
    return { success: false, error: "Invalid claimant Handover OTP. Verification failed." };
  }

  const item = memoryItems.find((i) => i.id === claim.itemId);
  const desk = memoryDesks.find((d) => d.id === claim.deskId);

  // Update states
  claim.status = "RECOVERED";
  if (item) item.status = "RECOVERED";

  // Issue official Recovery Certificate
  const randomCertId = Math.floor(1000 + Math.random() * 9000);
  const certificate: RecoveryCertificate = {
    certificateNumber: `VASTUU-REC-2026-${randomCertId}`,
    itemTagId: item?.tagId || "TAG-UNKNOWN",
    itemTitle: claim.itemTitle,
    deskCode: desk?.code || "DEL-T3-LPO",
    deskName: desk?.name || "Official Verified Desk",
    claimantMaskedName: claim.claimantMaskedName,
    handoverOfficer: staffName || "Custodial Desk Officer",
    handoverTimestamp: new Date().toISOString(),
    sha256LedgerHash: `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`,
    handoverType: "In-Person Physical Terminal Desk Release",
  };

  memoryRecords.unshift(certificate);
  return { success: true, certificate };
}
