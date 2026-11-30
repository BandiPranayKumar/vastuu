/**
 * VASTUU FINDNET Organization Platform Engine
 * Institutional onboarding, multi-hub governance, and pan-India custodial analytics.
 */

export type InstitutionType =
  | "AIRPORT"
  | "RAILWAY"
  | "METRO"
  | "CAMPUS"
  | "HOTEL"
  | "HOSPITAL"
  | "MALL"
  | "GOVERNMENT";

export type OrganizationStatus =
  | "ACTIVE"
  | "ONBOARDING"
  | "PENDING_REVIEW"
  | "SUSPENDED";

export interface Institution {
  id: string;
  name: string;
  type: InstitutionType;
  city: string;
  state: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  totalDesks: number;
  activeDesks: number;
  totalItemsLogged: number;
  recoveryRate: number; // percentage, e.g. 88.5
  joinedDate: string;
  status: OrganizationStatus;
  adminUserId?: string;
  verificationCode: string;
  logoText: string;
  complianceBadge: string;
  holdingCapacityTotal: number;
  holdingCapacityUsed: number;
  description: string;
}

export interface DeskMetrics {
  deskId: string;
  deskName: string;
  category: InstitutionType;
  itemsIn30Days: number;
  pendingClaims: number;
  recoveredItems: number;
  avgHandoverDays: number;
  statutoryDays: number;
  occupancyPercent: number;
  status: "ONLINE" | "BUSY" | "MAINTENANCE";
}

export interface OrgAnalytics {
  orgId: string;
  orgName: string;
  totalItemsAllTime: number;
  totalRecovered: number;
  recoveryRate: number;
  avgResponseTimeHours: number;
  flaggedItems: number;
  activeStaff: number;
  peakIntakeHour: string;
  monthlyIntakeTrend: { month: string; intake: number; recovered: number }[];
  categoryDistribution: { category: string; count: number; percentage: number }[];
  auditScore: number;
}

export interface OnboardingApplication {
  name: string;
  type: InstitutionType;
  city: string;
  state: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  website?: string;
  estimatedDesks: number;
  holdingCapacity: number;
  statutoryRetentionDays: number;
  nodalOfficerDesignation: string;
  documentType: "GOVT_REGISTRATION" | "AIRPORT_OPERATOR_AOC" | "UNIVERSITY_CHARTER" | "CORPORATE_CIN";
  documentNumber: string;
  notes?: string;
}

