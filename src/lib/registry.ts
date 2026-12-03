/**
 * VASTUU Pan-India Registry Types & Client-Safe Seed Data
 */

export interface PublicReportItem {
  id: string;
  type: "LOST" | "FOUND";
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  brand?: string | null;
  modelName?: string | null;
  color?: string | null;
  state: string;
  city: string;
  approxLocation: string;
  latitude: number;
  longitude: number;
  eventDate: string;
  createdAt: string;
  status: "ACTIVE" | "POTENTIAL_MATCH" | "CLAIM_PENDING" | "RECOVERED";
  imageUrl?: string | null;
  relevanceScore?: number;
  corridorMatch?: {
    corridorId: string;
    corridorName: string;
    distanceKm: number;
  } | null;
  distanceKm?: number;
}

// Enriched Pan-India Registry Seed across key Indian Transit Hubs & States
export const SEED_PAN_INDIA_REPORTS: PublicReportItem[] = [
  {
    id: "rep-hyd-01",
    type: "LOST",
    title: "Black Dell XPS 15 9520 Laptop",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    brand: "Dell",
    modelName: "XPS 15",
    color: "Black / Platinum Silver",
    description: "High-spec developer laptop in a grey Tomtoc padded neoprene sleeve with USB-C 130W charger. Left on waiting bench near Gate 4 departure lounge.",
    state: "Telangana",
    city: "Hyderabad",
    approxLocation: "Begumpet Airport Metro Corridor",
    latitude: 17.4435,
    longitude: 78.4682,
    eventDate: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
  },
  {
    id: "rep-del-02",
    type: "FOUND",
    title: "Natural Titanium iPhone 15 Pro (256GB)",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    brand: "Apple",
    modelName: "iPhone 15 Pro",
    color: "Natural Titanium",
    description: "Found at charging counter with transparent ESR MagSafe case. Screen locked, emergency contact shows an airline boarding stub inside.",
    state: "Delhi (NCT)",
    city: "Delhi",
    approxLocation: "IGI Airport Terminal 3 (Concourse Gate 28)",
    latitude: 28.5562,
    longitude: 77.1000,
    eventDate: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    status: "POTENTIAL_MATCH",
    imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80",
  },
  {
    id: "rep-blr-03",
    type: "LOST",
    title: "Titan Octane Chronograph Steel Watch",
    category: "jewellery-watches",
    categoryLabel: "Watches & Jewellery",
    brand: "Titan",
    modelName: "Octane Active",
    color: "Silver & Navy Blue",
    description: "Stainless steel linked bracelet with dark navy sunray dial and silver indices. Small surface scuff on outer tachymeter bezel.",
    state: "Karnataka",
    city: "Bengaluru",
    approxLocation: "KSR Bengaluru Railway Station Platform 1",
    latitude: 12.9781,
    longitude: 77.5695,
    eventDate: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80",
  },
  {
    id: "rep-bom-04",
    type: "FOUND",
    title: "Wildcraft 45L Rucksack Trekking Backpack",
    category: "luggage-travel",
    categoryLabel: "Luggage & Travel Bags",
    brand: "Wildcraft",
    modelName: "Trailblazer 45",
    color: "Forest Green & Slate",
    description: "45-litre rucksack with fluorescent rain cover stowed in bottom pocket. Handed over to CSMT Station Central Custody Desk.",
    state: "Maharashtra",
    city: "Mumbai",
    approxLocation: "CSMT Central Station Main Concourse",
    latitude: 18.9401,
    longitude: 72.8354,
    eventDate: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
  },
  {
    id: "rep-maa-05",
    type: "LOST",
    title: "Sony WH-1000XM5 Wireless Headphones",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    brand: "Sony",
    modelName: "WH-1000XM5",
    color: "Black",
    description: "Black over-ear noise-cancelling headphones in original zippered case. Custom silver laser engraving initials 'RV' on inner right slider.",
    state: "Tamil Nadu",
    city: "Chennai",
    approxLocation: "Puratchi Thalaivar Dr. M.G.R. Central Station Waiting Hall",
    latitude: 13.0827,
    longitude: 80.2754,
    eventDate: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80",
  },
  {
    id: "rep-pnq-06",
    type: "FOUND",
    title: "Brown Leather Bifold Wallet with Cards",
    category: "bags-wallets",
    categoryLabel: "Bags, Wallets & Backpacks",
    brand: "Hidesign",
    modelName: "Classic Bifold",
    color: "Tan Brown",
    description: "Distressed genuine leather wallet containing banking cards and university ID. Safely deposited with Shivajinagar transit police post.",
    state: "Maharashtra",
    city: "Pune",
    approxLocation: "Shivajinagar Bus & Railway Interchange",
    latitude: 18.5289,
    longitude: 73.8744,
    eventDate: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    status: "POTENTIAL_MATCH",
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80",
  },
  {
    id: "rep-ccu-07",
    type: "LOST",
    title: "Indian Passport & International Flight Documents",
    category: "documents-ids",
    categoryLabel: "Government IDs & Documents",
    brand: "Government of India",
    modelName: "Passport Holder",
    color: "Navy Blue Cover",
    description: "Deep blue passport booklet inside transparent protective plastic sleeve along with flight boarding passes and visa documents.",
    state: "West Bengal",
    city: "Kolkata",
    approxLocation: "Netaji Subhash Chandra Bose International Airport Security Check",
    latitude: 22.6547,
    longitude: 88.4467,
    eventDate: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://plus.unsplash.com/premium_photo-1684407617236-9baf926474ad?w=400&q=80",
  },
  {
    id: "rep-amd-08",
    type: "FOUND",
    title: "Samsung Galaxy Tab S9 (Wi-Fi 128GB)",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    brand: "Samsung",
    modelName: "Galaxy Tab S9",
    color: "Graphite",
    description: "Grey tablet with black S-Pen magnetically attached to rear. Blue Book Cover magnetic folio. In custody at Kalupur Station Security.",
    state: "Gujarat",
    city: "Ahmedabad",
    approxLocation: "Ahmedabad Junction Station Executive Lounge",
    latitude: 23.0225,
    longitude: 72.6006,
    eventDate: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",
  },
  {
    id: "rep-chd-09",
    type: "LOST",
    title: "Ray-Ban Aviator Polarized Sunglasses",
    category: "eyewear-opticals",
    categoryLabel: "Glasses & Sunglasses",
    brand: "Ray-Ban",
    modelName: "RB3025 Aviator",
    color: "Gold Frame / G-15 Green Lens",
    description: "Classic gold-tone metal aviators in brown leatherette Ray-Ban case with microfiber cloth. Lost near parking bay B.",
    state: "Chandigarh",
    city: "Chandigarh",
    approxLocation: "Shaheed Bhagat Singh International Airport Parking",
    latitude: 30.6735,
    longitude: 76.7885,
    eventDate: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
  },
  {
    id: "rep-ker-10",
    type: "FOUND",
    title: "Apple AirPods Pro (2nd Gen, USB-C)",
    category: "electronics",
    categoryLabel: "Electronics & Gadgets",
    brand: "Apple",
    modelName: "AirPods Pro (2nd Gen)",
    color: "White with Matte Black Case Cover",
    description: "MagSafe charging case in matte black silicone slip cover with tiny carabiner. Handed in at Cochin Airport Domestic Security.",
    state: "Kerala",
    city: "Kochi",
    approxLocation: "Cochin International Airport Terminal 1 Gate 3",
    latitude: 10.1518,
    longitude: 76.3930,
    eventDate: new Date(Date.now() - 16 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 16 * 3600 * 1000).toISOString(),
    status: "ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80",
  },
];

export interface SearchOptions {
  q?: string;
  type?: "ALL" | "LOST" | "FOUND";
  category?: string;
  state?: string;
  city?: string;
  corridorId?: string;
  nearLat?: number;
  nearLon?: number;
  radiusKm?: number;
  sortBy?: "relevance" | "newest" | "nearest";
  limit?: number;
}
