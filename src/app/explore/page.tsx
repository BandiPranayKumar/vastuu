"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { FadeIn, StaggerGrid, StaggerItem, EASE_PREMIUM } from "@/components/common/motion-primitives";
import {
  Search,
  Database,
  RotateCcw,
  ArrowRight,
  PackageSearch,
  HandHeart,
  MapPin,
  Clock,
  Smartphone,
  Watch,
  Luggage,
  Sparkles,
  ShieldCheck,
  Compass,
  ArrowUpDown,
  FileText,
  Key,
  Glasses,
  Briefcase,
  Layers,
  ChevronRight,
  Loader2,
  Mic,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";
import { VoiceSearchModal } from "@/components/common/voice-search-modal";
import { expandCrossLingualQuery, SupportedLanguage } from "@/lib/multilingual";
import { POPULAR_CORRIDORS } from "@/lib/geo-corridor";
import { PublicReportItem, SEED_PAN_INDIA_REPORTS } from "@/lib/registry";

function getCategoryIcon(cat: string) {
  switch (cat.toLowerCase()) {
    case "electronics":
      return Smartphone;
    case "jewellery-watches":
      return Watch;
    case "luggage-travel":
      return Luggage;
    case "documents-ids":
      return FileText;
    case "keys-cards":
      return Key;
    case "eyewear-opticals":
      return Glasses;
    case "bags-wallets":
      return Briefcase;
    default:
      return PackageSearch;
  }
}

const POPULAR_SEARCHES = [
  "Dell XPS 15",
  "iPhone 15 Pro",
  "चश्मा / Eyewear",
  "बटुआ / Wallet",
  "Titan watch",
  "Wildcraft rucksack",
  "Passport",
  "AirPods Pro",
];

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | "LOST" | "FOUND">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedCorridor, setSelectedCorridor] = useState<string>("");
  const [sortBy, setSortBy] = useState<"relevance" | "newest" | "nearest">("relevance");

  const [items, setItems] = useState<PublicReportItem[]>(SEED_PAN_INDIA_REPORTS);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(SEED_PAN_INDIA_REPORTS.length);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>("en");

  // Listen to language changes from navbar
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ lang: SupportedLanguage }>;
      if (custom.detail?.lang) setCurrentLang(custom.detail.lang);
    };
    window.addEventListener("vastuu_language_change", handler);
    return () => window.removeEventListener("vastuu_language_change", handler);
  }, []);

  // Sync state from URL params on load
  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    const st = searchParams.get("state");
    const cor = searchParams.get("corridorId");
    const t = searchParams.get("type");
    const sort = searchParams.get("sortBy");

    if (q !== null) setSearchTerm(q);
    if (cat) setSelectedCategory(cat);
    if (st !== null) setSelectedRegion(st);
    if (cor) setSelectedCorridor(cor);
    if (t === "LOST" || t === "FOUND" || t === "ALL") setSelectedType(t);
    if (sort === "relevance" || sort === "newest" || sort === "nearest") setSortBy(sort);
  }, [searchParams]);

  // Live Query from Search API with Debounce
  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm.trim()) params.set("q", searchTerm.trim());
      if (selectedType !== "ALL") params.set("type", selectedType);
      if (selectedCategory !== "ALL") params.set("category", selectedCategory);
      if (selectedRegion) params.set("state", selectedRegion);
      if (selectedCorridor) params.set("corridorId", selectedCorridor);
      params.set("sortBy", sortBy);

      const res = await fetch(`/api/reports?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.reports) {
          setItems(data.reports);
          setTotalCount(data.totalCount ?? data.reports.length);
          setLoading(false);
          return;
        }
      }
    } catch {
      // Fallback to client-side filtering if API fails
    }

    // Client-side fallback filter
    const filtered = SEED_PAN_INDIA_REPORTS.filter((item) => {
      if (selectedType !== "ALL" && item.type !== selectedType) return false;
      if (selectedCategory !== "ALL" && item.category !== selectedCategory) return false;
      if (selectedRegion && item.state.toLowerCase() !== selectedRegion.toLowerCase()) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const text = `${item.title} ${item.description} ${item.city} ${item.state} ${item.brand || ""}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
    setItems(filtered);
    setTotalCount(filtered.length);
    setLoading(false);
  }, [searchTerm, selectedType, selectedCategory, selectedRegion, selectedCorridor, sortBy]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchReports();
    }, 250);

    return () => clearTimeout(handler);
  }, [fetchReports]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedType("ALL");
    setSelectedCategory("ALL");
    setSelectedRegion("");
    setSelectedCorridor("");
    setSortBy("relevance");
  };

  const hasFilters =
    Boolean(searchTerm.trim()) ||
    selectedType !== "ALL" ||
    selectedCategory !== "ALL" ||
    Boolean(selectedRegion) ||
    Boolean(selectedCorridor) ||
    sortBy !== "relevance";

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* ── HERO SEARCH SECTION ─────────────────────────────────── */}
      <section className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-indigo-50/40 via-white to-slate-50/60">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-gradient-to-b from-indigo-100/60 via-violet-50/40 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <FadeIn className="text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="panIndia" className="text-sm px-4 py-1.5 shadow-xs">
                Pan-India Discovery Feed · Live Transit Network
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-950">
              Discover Across{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                28 States &amp; 8 UTs
              </span>
            </h1>
            <p className="text-slate-600 max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
              Full-text weighted ranking, cross-transit corridor search (LOSTPATH), and real-time database discovery across all airports, railways, and highways.
            </p>
          </FadeIn>

          {/* Search Input Box with Integrated Voice Search */}
          <FadeIn delay={0.08}>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              <Input
                id="explore-search-input"
                name="q"
                type="text"
                aria-label="Search registry by keyword, brand, airport, or city"
                placeholder="Search by keyword, brand (Apple, Dell), airport, train, or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-16 pl-14 pr-24 rounded-2xl border-slate-200 bg-white/95 backdrop-blur-sm shadow-lg text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
              />
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                    aria-label="Clear search"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsVoiceOpen(true)}
                  title="Voice Search (English, Hindi & Indian Languages)"
                  className="p-2.5 rounded-xl text-indigo-600 hover:bg-indigo-50 active:scale-95 transition-all flex items-center justify-center bg-indigo-50/70"
                  aria-label="Voice Search"
                >
                  <Mic className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Voice Search Modal */}
            <VoiceSearchModal
              isOpen={isVoiceOpen}
              onClose={() => setIsVoiceOpen(false)}
              onResult={(query) => setSearchTerm(query)}
              currentLang={currentLang}
            />

            {/* Popular quick searches */}
            {!searchTerm && (
              <div className="flex flex-wrap items-center gap-2 mt-3.5 justify-center">
                <span className="text-xs text-slate-400 font-medium">Quick Suggestions:</span>
                {POPULAR_SEARCHES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSearchTerm(s)}
                    className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/60 transition-all font-medium"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </FadeIn>

          {/* Quick Action CTAs */}
          <FadeIn delay={0.14} className="flex flex-wrap justify-center gap-3">
            <Link href="/reports/lost">
              <Button className="btn-glow bg-slate-950 hover:bg-black text-white rounded-2xl px-6 font-semibold gap-2 shadow-md">
                <PackageSearch className="h-4 w-4" />
                Report Lost Belonging
              </Button>
            </Link>
            <Link href="/reports/found">
              <Button variant="outline" className="rounded-2xl px-6 font-semibold border-slate-300 gap-2 hover:bg-slate-50">
                <HandHeart className="h-4 w-4 text-emerald-600" />
                Register Found Item
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── UNIFIED FILTER CONTROLS ────────────────────────────── */}
      <section className="py-8 bg-slate-50/80 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
              {/* Type Pills */}
              <div className="lg:col-span-3 flex items-center">
                <div className="inline-flex w-full bg-slate-100 p-1 rounded-xl gap-0.5">
                  {(["ALL", "LOST", "FOUND"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedType(t)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                        selectedType === t
                          ? t === "LOST"
                            ? "bg-rose-600 text-white shadow-xs"
                            : t === "FOUND"
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-white text-slate-950 shadow-xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {t === "ALL" ? "All Items" : t === "LOST" ? "Lost" : "Found"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Dropdown */}
              <div className="lg:col-span-3">
                <select
                  id="explore-category-select"
                  name="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer font-medium"
                  aria-label="Category"
                >
                  <option value="ALL">All Categories</option>
                  {ITEM_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* State / UT Dropdown */}
              <div className="lg:col-span-3">
                <select
                  id="explore-region-select"
                  name="state"
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer font-medium"
                  aria-label="State or Union Territory"
                >
                  <option value="">All India (28 States &amp; 8 UTs)</option>
                  <optgroup label="States">
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Union Territories">
                    {UNION_TERRITORIES.map((ut) => (
                      <option key={ut} value={ut}>
                        {ut}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Transit Corridor Selector (LOSTPATH) */}
              <div className="lg:col-span-3">
                <select
                  id="explore-corridor-select"
                  name="corridor"
                  value={selectedCorridor}
                  onChange={(e) => setSelectedCorridor(e.target.value)}
                  className="w-full h-11 rounded-xl border border-indigo-200 bg-indigo-50/50 px-3 text-xs sm:text-sm text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer font-semibold"
                  aria-label="Transit Corridor"
                >
                  <option value="">LOSTPATH: All Transit Corridors</option>
                  {POPULAR_CORRIDORS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Filter Meta Bar & Sort Controls */}
            <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-100 gap-3 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  Showing <strong className="text-slate-900">{totalCount}</strong> active {totalCount === 1 ? "record" : "records"}
                  {selectedRegion ? ` in ${selectedRegion}` : " nationwide"}
                </span>

                {selectedCorridor && (
                  <Badge className="bg-indigo-600 text-white gap-1 text-[11px]">
                    <Compass className="h-3 w-3" />
                    Corridor Active
                  </Badge>
                )}

                {loading && (
                  <span className="inline-flex items-center gap-1.5 text-indigo-600 font-semibold">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Querying registry...
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                  <label htmlFor="explore-sort-select" className="font-medium text-slate-600">
                    Sort by:
                  </label>
                  <select
                    id="explore-sort-select"
                    name="sortBy"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "relevance" | "newest" | "nearest")}
                    className="border-none bg-transparent font-bold text-slate-900 text-xs focus:outline-none cursor-pointer"
                  >
                    <option value="relevance">Highest Match Relevance</option>
                    <option value="newest">Most Recently Reported</option>
                    <option value="nearest">Geographic Proximity</option>
                  </select>
                </div>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-semibold px-2.5 py-1 rounded-lg border border-indigo-100 bg-indigo-50/50"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEARCH RESULTS GRID ─────────────────────────────────── */}
      <section className="py-12 bg-slate-50/50 min-h-[500px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {loading && items.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden p-4 space-y-4"
                >
                  <Skeleton className="h-44 w-full rounded-xl bg-slate-100" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-24 bg-slate-100" />
                    <Skeleton className="h-4 w-full bg-slate-100" />
                    <Skeleton className="h-3 w-4/5 bg-slate-100" />
                  </div>
                  <Skeleton className="h-9 w-full rounded-xl bg-slate-100" />
                </div>
              ))}
            </div>
          ) : items.length > 0 ? (
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((item) => {
                const IconComp = getCategoryIcon(item.category);
                return (
                  <StaggerItem key={item.id}>
                    <motion.div
                      whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(79,70,229,0.12)" }}
                      transition={{ ease: EASE_PREMIUM, duration: 0.2 }}
                      className="group flex flex-col justify-between h-full rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-all hover:border-indigo-300 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]"
                    >
                      {/* Top Visual Banner */}
                      <div className="relative h-48 overflow-hidden bg-slate-100">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            unoptimized={item.imageUrl.startsWith("/api/") || item.imageUrl.startsWith("data:")}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        ) : (
                          <div
                            className={`h-full w-full flex items-center justify-center p-4 ${
                              item.type === "LOST"
                                ? "bg-gradient-to-br from-rose-50 via-orange-50/40 to-slate-50"
                                : "bg-gradient-to-br from-emerald-50 via-teal-50/40 to-slate-50"
                            }`}
                          >
                            <div className="h-16 w-16 rounded-2xl bg-white shadow-sm border border-slate-200/70 flex items-center justify-center group-hover:scale-105 transition-transform">
                              <IconComp
                                className={`h-8 w-8 ${
                                  item.type === "LOST" ? "text-rose-600" : "text-emerald-600"
                                }`}
                              />
                            </div>
                          </div>
                        )}
                        {/* Gradient overlay for readability of badges over photo */}
                        {item.imageUrl && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />
                        )}

                        {/* Status pill */}
                        <div
                          className={`absolute top-3.5 left-3.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                            item.type === "LOST"
                              ? "bg-rose-600 text-white shadow-xs"
                              : "bg-emerald-600 text-white shadow-xs"
                          }`}
                        >
                          {item.type}
                        </div>

                        {/* Relevance or Corridor Badge */}
                        {item.corridorMatch ? (
                          <div className="absolute top-3.5 right-3.5 flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                            <Compass className="h-3 w-3" />
                            <span>LOSTPATH Match</span>
                          </div>
                        ) : item.relevanceScore !== undefined && item.relevanceScore > 80 ? (
                          <div className="absolute top-3.5 right-3.5 flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
                            <Sparkles className="h-2.5 w-2.5 text-indigo-300" />
                            <span>{item.relevanceScore}% Relevance</span>
                          </div>
                        ) : null}
                      </div>

                      {/* Content Body */}
                      <div className="p-5 flex flex-col flex-1 space-y-3">
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                            <span>{item.categoryLabel}</span>
                            {item.brand && <span className="font-bold text-slate-600">{item.brand}</span>}
                          </div>

                          <h3 className="text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors mt-1 line-clamp-1">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Location & Time Info */}
                        <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px]">
                          <div className="flex items-start gap-1.5 font-medium text-slate-800">
                            <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
                            <span className="truncate">
                              {item.city}, {item.state}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-400 pl-5">
                            <span className="truncate">{item.approxLocation}</span>
                          </div>
                        </div>

                        {/* Bottom Action */}
                        <div className="pt-2 mt-auto">
                          <Link href={`/explore/${item.id}`} className="block">
                            <button
                              type="button"
                              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 hover:bg-indigo-600 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-indigo-600"
                            >
                              <span>Inspect Details</span>
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          ) : (
            /* Honest Pan-India Empty State */
            <FadeIn>
              <div className="rounded-3xl border border-slate-200 bg-white p-12 sm:p-16 text-center space-y-5 shadow-xs">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
                  <Database className="h-8 w-8 text-indigo-600" />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <Badge variant="outline">Pan-India Query Results</Badge>
                  <h2 className="text-2xl font-bold text-slate-950 pt-1">
                    No Matching Items in Registry
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    No active reports matched your current filters. Clear filters to browse nationwide reports or submit a new report to trigger AI matching.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-6 py-2.5 text-xs font-semibold text-slate-800 shadow-xs transition-all"
                  >
                    Reset All Filters
                  </button>
                  <Link href="/reports/lost">
                    <Button className="rounded-full px-6 bg-slate-950 hover:bg-black text-white font-semibold gap-1.5">
                      <PackageSearch className="h-4 w-4" />
                      Report Lost Item
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Zero-PII Security Note */}
          <FadeIn delay={0.2}>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Zero-PII Public Policy:</strong> Exact serial numbers, personal phone numbers, and home addresses are cryptographically hashed and never visible in public searches.
                </span>
              </div>
              <Link href="/safety" className="text-indigo-600 hover:text-indigo-800 font-semibold whitespace-nowrap">
                Review Verification Policies →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto animate-pulse">
              <Search className="h-5 w-5 text-indigo-400" />
            </div>
            <div className="text-sm text-slate-500">Loading Pan-India Discovery Registry...</div>
          </div>
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
