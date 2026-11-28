/**
 * VASTUU PostGIS & Geospatial Transit Corridor Matching Engine (LOSTPATH)
 * Real spherical geometry (Haversine & Cross-Track Distance) for Pan-India transit recovery.
 */

export interface GeoCoordinate {
  latitude: number;
  longitude: number;
  name?: string;
  city?: string;
  state?: string;
  type?: "AIRPORT" | "RAILWAY" | "METRO" | "HIGHWAY" | "CITY";
}

// Major Pan-India Transit Hubs with verified coordinates
export const PAN_INDIA_TRANSIT_HUBS: Record<string, GeoCoordinate> = {
  // Airports
  "DEL-IGI": { latitude: 28.5562, longitude: 77.1000, name: "Indira Gandhi International Airport (T3/T2/T1)", city: "Delhi", state: "Delhi (NCT)", type: "AIRPORT" },
  "BOM-CSMIA": { latitude: 19.0896, longitude: 72.8656, name: "Chhatrapati Shivaji Maharaj International Airport (T2/T1)", city: "Mumbai", state: "Maharashtra", type: "AIRPORT" },
  "BLR-KIA": { latitude: 13.1986, longitude: 77.7066, name: "Kempegowda International Airport (T1/T2)", city: "Bengaluru", state: "Karnataka", type: "AIRPORT" },
  "HYD-RGIA": { latitude: 17.2403, longitude: 78.4294, name: "Rajiv Gandhi International Airport", city: "Hyderabad", state: "Telangana", type: "AIRPORT" },
  "MAA-AIA": { latitude: 12.9941, longitude: 80.1709, name: "Chennai International Airport", city: "Chennai", state: "Tamil Nadu", type: "AIRPORT" },
  "CCU-NSCBI": { latitude: 22.6547, longitude: 88.4467, name: "Netaji Subhash Chandra Bose International Airport", city: "Kolkata", state: "West Bengal", type: "AIRPORT" },
  "AMD-SVPIA": { latitude: 23.0772, longitude: 72.6347, name: "Sardar Vallabhbhai Patel International Airport", city: "Ahmedabad", state: "Gujarat", type: "AIRPORT" },
  "PNQ-AIA": { latitude: 18.5822, longitude: 73.9197, name: "Pune International Airport", city: "Pune", state: "Maharashtra", type: "AIRPORT" },

  // Railway Terminals
  "NDLS": { latitude: 28.6429, longitude: 77.2195, name: "New Delhi Railway Station", city: "Delhi", state: "Delhi (NCT)", type: "RAILWAY" },
  "CSMT": { latitude: 18.9401, longitude: 72.8354, name: "Chhatrapati Shivaji Maharaj Terminus", city: "Mumbai", state: "Maharashtra", type: "RAILWAY" },
  "SBC-KSR": { latitude: 12.9781, longitude: 77.5695, name: "KSR Bengaluru Central City Station", city: "Bengaluru", state: "Karnataka", type: "RAILWAY" },
  "SC-SECUNDERABAD": { latitude: 17.4339, longitude: 78.5036, name: "Secunderabad Junction Railway Station", city: "Hyderabad", state: "Telangana", type: "RAILWAY" },
  "MAS-CENTRAL": { latitude: 13.0827, longitude: 80.2754, name: "Puratchi Thalaivar Dr. M.G.R. Central (MAS)", city: "Chennai", state: "Tamil Nadu", type: "RAILWAY" },
  "HWH-HOWRAH": { latitude: 22.5839, longitude: 88.3426, name: "Howrah Railway Junction", city: "Kolkata", state: "West Bengal", type: "RAILWAY" },
  "PUNE-JN": { latitude: 18.5289, longitude: 73.8744, name: "Pune Junction Railway Station", city: "Pune", state: "Maharashtra", type: "RAILWAY" },
  "ADI-AHMEDABAD": { latitude: 23.0225, longitude: 72.6006, name: "Ahmedabad Junction (Kalupur)", city: "Ahmedabad", state: "Gujarat", type: "RAILWAY" },

  // Metro Hubs
  "HYD-METRO-BEGUMPET": { latitude: 17.4435, longitude: 78.4682, name: "Begumpet Metro Interchange", city: "Hyderabad", state: "Telangana", type: "METRO" },
  "DEL-METRO-RAJIV": { latitude: 28.6328, longitude: 77.2195, name: "Rajiv Chowk Metro Station", city: "Delhi", state: "Delhi (NCT)", type: "METRO" },
  "BLR-METRO-MAJESTIC": { latitude: 12.9767, longitude: 77.5726, name: "Nadaprabhu Kempegowda Majestic Metro", city: "Bengaluru", state: "Karnataka", type: "METRO" },
  "MUM-METRO-GHATKOPAR": { latitude: 19.0864, longitude: 72.9081, name: "Ghatkopar Metro Station", city: "Mumbai", state: "Maharashtra", type: "METRO" },
};

