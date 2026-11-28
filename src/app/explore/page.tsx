"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FadeIn, EASE_PREMIUM } from "@/components/common/motion-primitives";
import {
  Search,
  MapPin,
  Calendar,
  AlertCircle,
  ArrowUpDown,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";
import { SAMPLE_REPORTS } from "@/lib/sample-reports";

function ExploreContent() {
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | "LOST" | "FOUND">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [sortBy, setSortBy] = useState<"recent" | "oldest">("recent");

  // Sync URL query params into filter state
  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    const st = searchParams.get("state");
    if (q !== null) setSearchTerm(q);
    if (cat) setSelectedCategory(cat);
    if (st !== null) setSelectedRegion(st);
  }, [searchParams]);

  const filteredReports = useMemo(() => {
    return SAMPLE_REPORTS.filter((item) => {
      if (selectedType !== "ALL" && item.type !== selectedType) return false;
      if (selectedCategory !== "ALL" && item.category !== selectedCategory) return false;
      if (selectedRegion && item.state !== selectedRegion) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matches =
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          item.state.toLowerCase().includes(q) ||
          item.approxLocation.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    }).sort((a, b) => {
      const tA = new Date(a.eventDate).getTime();
      const tB = new Date(b.eventDate).getTime();
      return sortBy === "recent" ? tB - tA : tA - tB;
    });
  }, [searchTerm, selectedType, selectedCategory, selectedRegion, sortBy]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedType("ALL");
    setSelectedCategory("ALL");
    setSelectedRegion("");
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-slate-200/80 gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="panIndia">Pan-India Search</Badge>
              <span className="text-xs font-mono text-slate-500">
                Sample Preview Dataset (Live DB Search activates in Phase 5)
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
              Explore Lost & Found Items
            </h1>
            <p className="text-sm text-slate-600">
              Default scope is <strong>All India</strong> across 28 States & 8 Union Territories.
            </p>
          </div>

          <div className="flex gap-2.5 shrink-0">
            <Link href="/reports/lost">
              <Button size="sm" className="bg-slate-950 hover:bg-slate-800 text-white font-semibold rounded-xl">
                Report Lost Item
              </Button>
            </Link>
            <Link href="/reports/found">
              <Button size="sm" variant="outline" className="font-semibold rounded-xl bg-white">
                Report Found Item
              </Button>
            </Link>
          </div>
        </FadeIn>

        {/* Filter Bar */}
        <FadeIn delay={0.08}>
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative flex items-center">
                <Search className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Search item, brand, city, or airport..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>

              <div className="md:col-span-2">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as "ALL" | "LOST" | "FOUND")}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  aria-label="Filter by report type"
                >
                  <option value="ALL">All Reports</option>
                  <option value="LOST">Lost Only</option>
                  <option value="FOUND">Found Only</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  aria-label="Filter by category"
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
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  aria-label="Filter by Indian state or union territory"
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
                <span className="font-bold text-slate-800">{filteredReports.length}</span>
                <span>sample entries matched</span>
                {selectedRegion && (
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-indigo-700 font-medium">
                    Region: {selectedRegion}
                  </span>
                )}
                {(searchTerm || selectedType !== "ALL" || selectedCategory !== "ALL" || selectedRegion) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 underline ml-1"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSortBy(sortBy === "recent" ? "oldest" : "recent")}
                className="font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <span>Sort: {sortBy === "recent" ? "Newest First" : "Oldest First"}</span>
                <ArrowUpDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Results */}
        {filteredReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_PREMIUM }}
              >
                <Card className="card-shimmer h-full border-slate-200/90 bg-white hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100/40 transition-all duration-200 flex flex-col justify-between">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={item.type === "LOST" ? "destructive" : "success"}
                        className="font-bold uppercase tracking-wider text-[10px]"
                      >
                        {item.type}
                      </Badge>
                      <span className="text-[11px] font-mono text-slate-400">{item.id}</span>
                    </div>
                    <CardTitle className="text-base font-bold text-slate-900 mt-2.5 line-clamp-1">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-3.5 pt-0 text-xs">
                    <div className="rounded-xl bg-slate-50/90 border border-slate-100 p-3 space-y-1.5 text-slate-600">
                      <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                        <span className="line-clamp-1">{item.approxLocation}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span>
                          {item.city}, {item.state}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{item.eventDate}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      {item.status === "POTENTIAL_MATCH" ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/70">
                          <Sparkles className="h-3 w-3" />
                          <span>Potential Match</span>
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">Status: Active</span>
                      )}

                      <Link href={`/explore/${item.id}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs font-semibold text-indigo-600 hover:text-indigo-800 px-2"
                        >
                          View Details →
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <FadeIn className="rounded-3xl border border-dashed border-slate-300 bg-white p-14 text-center space-y-3">
            <AlertCircle className="h-10 w-10 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">No matching reports found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try broadening your search terms, resetting to All India, or clearing category filters.
            </p>
            <Button variant="outline" size="sm" onClick={resetFilters} className="rounded-xl">
              Reset Filters
            </Button>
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
          Loading Pan-India search explorer...
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
