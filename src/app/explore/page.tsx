"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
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
  CheckCircle2,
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
    date: "Reported 2 hrs ago",
    icon: Smartphone,
    desc: "Black carbon-fiber body in a grey neoprene sleeve with charger. Left on departure lounge counter.",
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
    date: "Reported 4 hrs ago",
    icon: Smartphone,
    desc: "Found on charging station. Transparent Spigen case with airline boarding pass stub inside.",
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
    date: "Reported Yesterday",
    icon: Watch,
    desc: "Silver link metal bracelet, navy blue dial, slight scratch on outer tachymeter bezel.",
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
    date: "Reported Yesterday",
    icon: Luggage,
    desc: "Forest green and charcoal backpack with rain cover attached. Handed to station custody desk.",
  },
];

function ExploreContent() {
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | "LOST" | "FOUND">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedRegion, setSelectedRegion] = useState<string>("");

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
    <div className="min-h-screen bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-slate-200 gap-4">
          <div className="space-y-1.5">
            <Badge variant="panIndia">Pan-India Discovery Feed</Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Search Lost & Found Belongings
            </h1>
            <p className="text-sm text-slate-600">
              Default scope is <strong>All India</strong> across 28 States & 8 Union Territories without regional locks.
            </p>
          </div>

          <div className="flex gap-2.5 shrink-0">
            <Link href="/reports/found">
              <Button variant="outline" size="sm" className="rounded-full px-4 gap-1.5">
                <HandHeart className="h-4 w-4 text-emerald-600" />
                <span>I Found Item</span>
              </Button>
            </Link>
            <Link href="/reports/lost">
              <Button variant="obsidian" size="sm" className="rounded-full px-4 gap-1.5">
                <PackageSearch className="h-4 w-4 text-indigo-300" />
                <span>Report Lost</span>
              </Button>
            </Link>
          </div>
        </FadeIn>

        {/* Clean Unified Filter Bar */}
        <FadeIn delay={0.06}>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative flex items-center">
                <Search className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Describe item, brand, airport, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>

              <div className="md:col-span-2">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as "ALL" | "LOST" | "FOUND")}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                  aria-label="Report type"
                >
                  <option value="ALL">All Types</option>
                  <option value="LOST">Lost Only</option>
                  <option value="FOUND">Found Only</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                  aria-label="Item category"
                >
                  <option value="ALL">All Categories</option>
                  {ITEM_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                  aria-label="Region"
                >
                  <option value="">All India</option>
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
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  Scope: <strong className="text-slate-800">{selectedRegion || "All India"}</strong>
                </span>
                {selectedType !== "ALL" && (
                  <Badge variant="outline">{selectedType}</Badge>
                )}
                {selectedCategory !== "ALL" && (
                  <Badge variant="outline">
                    {ITEM_CATEGORIES.find((c) => c.id === selectedCategory)?.label || selectedCategory}
                  </Badge>
                )}
                {searchTerm.trim() && (
                  <Badge variant="outline">&quot;{searchTerm.trim()}&quot;</Badge>
                )}
                <span className="text-slate-400">
                  Showing {matchedItems.length} active {matchedItems.length === 1 ? "report" : "reports"}
                </span>
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Discovery Results Grid */}
        {matchedItems.length > 0 ? (
          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {matchedItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                  >
                    <div>
                      {/* Top Status & Category */}
                      <div className="flex items-center justify-between mb-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                            item.type === "LOST"
                              ? "bg-rose-50 text-rose-700 border border-rose-200/60"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">
                          {item.categoryLabel}
                        </span>
                      </div>

                      {/* Visual Thumbnail */}
                      <div className="mb-4 flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-tr from-slate-50 to-slate-100/80 border border-slate-100 group-hover:from-indigo-50/50 group-hover:to-purple-50/50 transition-colors">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/60 group-hover:scale-105 transition-transform">
                          <IconComp className="h-7 w-7 text-indigo-600" />
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Location, Date & Action */}
                    <div className="mt-5 pt-3.5 border-t border-slate-100 space-y-3">
                      <div className="space-y-1 text-[11px] text-slate-500">
                        <div className="flex items-center gap-1.5 font-medium text-slate-700">
                          <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                          <span className="truncate">{item.city}, {item.state}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock className="h-3 w-3 shrink-0" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      <div className="pt-1">
                        <Link href={`/explore/${item.id}`}>
                          <button
                            type="button"
                            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 py-2 text-xs font-semibold text-slate-800 transition-colors"
                          >
                            <span>Inspect Report</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        ) : (
          /* Honest Empty State for Filter Miss */
          <FadeIn delay={0.12}>
            <div className="rounded-3xl border border-slate-200 bg-white p-12 sm:p-16 text-center space-y-5 shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Database className="h-7 w-7" />
              </div>

              <div className="max-w-lg mx-auto space-y-2">
                <Badge variant="outline">Pan-India Query Result</Badge>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950 pt-1">
                  No Matching Items Found
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  No reports matched your current search filters. You can reset your filters to see active reports or submit a new report to notify the network.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-sm transition-all"
                >
                  Clear Filters
                </button>
                <Link href="/reports/lost">
                  <Button variant="obsidian" className="rounded-full px-5">
                    <span>Report Lost Item</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50/50 py-14 px-4 text-center text-sm text-slate-500">
          Loading Pan-India Discovery Registry...
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