// In-memory seed institutions
export const SEED_INSTITUTIONS: Institution[] = [
  {
    id: "org-dial-delhi",
    name: "Delhi International Airport Ltd (DIAL)",
    type: "AIRPORT",
    city: "New Delhi",
    state: "Delhi",
    contactEmail: "nodal.lpo@newdelhiairport.in",
    contactPhone: "+91 11 4719 7000",
    website: "https://www.newdelhiairport.in",
    totalDesks: 4,
    activeDesks: 4,
    totalItemsLogged: 1420,
    recoveryRate: 89.4,
    joinedDate: "2024-03-15",
    status: "ACTIVE",
    verificationCode: "VASTUU-VER-DIAL-901",
    logoText: "DIAL",
    complianceBadge: "Aviation Security & DPDPA 2023 Tier-1",
    holdingCapacityTotal: 300,
    holdingCapacityUsed: 184,
    description: "Operational custody across T1, T2, T3 and Cargo Complex in coordination with CISF Airport Sector.",
  },
  {
    id: "org-cr-mumbai",
    name: "Central Railway Mumbai Division",
    type: "RAILWAY",
    city: "Mumbai",
    state: "Maharashtra",
    contactEmail: "custody.mumbai@cr.railnet.gov.in",
    contactPhone: "+91 22 2262 0123",
    website: "https://cr.indianrailways.gov.in",
    totalDesks: 6,
    activeDesks: 5,
    totalItemsLogged: 2150,
    recoveryRate: 82.1,
    joinedDate: "2024-05-10",
    status: "ACTIVE",
    verificationCode: "VASTUU-VER-CR-440",
    logoText: "CR",
    complianceBadge: "Indian Railways Standard Operating Protocol 2022",
    holdingCapacityTotal: 450,
    holdingCapacityUsed: 290,
    description: "Handling lost luggage across CSMT, Dadar, Thane, Kalyan, and Panvel hub parcel offices.",
  },
  {
    id: "org-bmrcl-blr",
    name: "Bangalore Metro Rail Corporation (Namma Metro)",
    type: "METRO",
    city: "Bengaluru",
    state: "Karnataka",
    contactEmail: "lostandfound@bmrc.co.in",
    contactPhone: "+91 80 2296 9300",
    website: "https://english.bmrc.co.in",
    totalDesks: 3,
    activeDesks: 3,
    totalItemsLogged: 840,
    recoveryRate: 91.2,
    joinedDate: "2024-07-22",
    status: "ACTIVE",
    verificationCode: "VASTUU-VER-BMRC-118",
    logoText: "BMRCL",
    complianceBadge: "Urban Transit Lost Item Assurance ISO-9001",
    holdingCapacityTotal: 180,
    holdingCapacityUsed: 78,
    description: "Network-wide lost asset processing with centralized clearing at Majestic & MG Road Interchange kiosks.",
  },
  {
    id: "org-iitb-powai",
    name: "Indian Institute of Technology Bombay",
    type: "CAMPUS",
    city: "Mumbai",
    state: "Maharashtra",
    contactEmail: "security.office@iitb.ac.in",
    contactPhone: "+91 22 2576 8989",
    website: "https://www.iitb.ac.in",
    totalDesks: 2,
    activeDesks: 2,
    totalItemsLogged: 530,
    recoveryRate: 94.6,
    joinedDate: "2024-09-01",
    status: "ACTIVE",
    verificationCode: "VASTUU-VER-IITB-702",
    logoText: "IITB",
    complianceBadge: "Campus Safety & Student Rights Code",
    holdingCapacityTotal: 120,
    holdingCapacityUsed: 36,
    description: "Central Security Lost & Found repository at Main Gate & Central Library serving 12,000+ students and faculty.",
  },
  {
    id: "org-aiims-delhi",
    name: "AIIMS New Delhi Central Hospital Hub",
    type: "HOSPITAL",
    city: "New Delhi",
    state: "Delhi",
    contactEmail: "security.helpdesk@aiims.edu",
    contactPhone: "+91 11 2658 8500",
    website: "https://www.aiims.edu",
    totalDesks: 2,
    activeDesks: 1,
    totalItemsLogged: 390,
    recoveryRate: 78.4,
    joinedDate: "2024-11-04",
    status: "ONBOARDING",
    verificationCode: "VASTUU-VER-AIIMS-305",
    logoText: "AIIMS",
    complianceBadge: "NABH Hospital Security & Patient Property Protocol",
    holdingCapacityTotal: 100,
    holdingCapacityUsed: 42,
    description: "OPD and Emergency wing patient property custody and visitor recovery terminal.",
  },
  {
    id: "org-phoenix-blr",
    name: "Phoenix Marketcity & Palladium Bengaluru",
    type: "MALL",
    city: "Bengaluru",
    state: "Karnataka",
    contactEmail: "concierge.blr@phoenixmarketcity.com",
    contactPhone: "+91 80 6726 6111",
    website: "https://www.phoenixmarketcity.com/bangalore",
    totalDesks: 2,
    activeDesks: 2,
    totalItemsLogged: 410,
    recoveryRate: 86.8,
    joinedDate: "2025-01-18",
    status: "ACTIVE",
    verificationCode: "VASTUU-VER-PHNX-882",
    logoText: "PHNX",
    complianceBadge: "Retail Customer Experience Assurance Standard",
    holdingCapacityTotal: 90,
    holdingCapacityUsed: 28,
    description: "Customer service desk custody for luxury retail visitor lost luggage, devices, and accessories.",
  },
];

// Active in-memory registry
let institutionsState: Institution[] = [...SEED_INSTITUTIONS];

