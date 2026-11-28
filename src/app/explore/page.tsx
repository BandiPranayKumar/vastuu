"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  Filter,
  TrendingUp,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

const EXPLORE_ITEMS = [
  {
    id: "item-1",
    type: "LOST",
    title: "Black Dell XPS 15 Laptop",
    category: "electronics",
    categoryLabel: "Electronics",
    city: "Hyderabad",
    state: "Telangana",
    zone: "Begumpet Airport Metro Corridor",
    date: "2 hrs ago",
    icon: Smartphone,
    desc: "Black carbon-fiber body in a grey neoprene sleeve with charger. Left on departure lounge counter.",
    matchScore: null,
  },
  {
    id: "item-2",
    type: "FOUND",
    title: "Space Grey iPhone 15 Pro",
    category: "electronics",
    categoryLabel: "Electronics",
    city: "Delhi",
    state: "Delhi",
    zone: "IGI Airport Terminal 3 (Gate 28)",
    date: "4 hrs ago",
    icon: Smartphone,
    desc: "Found on charging station. Transparent Spigen case with airline boarding pass stub inside.",
    matchScore: 94,
  },
  {
    id: "item-3",
    type: "LOST",
    title: "Titan Octane Chronograph",
    category: "accessories",
    categoryLabel: "Accessories",
    city: "Bengaluru",
    state: "Karnataka",
    zone: "KSR Bengaluru Railway Station Platform 1",
    date: "Yesterday",
    icon: Watch,
    desc: "Silver link metal bracelet, navy blue dial, slight scratch on outer tachymeter bezel.",
    matchScore: null,
  },
  {
    id: "item-4",
    type: "FOUND",
    title: "Wildcraft 45L Trekking Backpack",
    category: "luggage",
    categoryLabel: "Bags & Luggage",
    city: "Mumbai",
    state: "Maharashtra",
    zone: "CSMT Central Station Main Concourse",
    date: "Yesterday",
    icon: Luggage,
    desc: "Forest green and charcoal backpack with rain cover attached. Handed to station custody desk.",
    matchScore: null,
  },
  {
    id: "item-5",
    type: "LOST",
    title: "Sony WH-1000XM5 Headphones",
    category: "electronics",
    categoryLabel: "Electronics",
    city: "Chennai",
    state: "Tamil Nadu",
    zone: "Chennai Central Railway Station",
    date: "2 days ago",
    icon: Smartphone,
    desc: "Black over-ear headphones in original hard case. Silver engraving 'RV' on right earcup.",
    matchScore: null,
  },
  {
    id: "item-6",
    type: "FOUND",
    title: "Brown Leather Bifold Wallet",
    category: "accessories",
    categoryLabel: "Accessories",
    city: "Pune",
    state: "Maharashtra",
    zone: "Shivajinagar Bus Terminal",
    date: "3 days ago",
    icon: Watch,
    desc: "Genuine leather wallet with multiple cards intact. Handed to Shivajinagar police station.",
    matchScore: 87,
  },
  {
    id: "item-7",
    type: "LOST",
    title: "Passport & Travel Documents",
    category: "documents",
    categoryLabel: "Documents",
    city: "Kolkata",
    state: "West Bengal",
    zone: "Netaji Subhas Chandra Bose International Airport",
    date: "5 hrs ago",
    icon: PackageSearch,
    desc: "Indian passport (blue cover) with US visa, Kolkata–Dubai boarding pass, and hotel booking printouts.",
    matchScore: null,
  },
  {
    id: "item-8",
    type: "FOUND",
    title: "Samsung Galaxy Tab S9",
    category: "electronics",
    categoryLabel: "Electronics",
    city: "Ahmedabad",
    state: "Gujarat",
    zone: "Ahmedabad Metro – Vastral Gam Station",
    date: "6 hrs ago",
    icon: Smartphone,
    desc: "White tablet in a blue Book Cover case. Screen locked. Handed to Metro Security Desk.",
    matchScore: null,
  },
];

const POPULAR_SEARCHES = ["Black laptop bag", "iPhone 15 Pro", "Titan watch", "Metro wallet", "Passport", "AirPods Pro"];

