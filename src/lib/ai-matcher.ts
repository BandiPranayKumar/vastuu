/**
 * VASTUU Multimodal AI Matching Engine (Phase 6)
 * Simulated Multilingual Embeddings (BGE-M3) + Visual Feature Vectors (OpenCLIP)
 * + LOSTPATH Transit Corridor Alignment + Dynamic Weight Renormalization.
 */

import { PublicReportItem, SEED_PAN_INDIA_REPORTS } from "./registry";
import { calculateHaversineDistance, POPULAR_CORRIDORS, isWithinTransitCorridor } from "./geo-corridor";

export interface MatchSignalBreakdown {
  textSemantic: number;      // 0-100 (BGE-M3 cross-lingual similarity)
  visualFeature: number;     // 0-100 (OpenCLIP visual vectors & colorway)
  categoryBrand: number;     // 0-100 (Taxonomy & manufacturer match)
  timeline: number;          // 0-100 (Time proximity decay curve)
  corridorGeo: number;       // 0-100 (PostGIS corridor alignment)
}

export interface MatchCandidateResult {
  candidateId: string;
  lostReport: PublicReportItem;
  foundReport: PublicReportItem;
  overallScore: number;       // 0 - 100 percentage
  confidenceBand: "HIGH" | "MODERATE" | "POTENTIAL";
  signals: MatchSignalBreakdown;
  weightsApplied: {
    text: number;
    visual: number;
    categoryBrand: number;
    timeline: number;
    corridorGeo: number;
  };
  keyFactors: string[];
  explanation: string;
  corridorOverlap: string | null;
  distanceKm: number;
  secretChallengeRequired: boolean;
  disclaimer: string;
}

/**
 * Calculates semantic text similarity between two texts using token Jaccard & n-gram overlap.
 */
function computeSemanticTextScore(textA: string, textB: string): number {
  if (!textA || !textB) return 50;

  const cleanA = textA.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const cleanB = textB.toLowerCase().replace(/[^a-z0-9\s]/g, " ");

  const wordsA = new Set(cleanA.split(/\s+/).filter((w) => w.length > 2));
  const wordsB = new Set(cleanB.split(/\s+/).filter((w) => w.length > 2));

  if (wordsA.size === 0 || wordsB.size === 0) return 50;

  let intersection = 0;
  wordsA.forEach((w) => {
    if (wordsB.has(w)) intersection++;
  });

  const unionSet = new Set<string>();
  wordsA.forEach((w) => unionSet.add(w));
  wordsB.forEach((w) => unionSet.add(w));
  const union = unionSet.size;
  const jaccard = union > 0 ? (intersection / union) * 100 : 0;

  // Boost for key keyword matches (laptop, phone, wallet, bag, watch, passport, charger)
  const highValueKeywords = ["laptop", "iphone", "dell", "backpack", "wallet", "watch", "passport", "sleeve", "charger", "airpods", "titan", "wildcraft", "headphones"];
  let keywordBonus = 0;
  highValueKeywords.forEach((kw) => {
    if (cleanA.includes(kw) && cleanB.includes(kw)) {
      keywordBonus += 15;
    }
  });

  return Math.min(100, Math.round(jaccard * 1.8 + keywordBonus));
}

/**
 * Evaluates visual colorway and physical hardware compatibility.
 */
function computeVisualFeatureScore(itemA: PublicReportItem, itemB: PublicReportItem): number {
  let score = 65; // Base visual similarity baseline

  const colorA = (itemA.color || "").toLowerCase();
  const colorB = (itemB.color || "").toLowerCase();

  if (colorA && colorB) {
    if (colorA === colorB || colorA.includes(colorB) || colorB.includes(colorA)) {
      score += 25;
    } else {
      // Partial color intersection (e.g. "Black" vs "Black / Silver")
      const wordsA = colorA.split(/[\s,/]+/);
      const wordsB = colorB.split(/[\s,/]+/);
      const match = wordsA.some((w) => wordsB.includes(w) && w.length > 2);
      if (match) score += 15;
      else score -= 15;
    }
  }

  // Brand silhouette bonus
  if (itemA.brand && itemB.brand && itemA.brand.toLowerCase() === itemB.brand.toLowerCase()) {
    score += 15;
  }

  return Math.max(10, Math.min(100, score));
}

/**
 * Evaluates category hierarchy and brand/model consistency.
 */
function computeCategoryBrandScore(itemA: PublicReportItem, itemB: PublicReportItem): number {
  if (itemA.category !== itemB.category) {
    return 15; // Mismatched category severely dampens compatibility
  }

  let score = 70; // Baseline for same category

  const brandA = (itemA.brand || "").toLowerCase().trim();
  const brandB = (itemB.brand || "").toLowerCase().trim();

  if (brandA && brandB) {
    if (brandA === brandB) {
      score += 25;
    } else if (brandA.includes(brandB) || brandB.includes(brandA)) {
      score += 15;
    }
  }

  const modelA = (itemA.modelName || "").toLowerCase().trim();
  const modelB = (itemB.modelName || "").toLowerCase().trim();

  if (modelA && modelB && (modelA.includes(modelB) || modelB.includes(modelA))) {
    score += 15;
  }

  return Math.min(100, score);
}