export const INSTITUTION_DESKS_METRICS: Record<string, DeskMetrics[]> = {
  "org-dial-delhi": [
    {
      deskId: "desk-del-t3",
      deskName: "Terminal 3 Arrival Hall - Custody Suite B",
      category: "AIRPORT",
      itemsIn30Days: 142,
      pendingClaims: 8,
      recoveredItems: 126,
      avgHandoverDays: 2.1,
      statutoryDays: 90,
      occupancyPercent: 80,
      status: "ONLINE",
    },
    {
      deskId: "desk-del-t1",
      deskName: "Terminal 1 Domestic Security Custody Desk",
      category: "AIRPORT",
      itemsIn30Days: 64,
      pendingClaims: 3,
      recoveredItems: 59,
      avgHandoverDays: 1.8,
      statutoryDays: 90,
      occupancyPercent: 55,
      status: "ONLINE",
    },
    {
      deskId: "desk-del-t2",
      deskName: "Terminal 2 Ground Operations Kiosk",
      category: "AIRPORT",
      itemsIn30Days: 38,
      pendingClaims: 2,
      recoveredItems: 34,
      avgHandoverDays: 2.4,
      statutoryDays: 90,
      occupancyPercent: 42,
      status: "ONLINE",
    },
  ],
  "org-cr-mumbai": [
    {
      deskId: "desk-bom-csmt",
      deskName: "CSMT Platform 1 Station Director Office",
      category: "RAILWAY",
      itemsIn30Days: 110,
      pendingClaims: 12,
      recoveredItems: 88,
      avgHandoverDays: 3.4,
      statutoryDays: 30,
      occupancyPercent: 76,
      status: "ONLINE",
    },
    {
      deskId: "desk-bom-dadar",
      deskName: "Dadar Central Junction Parcel Lost Office",
      category: "RAILWAY",
      itemsIn30Days: 85,
      pendingClaims: 9,
      recoveredItems: 68,
      avgHandoverDays: 3.1,
      statutoryDays: 30,
      occupancyPercent: 68,
      status: "ONLINE",
    },
  ],
  "org-bmrcl-blr": [
    {
      deskId: "desk-blr-majestic",
      deskName: "Nadaprabhu Kempegowda Interchange Kiosk",
      category: "METRO",
      itemsIn30Days: 78,
      pendingClaims: 4,
      recoveredItems: 72,
      avgHandoverDays: 1.2,
      statutoryDays: 15,
      occupancyPercent: 44,
      status: "ONLINE",
    },
    {
      deskId: "desk-blr-mgroad",
      deskName: "MG Road Station Concourse Desk",
      category: "METRO",
      itemsIn30Days: 45,
      pendingClaims: 2,
      recoveredItems: 41,
      avgHandoverDays: 1.1,
      statutoryDays: 15,
      occupancyPercent: 32,
      status: "ONLINE",
    },
  ],
  "org-iitb-powai": [
    {
      deskId: "desk-iitb-main",
      deskName: "Main Gate Security Central Hub",
      category: "CAMPUS",
      itemsIn30Days: 32,
      pendingClaims: 1,
      recoveredItems: 30,
      avgHandoverDays: 0.9,
      statutoryDays: 180,
      occupancyPercent: 30,
      status: "ONLINE",
    },
  ],
  "org-aiims-delhi": [
    {
      deskId: "desk-aiims-opd",
      deskName: "Rajkumari Amrit Kaur OPD Central Lost Desk",
      category: "HOSPITAL",
      itemsIn30Days: 28,
      pendingClaims: 6,
      recoveredItems: 20,
      avgHandoverDays: 2.7,
      statutoryDays: 60,
      occupancyPercent: 42,
      status: "ONLINE",
    },
  ],
  "org-phoenix-blr": [
    {
      deskId: "desk-phnx-concierge",
      deskName: "Ground Floor Customer Concierge Desk",
      category: "MALL",
      itemsIn30Days: 39,
      pendingClaims: 3,
      recoveredItems: 35,
      avgHandoverDays: 1.4,
      statutoryDays: 30,
      occupancyPercent: 31,
      status: "ONLINE",
    },
  ],
};