// Major Pan-India Transit Corridors
export interface TransitCorridor {
  id: string;
  name: string;
  mode: "AIR" | "RAIL" | "HIGHWAY" | "METRO";
  origin: GeoCoordinate;
  destination: GeoCoordinate;
  bufferKm: number;
}

export const POPULAR_CORRIDORS: TransitCorridor[] = [
  {
    id: "corridor-del-bom",
    name: "Delhi — Mumbai Golden Trunk (Air & Western Railway)",
    mode: "RAIL",
    origin: PAN_INDIA_TRANSIT_HUBS["NDLS"],
    destination: PAN_INDIA_TRANSIT_HUBS["CSMT"],
    bufferKm: 35,
  },
  {
    id: "corridor-hyd-blr",
    name: "Hyderabad — Bengaluru Deccan Corridor (NH 44 & Rail)",
    mode: "HIGHWAY",
    origin: PAN_INDIA_TRANSIT_HUBS["HYD-RGIA"],
    destination: PAN_INDIA_TRANSIT_HUBS["BLR-KIA"],
    bufferKm: 25,
  },
  {
    id: "corridor-bom-pune",
    name: "Mumbai — Pune Expressway & Deccan Queen Corridor",
    mode: "HIGHWAY",
    origin: PAN_INDIA_TRANSIT_HUBS["CSMT"],
    destination: PAN_INDIA_TRANSIT_HUBS["PUNE-JN"],
    bufferKm: 15,
  },
  {
    id: "corridor-blr-maa",
    name: "Bengaluru — Chennai Vande Bharat Express Corridor",
    mode: "RAIL",
    origin: PAN_INDIA_TRANSIT_HUBS["SBC-KSR"],
    destination: PAN_INDIA_TRANSIT_HUBS["MAS-CENTRAL"],
    bufferKm: 20,
  },
  {
    id: "corridor-del-ccu",
    name: "Delhi — Kolkata Grand Trunk Corridor",
    mode: "RAIL",
    origin: PAN_INDIA_TRANSIT_HUBS["NDLS"],
    destination: PAN_INDIA_TRANSIT_HUBS["HWH-HOWRAH"],
    bufferKm: 30,
  },
];

/**
 * Calculates the Great-Circle distance between two points on Earth using the Haversine formula.
 * @returns Distance in Kilometers
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's mean radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Calculates cross-track distance (perpendicular distance in km) from a point P
 * to a great-circle path from point A to point B.
 */
export function calculateCrossTrackDistance(
  pLat: number,
  pLon: number,
  aLat: number,
  aLon: number,
  bLat: number,
  bLon: number
): number {
  const R = 6371; // Earth's radius in km
  const d13 = calculateHaversineDistance(aLat, aLon, pLat, pLon) / R;
  const brg13 = calculateBearing(aLat, aLon, pLat, pLon);
  const brg12 = calculateBearing(aLat, aLon, bLat, bLon);

  const dXt = Math.asin(Math.sin(d13) * Math.sin(toRad(brg13 - brg12))) * R;
  return Math.abs(Math.round(dXt * 10) / 10);
}

/**
 * Calculates initial bearing between two geographic points in degrees.
 */
export function calculateBearing(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
  const brg = Math.atan2(y, x);
  return (toDeg(brg) + 360) % 360;
}

/**
 * Checks if a point lies within a transit corridor buffer.
 */
export function isWithinTransitCorridor(
  itemLat: number,
  itemLon: number,
  corridor: TransitCorridor
): { inCorridor: boolean; distanceKm: number } {
  const dist = calculateCrossTrackDistance(
    itemLat,
    itemLon,
    corridor.origin.latitude,
    corridor.origin.longitude,
    corridor.destination.latitude,
    corridor.destination.longitude
  );

  return {
    inCorridor: dist <= corridor.bufferKm,
    distanceKm: dist,
  };
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function toDeg(radians: number): number {
  return (radians * 180) / Math.PI;
}