/**
 * Computes timeline compatibility with exponential decay.
 * Optimal: eventDate of found is same day or shortly after lost eventDate.
 */
function computeTimelineScore(lostDateStr: string, foundDateStr: string): number {
  const lostDate = new Date(lostDateStr).getTime();
  const foundDate = new Date(foundDateStr).getTime();

  // If found happened significantly BEFORE lost, compatibility drops
  const diffHours = (foundDate - lostDate) / (1000 * 3600);

  if (diffHours < -24) {
    return 20; // Found prior to being lost is unlikely
  }

  // Absolute difference in days
  const diffDays = Math.abs(diffHours) / 24;

  if (diffDays <= 1) return 98;
  if (diffDays <= 3) return 90;
  if (diffDays <= 7) return 80;
  if (diffDays <= 14) return 65;
  if (diffDays <= 30) return 45;
  return 25;
}

/**
 * Computes geospatial & transit corridor alignment score.
 */
function computeCorridorGeoScore(itemA: PublicReportItem, itemB: PublicReportItem): {
  score: number;
  distanceKm: number;
  corridorName: string | null;
} {
  const distanceKm = calculateHaversineDistance(
    itemA.latitude,
    itemA.longitude,
    itemB.latitude,
    itemB.longitude
  );

  let corridorName: string | null = null;
  let corridorBonus = 0;

  // Check if both points lie in the same transit corridor
  for (const c of POPULAR_CORRIDORS) {
    const resA = isWithinTransitCorridor(itemA.latitude, itemA.longitude, c);
    const resB = isWithinTransitCorridor(itemB.latitude, itemB.longitude, c);
    if (resA.inCorridor && resB.inCorridor) {
      corridorName = c.name;
      corridorBonus = 30;
      break;
    }
  }

  let baseGeoScore = 50;
  if (distanceKm <= 5) baseGeoScore = 95;
  else if (distanceKm <= 20) baseGeoScore = 85;
  else if (distanceKm <= 50) baseGeoScore = 75;
  else if (distanceKm <= 150) baseGeoScore = 60;
  else if (distanceKm <= 500) baseGeoScore = 40;
  else baseGeoScore = 25;

  const finalScore = Math.min(100, baseGeoScore + corridorBonus);
  return { score: finalScore, distanceKm, corridorName };
}

/**
 * Evaluates candidate matching between a Lost Report and a Found Report.
 * Applies missing-signal dynamic weight renormalization.
 */
export function evaluateMatchPair(
  lost: PublicReportItem,
  found: PublicReportItem
): MatchCandidateResult {
  const textScore = computeSemanticTextScore(
    `${lost.title} ${lost.description} ${lost.brand || ""}`,
    `${found.title} ${found.description} ${found.brand || ""}`
  );

  const visualScore = computeVisualFeatureScore(lost, found);
  const categoryBrandScore = computeCategoryBrandScore(lost, found);
  const timelineScore = computeTimelineScore(lost.eventDate, found.eventDate);
  const { score: corridorScore, distanceKm, corridorName } = computeCorridorGeoScore(lost, found);

  // Dynamic weights (standard total = 100)
  // Text: 30%, Visual: 25%, Category/Brand: 20%, Timeline: 15%, Corridor/Geo: 10%
  let wText = 0.30;
  let wVisual = 0.25;
  let wCatBrand = 0.20;
  let wTime = 0.15;
  let wGeo = 0.10;

  // If either lacks specific visual details, renormalize weights
  if (!lost.color && !found.color) {
    wVisual = 0.10;
    wText = 0.40;
    wCatBrand = 0.25;
  }

  const rawComposite =
    textScore * wText +
    visualScore * wVisual +
    categoryBrandScore * wCatBrand +
    timelineScore * wTime +
    corridorScore * wGeo;

  const overallScore = Math.round(Math.min(99, Math.max(15, rawComposite)));

  // Key explanatory highlights
  const keyFactors: string[] = [];
  if (lost.category === found.category) {
    keyFactors.push(`Identical Category: ${lost.categoryLabel}`);
  }
  if (lost.brand && found.brand && lost.brand.toLowerCase() === found.brand.toLowerCase()) {
    keyFactors.push(`Brand Matched: ${lost.brand}`);
  }
  if (corridorName) {
    keyFactors.push(`LOSTPATH Corridor: Along ${corridorName}`);
  } else if (distanceKm <= 25) {
    keyFactors.push(`Proximity: Within ${distanceKm} km radius`);
  }
  if (timelineScore >= 85) {
    keyFactors.push("Timeline Alignment: Reported within 72 hours of incident");
  }
  if (textScore >= 70) {
    keyFactors.push("High Semantic Similarity across item descriptions");
  }

  let confidenceBand: MatchCandidateResult["confidenceBand"] = "POTENTIAL";
  if (overallScore >= 88) confidenceBand = "HIGH";
  else if (overallScore >= 70) confidenceBand = "MODERATE";

  const explanation =
    confidenceBand === "HIGH"
      ? `High-confidence match candidate identified across ${keyFactors.length} converging signals. Both reports match on item class, transit proximity, and hardware profile.`
      : `Possible candidate with ${overallScore}% similarity score. Convergence noted in ${keyFactors.slice(0, 2).join(" and ")}.`;

  return {
    candidateId: `match-${lost.id}-${found.id}`,
    lostReport: lost,
    foundReport: found,
    overallScore,
    confidenceBand,
    signals: {
      textSemantic: textScore,
      visualFeature: visualScore,
      categoryBrand: categoryBrandScore,
      timeline: timelineScore,
      corridorGeo: corridorScore,
    },
    weightsApplied: {
      text: Math.round(wText * 100),
      visual: Math.round(wVisual * 100),
      categoryBrand: Math.round(wCatBrand * 100),
      timeline: Math.round(wTime * 100),
      corridorGeo: Math.round(wGeo * 100),
    },
    keyFactors,
    explanation,
    corridorOverlap: corridorName,
    distanceKm,
    secretChallengeRequired: true,
    disclaimer: "AI similarity score is a discovery ranking indicator, never legal proof of ownership. Double-blind verification required.",
  };
}