export const MOCK_ORG_ANALYTICS: Record<string, OrgAnalytics> = {
  "org-dial-delhi": {
    orgId: "org-dial-delhi",
    orgName: "Delhi International Airport Ltd (DIAL)",
    totalItemsAllTime: 1420,
    totalRecovered: 1269,
    recoveryRate: 89.4,
    avgResponseTimeHours: 4.8,
    flaggedItems: 6,
    activeStaff: 18,
    peakIntakeHour: "18:00 - 22:00 (Evening Flights Peak)",
    auditScore: 98.2,
    monthlyIntakeTrend: [
      { month: "Jun", intake: 210, recovered: 188 },
      { month: "Jul", intake: 245, recovered: 220 },
      { month: "Aug", intake: 260, recovered: 232 },
      { month: "Sep", intake: 230, recovered: 205 },
      { month: "Oct", intake: 285, recovered: 255 },
      { month: "Nov", intake: 190, recovered: 169 },
    ],
    categoryDistribution: [
      { category: "Electronics & Laptops", count: 580, percentage: 40.8 },
      { category: "Luggage & Carry-on", count: 420, percentage: 29.6 },
      { category: "Wallets & Documents", count: 260, percentage: 18.3 },
      { category: "Jewelry & Watches", count: 110, percentage: 7.7 },
      { category: "Others", count: 50, percentage: 3.6 },
    ],
  },
  "org-cr-mumbai": {
    orgId: "org-cr-mumbai",
    orgName: "Central Railway Mumbai Division",
    totalItemsAllTime: 2150,
    totalRecovered: 1765,
    recoveryRate: 82.1,
    avgResponseTimeHours: 11.2,
    flaggedItems: 14,
    activeStaff: 24,
    peakIntakeHour: "09:00 - 12:00 (Morning Rush Hours)",
    auditScore: 94.6,
    monthlyIntakeTrend: [
      { month: "Jun", intake: 340, recovered: 275 },
      { month: "Jul", intake: 390, recovered: 320 },
      { month: "Aug", intake: 410, recovered: 335 },
      { month: "Sep", intake: 360, recovered: 295 },
      { month: "Oct", intake: 380, recovered: 315 },
      { month: "Nov", intake: 270, recovered: 225 },
    ],
    categoryDistribution: [
      { category: "Backpacks & Umbrellas", count: 820, percentage: 38.1 },
      { category: "Mobile Phones & Chargers", count: 680, percentage: 31.6 },
      { category: "Govt IDs & Passbooks", count: 410, percentage: 19.1 },
      { category: "Luggage Trunks", count: 160, percentage: 7.4 },
      { category: "Others", count: 80, percentage: 3.8 },
    ],
  },
  "org-bmrcl-blr": {
    orgId: "org-bmrcl-blr",
    orgName: "Bangalore Metro Rail Corporation (Namma Metro)",
    totalItemsAllTime: 840,
    totalRecovered: 766,
    recoveryRate: 91.2,
    avgResponseTimeHours: 2.6,
    flaggedItems: 2,
    activeStaff: 12,
    peakIntakeHour: "17:30 - 20:30 (Tech Corridor Commute)",
    auditScore: 99.1,
    monthlyIntakeTrend: [
      { month: "Jun", intake: 120, recovered: 110 },
      { month: "Jul", intake: 145, recovered: 132 },
      { month: "Aug", intake: 155, recovered: 142 },
      { month: "Sep", intake: 135, recovered: 124 },
      { month: "Oct", intake: 160, recovered: 146 },
      { month: "Nov", intake: 125, recovered: 112 },
    ],
    categoryDistribution: [
      { category: "Tech Badges & Cards", count: 320, percentage: 38.1 },
      { category: "Earbuds & Headphones", count: 260, percentage: 31.0 },
      { category: "Lunch Boxes & Bottles", count: 140, percentage: 16.7 },
      { category: "Umbrellas & Jackets", count: 90, percentage: 10.7 },
      { category: "Others", count: 30, percentage: 3.5 },
    ],
  },
};

