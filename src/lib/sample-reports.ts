export interface SampleReport {
  id: string;
  type: "LOST" | "FOUND";
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  state: string;
  city: string;
  approxLocation: string;
  eventDate: string;
  brand: string;
  color: string;
  status: "ACTIVE" | "POTENTIAL_MATCH";
  verificationHint: string;
}

export const SAMPLE_REPORTS: SampleReport[] = [
  {
    id: "rep-001",
    type: "LOST",
    title: "Black Lenovo ThinkPad Laptop Bag",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    description:
      "Water-resistant black backpack with 15.6-inch padded laptop compartment, 65W USB-C charger, and a grey ruled notebook.",
    state: "Telangana",
    city: "Hyderabad",
    approxLocation: "Rajiv Gandhi International Airport (Terminal 1)",
    eventDate: "2026-11-25",
    brand: "Lenovo",
    color: "Black / Charcoal",
    status: "ACTIVE",
    verificationHint: "Distinctive keychain tag or sticker inside inner sleeve",
  },
  {
    id: "rep-002",
    type: "FOUND",
    title: "Dark Laptop Backpack (Office Travel)",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    description:
      "Found near Gate 14 baggage reclaim carousel. Contains power adapter and ruled stationery notebook.",
    state: "Karnataka",
    city: "Bengaluru",
    approxLocation: "Kempegowda International Airport (T2 Transit)",
    eventDate: "2026-11-26",
    brand: "Lenovo",
    color: "Dark Charcoal",
    status: "POTENTIAL_MATCH",
    verificationHint: "Confirm exact notebook cover note or laptop model inside",
  },
  {
    id: "rep-003",
    type: "LOST",
    title: "Titan Octane Chronograph Watch",
    category: "jewellery-watches",
    categoryLabel: "Watches & Jewellery",
    description:
      "Stainless steel metallic bracelet watch with deep navy blue dial. Small hairline mark near the 2 o'clock bezel.",
    state: "Maharashtra",
    city: "Mumbai",
    approxLocation: "Chhatrapati Shivaji Maharaj Terminus (Platform 4)",
    eventDate: "2026-11-24",
    brand: "Titan",
    color: "Silver / Navy Dial",
    status: "ACTIVE",
    verificationHint: "Caseback engraving initials and exact bezel mark position",
  },
  {
    id: "rep-004",
    type: "FOUND",
    title: "Blue Dial Metal Chronograph Wristwatch",
    category: "jewellery-watches",
    categoryLabel: "Watches & Jewellery",
    description:
      "Turned in at the railway lost-property desk by a commuter traveling on the Mumbai–Pune Intercity corridor.",
    state: "Maharashtra",
    city: "Pune",
    approxLocation: "Pune Junction Railway Station Concourse",
    eventDate: "2026-11-25",
    brand: "Titan",
    color: "Silver / Blue",
    status: "POTENTIAL_MATCH",
    verificationHint: "Describe back engraving or watch clasp lock adjustment",
  },
  {
    id: "rep-005",
    type: "LOST",
    title: "Brown Leather Tri-Fold Wallet",
    category: "bags-wallets",
    categoryLabel: "Bags, Wallets & Backpacks",
    description:
      "WildHorn brown genuine leather wallet containing transit smart card and personal IDs (kept confidential).",
    state: "Delhi (NCT)",
    city: "New Delhi",
    approxLocation: "Rajiv Chowk Metro Station (Gate 3)",
    eventDate: "2026-11-27",
    brand: "WildHorn",
    color: "Chestnut Brown",
    status: "ACTIVE",
    verificationHint: "Confirm name on enclosed ID card and metro card number suffix",
  },
  {
    id: "rep-006",
    type: "FOUND",
    title: "Brown Leather Wallet with Transit Card",
    category: "bags-wallets",
    categoryLabel: "Bags, Wallets & Backpacks",
    description:
      "Deposited safely at DMRC Customer Care Kiosk. Government ID and metro travel card secured inside.",
    state: "Delhi (NCT)",
    city: "New Delhi",
    approxLocation: "Kashmere Gate Metro Interchange",
    eventDate: "2026-11-27",
    brand: "WildHorn",
    color: "Brown",
    status: "ACTIVE",
    verificationHint: "Claim at station desk with original matching photo ID",
  },
];