function ExploreContent() {
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | "LOST" | "FOUND">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    const st = searchParams.get("state");
    if (q !== null) setSearchTerm(q);
    if (cat) setSelectedCategory(cat);
    if (st !== null) setSelectedRegion(st);
  }, [searchParams]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedType("ALL");
    setSelectedCategory("ALL");
    setSelectedRegion("");
  };

  const hasFilters =
    Boolean(searchTerm.trim()) ||
    selectedType !== "ALL" ||
    selectedCategory !== "ALL" ||
    Boolean(selectedRegion);

  const matchedItems = EXPLORE_ITEMS.filter((item) => {
    if (selectedType !== "ALL" && item.type !== selectedType) return false;
    if (selectedCategory !== "ALL" && item.category !== selectedCategory) return false;
    if (
      selectedRegion &&
      item.state.toLowerCase() !== selectedRegion.toLowerCase() &&
      item.city.toLowerCase() !== selectedRegion.toLowerCase()
    ) {
      return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchText = `${item.title} ${item.desc} ${item.city} ${item.zone} ${item.categoryLabel}`.toLowerCase();
      if (!matchText.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-white overflow-hidden">

      {/* ── HERO SEARCH BAR ────────────────────────────────────── */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        {/* Ambient */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-b from-indigo-100/50 via-violet-50/30 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <FadeIn className="text-center space-y-4">
            <Badge variant="panIndia" className="text-sm px-4 py-1.5">
              Pan-India Discovery Feed
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-950">
              Search Lost &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Found Items
              </span>
            </h1>
            <p className="text-slate-600 max-w-xl mx-auto">
              All India scope across{" "}
              <strong className="text-slate-800">28 States & 8 Union Territories</strong>{" "}
              — no regional locks, no geographic silos.
            </p>
          </FadeIn>

          {/* Big Search Bar */}
          <FadeIn delay={0.1}>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search by item, brand, airport, city, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-16 pl-14 pr-6 rounded-2xl border-slate-200 shadow-lg text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Popular searches */}
            {!searchTerm && (
              <div className="flex flex-wrap items-center gap-2 mt-3 justify-center">
                <span className="text-xs text-slate-400 font-medium">Popular:</span>
                {POPULAR_SEARCHES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSearchTerm(s)}
                    className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </FadeIn>

          {/* Quick CTAs */}
          <FadeIn delay={0.15} className="flex flex-wrap justify-center gap-3">
            <Link href="/reports/lost">
              <Button className="btn-glow bg-slate-950 hover:bg-black text-white rounded-2xl px-6 font-semibold gap-2">
                <PackageSearch className="h-4 w-4" />
                Report Lost Item
              </Button>
            </Link>
            <Link href="/reports/found">
              <Button variant="outline" className="rounded-2xl px-6 font-semibold border-slate-300 gap-2">
                <HandHeart className="h-4 w-4 text-emerald-600" />
                Report Found Item
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── FILTER BAR + RESULTS ───────────────────────────────── */}
      <section className="pb-20 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 pt-8">

          {/* Filter Bar */}
          <FadeIn>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {/* Type Toggle */}
                <div className="inline-flex bg-slate-100 rounded-xl p-1 gap-0.5">
                  {(["ALL", "LOST", "FOUND"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedType(t)}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                        selectedType === t
                          ? t === "LOST"
                            ? "bg-rose-600 text-white shadow-sm"
                            : t === "FOUND"
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-white shadow-sm text-slate-800"
                          : "text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      {t === "ALL" ? "All" : t === "LOST" ? "Lost" : "Found"}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 flex-1">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="flex-1 h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                    aria-label="Item category"
                  >
                    <option value="ALL">All Categories</option>
                    {ITEM_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>

                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="flex-1 h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                    aria-label="Region"
                  >
                    <option value="">All India</option>
                    <optgroup label="States">
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Union Territories">
                      {UNION_TERRITORIES.map((ut) => (
                        <option key={ut} value={ut}>{ut}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-semibold shrink-0 px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50 transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>

              {/* Result count */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-indigo-500" />
                  <span>
                    Showing <strong className="text-slate-700">{matchedItems.length}</strong> active{" "}
                    {matchedItems.length === 1 ? "report" : "reports"}
                    {selectedRegion ? ` in ${selectedRegion}` : " across All India"}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-emerald-600">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span className="font-medium">Zero-PII · Public Data Only</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Results Grid */}
          {matchedItems.length > 0 ? (
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {matchedItems.map((item, i) => {
                const IconComp = item.icon;
                return (
                  <StaggerItem key={item.id}>
                    <motion.div
                      whileHover={{ y: -4, boxShadow: "0 20px 40px -12px rgba(79,70,229,0.15)" }}
                      transition={{ ease: EASE_PREMIUM, duration: 0.2 }}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-colors hover:border-indigo-200"
                    >
                      {/* Thumbnail */}
                      <div className={`relative h-36 flex items-center justify-center ${
                        item.type === "LOST"
                          ? "bg-gradient-to-br from-rose-50/60 to-orange-50/40"
                          : "bg-gradient-to-br from-emerald-50/60 to-teal-50/40"
                      }`}>
                        <div className="h-16 w-16 rounded-2xl bg-white shadow-sm border border-slate-200/60 flex items-center justify-center group-hover:scale-105 transition-transform">
                          <IconComp className={`h-8 w-8 ${item.type === "LOST" ? "text-rose-500" : "text-emerald-600"}`} />
                        </div>

                        {/* Status badge */}
                        <div className={`absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                          item.type === "LOST"
                            ? "bg-rose-600 text-white"
                            : "bg-emerald-600 text-white"
                        }`}>
                          {item.type}
                        </div>

                        {/* AI Match badge */}
                        {item.matchScore && (
                          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5">
                            <Sparkles className="h-2.5 w-2.5 text-white" />
                            <span className="text-[10px] font-bold text-white">{item.matchScore}% match</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-1 space-y-3">
                        <div>
                          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">{item.categoryLabel}</span>
                          <h3 className="text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors mt-0.5 line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="space-y-1 text-[11px]">
                          <div className="flex items-center gap-1.5 font-medium text-slate-700">
                            <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                            <span className="truncate">{item.city}, {item.state}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-400">
                            <Clock className="h-3 w-3 shrink-0" />
                            <span>{item.date}</span>
                          </div>
                        </div>

                        <Link href={`/explore/${item.id}`} className="block mt-auto">
                          <button
                            type="button"
                            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 hover:bg-indigo-600 py-2.5 text-xs font-semibold text-white transition-colors"
                          >
                            View Details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </Link>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          ) : (
            <FadeIn>
              <div className="rounded-3xl border border-slate-200 bg-white p-12 sm:p-16 text-center space-y-5 shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
                  <Database className="h-8 w-8 text-indigo-600" />
                </div>
                <div className="max-w-lg mx-auto space-y-2">
                  <Badge variant="outline">Pan-India Query Result</Badge>
                  <h2 className="text-2xl font-bold text-slate-950 pt-1">No Matching Items Found</h2>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    No reports matched your current search. Reset filters to see all active reports, or submit a new report to alert the network.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-6 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all"
                  >
                    Clear Filters
                  </button>
                  <Link href="/reports/lost">
                    <Button className="rounded-full px-6 bg-slate-950 hover:bg-black text-white font-semibold gap-2">
                      Report Lost Item
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Bottom CTA */}
          {matchedItems.length > 0 && (
            <FadeIn delay={0.2}>
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Filter className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Don&apos;t see your item?</div>
                    <div className="text-xs text-slate-600">Report it and our AI will alert you when a match is detected.</div>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link href="/reports/lost">
                    <Button size="sm" className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold gap-1.5">
                      <PackageSearch className="h-4 w-4" />
                      Report Lost
                    </Button>
                  </Link>
                  <Link href="/reports/found">
                    <Button size="sm" variant="outline" className="rounded-xl border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold gap-1.5">
                      <HandHeart className="h-4 w-4" />
                      Report Found
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeIn>
          )}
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
