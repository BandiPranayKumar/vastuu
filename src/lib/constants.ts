/**
 * VASTUU Platform Constants & Pan-India Geospatial Metadata
 * Supporting all 28 States and 8 Union Territories
 */

export const APP_NAME = "VASTUU";
export const APP_TAGLINE = "One India. One Network. Every Lost Item Deserves a Way Back.";
export const APP_HERO_HEADLINE = "Lost something? Let's help you find it.";

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export const UNION_TERRITORIES = [
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (NCT)",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
] as const;

export const ALL_INDIAN_REGIONS = [...INDIAN_STATES, ...UNION_TERRITORIES];

export const ITEM_CATEGORIES = [
  { id: "electronics", label: "Electronics & Gadgets", icon: "Smartphone" },
  { id: "bags-wallets", label: "Bags, Wallets & Backpacks", icon: "Briefcase" },
  { id: "documents-ids", label: "Government IDs & Documents", icon: "FileText" },
  { id: "keys-cards", label: "Keys & Access Cards", icon: "Key" },
  { id: "jewellery-watches", label: "Watches & Jewellery", icon: "Watch" },
  { id: "clothing-accessories", label: "Clothing & Footwear", icon: "Shirt" },
  { id: "eyewear-opticals", label: "Glasses & Sunglasses", icon: "Glasses" },
  { id: "luggage-travel", label: "Luggage & Travel Bags", icon: "Luggage" },
  { id: "pets-animals", label: "Lost Pets", icon: "Heart" },
  { id: "other", label: "Other Belongings", icon: "HelpCircle" },
] as const;

export const CORE_MODULES = [
  {
    name: "VASTUU Core",
    tagline: "Pan-India Lost & Found Platform",
    description: "Nationwide searchable registry connecting lost and found reports across all 28 states & 8 UTs.",
  },
  {
    name: "AI Discovery",
    tagline: "Multimodal Matching Engine",
    description: "Multilingual semantic text search and visual computer vision candidate ranking.",
  },
  {
    name: "LOSTPATH",
    tagline: "Journey & Corridor Tracking",
    description: "Search along transit corridors: trains, flights, bus routes, and national highways.",
  },
  {
    name: "FINDNET",
    tagline: "Verified Institution Network",
    description: "Integrations for airports, metro stations, railways, colleges, and hotels.",
  },
  {
    name: "VASTUU Trust",
    tagline: "Verified Ownership Claims",
    description: "Private evidence exchange, double-blind verification, and safe handover tracking.",
  },
  {
    name: "Command Centre",
    tagline: "Safety & Governance",
    description: "Audit logging, proactive moderation, and platform health monitoring.",
  },
] as const;