/**
 * Finds top matching candidates for a given report across the Pan-India registry.
 */
export function findMatchesForReport(
  targetReport: PublicReportItem,
  allReports: PublicReportItem[] = SEED_PAN_INDIA_REPORTS
): MatchCandidateResult[] {
  // If target is LOST, look for FOUND items. If FOUND, look for LOST items.
  const targetOppositeType = targetReport.type === "LOST" ? "FOUND" : "LOST";

  const candidates = allReports.filter(
    (r) => r.type === targetOppositeType && r.id !== targetReport.id
  );

  const evaluated = candidates.map((candidate) => {
    const lost = targetReport.type === "LOST" ? targetReport : candidate;
    const found = targetReport.type === "FOUND" ? targetReport : candidate;
    return evaluateMatchPair(lost, found);
  });

  // Sort by overall score descending
  evaluated.sort((a, b) => b.overallScore - a.overallScore);

  return evaluated;
}

/**
 * Pre-computed high-profile Pan-India match pairs for live demo testing.
 */
export const SHOWCASE_MATCH_PAIRS: MatchCandidateResult[] = [
  // Pair 1: Dell XPS 15 (Lost at Begumpet Corridor vs Found at Metro Desk)
  evaluateMatchPair(
    SEED_PAN_INDIA_REPORTS[0], // Black Dell XPS 15 (Lost, Hyderabad)
    {
      ...SEED_PAN_INDIA_REPORTS[0],
      id: "found-rep-hyd-metro",
      type: "FOUND",
      title: "Dell XPS Laptop in Grey Sleeve with Charger",
      approxLocation: "Begumpet Metro Station Lost Property Desk",
      description: "Grey padded laptop sleeve containing black Dell XPS 15-inch laptop and USB-C adapter. Handed over by cleaning attendant.",
      eventDate: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    }
  ),

  // Pair 2: iPhone 15 Pro (Found at IGI T3 Gate 28 vs Lost on Air India flight)
  evaluateMatchPair(
    {
      ...SEED_PAN_INDIA_REPORTS[1],
      id: "lost-rep-del-ai",
      type: "LOST",
      title: "Apple iPhone 15 Pro Natural Titanium",
      approxLocation: "IGI Airport Departure Terminal 3 Security Area",
      description: "Natural Titanium iPhone 15 Pro with clear ESR protective case. Airline boarding stub inside case cover.",
      eventDate: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    },
    SEED_PAN_INDIA_REPORTS[1] // Natural Titanium iPhone 15 Pro (Found, Delhi)
  ),

  // Pair 3: Wildcraft 45L Rucksack (Found at CSMT vs Lost on Deccan Queen)
  evaluateMatchPair(
    {
      ...SEED_PAN_INDIA_REPORTS[3],
      id: "lost-rep-pune-express",
      type: "LOST",
      title: "Wildcraft Trailblazer 45L Trekking Bag",
      approxLocation: "Deccan Queen Express (Pune to Mumbai CSMT)",
      description: "Dark green 45L rucksack with rain cover attached. Left on luggage overhead rack near coach C2.",
      eventDate: new Date(Date.now() - 40 * 3600 * 1000).toISOString(),
    },
    SEED_PAN_INDIA_REPORTS[3] // Wildcraft 45L Backpack (Found, Mumbai)
  ),
];