/**
 * Accessor Functions
 */

export function getAllInstitutions(): Institution[] {
  return [...institutionsState];
}

export function getInstitutionById(id: string): Institution | undefined {
  return institutionsState.find((inst) => inst.id === id);
}

export function getInstitutionDesks(orgId: string): DeskMetrics[] {
  return INSTITUTION_DESKS_METRICS[orgId] || [];
}

export function getOrgAnalytics(orgId: string): OrgAnalytics {
  if (MOCK_ORG_ANALYTICS[orgId]) {
    return MOCK_ORG_ANALYTICS[orgId];
  }
  const inst = getInstitutionById(orgId);
  return {
    orgId,
    orgName: inst?.name || "Partner Hub",
    totalItemsAllTime: inst?.totalItemsLogged || 120,
    totalRecovered: Math.round((inst?.totalItemsLogged || 120) * 0.85),
    recoveryRate: inst?.recoveryRate || 85.0,
    avgResponseTimeHours: 6.5,
    flaggedItems: 1,
    activeStaff: 4,
    peakIntakeHour: "12:00 - 16:00",
    auditScore: 96.0,
    monthlyIntakeTrend: [
      { month: "Jun", intake: 18, recovered: 15 },
      { month: "Jul", intake: 22, recovered: 19 },
      { month: "Aug", intake: 25, recovered: 21 },
      { month: "Sep", intake: 20, recovered: 17 },
      { month: "Oct", intake: 28, recovered: 24 },
      { month: "Nov", intake: 15, recovered: 13 },
    ],
    categoryDistribution: [
      { category: "Personal Electronics", count: 48, percentage: 40 },
      { category: "Wallets & Cards", count: 36, percentage: 30 },
      { category: "Apparel & Bags", count: 24, percentage: 20 },
      { category: "Others", count: 12, percentage: 10 },
    ],
  };
}

export function getOrgDashboardStats() {
  const all = institutionsState;
  const totalPartners = all.length;
  const activeDesks = all.reduce((acc, curr) => acc + curr.activeDesks, 0);
  const totalLogged = all.reduce((acc, curr) => acc + curr.totalItemsLogged, 0);
  const avgRecoveryRate =
    all.length > 0
      ? Number((all.reduce((acc, curr) => acc + curr.recoveryRate, 0) / all.length).toFixed(1))
      : 86.5;

  return {
    totalPartners,
    activeDesks,
    totalItemsLogged: totalLogged,
    avgRecoveryRate,
    citiesCovered: Array.from(new Set(all.map((i) => i.city))).length,
  };
}

export function submitOnboardingApplication(data: OnboardingApplication): Institution {
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const id = `org-${data.name.toLowerCase().replace(/[^a-z0-9]/g, "-").slice(0, 16)}-${randomSuffix}`;
  
  const newOrg: Institution = {
    id,
    name: data.name,
    type: data.type,
    city: data.city,
    state: data.state,
    contactEmail: data.contactEmail,
    contactPhone: data.contactPhone,
    website: data.website || "",
    totalDesks: Number(data.estimatedDesks) || 1,
    activeDesks: Number(data.estimatedDesks) || 1,
    totalItemsLogged: 0,
    recoveryRate: 100.0,
    joinedDate: new Date().toISOString().split("T")[0],
    status: "ONBOARDING",
    verificationCode: `VASTUU-VER-${data.type.slice(0, 4)}-${randomSuffix}`,
    logoText: data.name.slice(0, 4).toUpperCase(),
    complianceBadge: `${data.documentType.replace(/_/g, " ")} Verified`,
    holdingCapacityTotal: Number(data.holdingCapacity) || 50,
    holdingCapacityUsed: 0,
    description: data.notes || `Institutional recovery desk for ${data.name}. Retention: ${data.statutoryRetentionDays || 30} days.`,
  };

  institutionsState = [newOrg, ...institutionsState];
  return newOrg;
}
