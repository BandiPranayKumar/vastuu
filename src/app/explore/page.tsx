"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  Search,
  Database,
  RotateCcw,
  ArrowRight,
  PackageSearch,
  HandHeart,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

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

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-slate-200 gap-4">
          <div className="space-y-1.5">
            <Badge variant="panIndia">All-India Discovery</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Search Lost & Found Items
            </h1>
            <p className="text-sm text-slate-600">
              Default scope is <strong>All India</strong> across all 28 States & 8 Union Territories.
            </p>
          </div>

          <div className="flex gap-2.5 shrink-0">
            <Link href="/reports/found">
              <Button variant="outline" size="sm">
                <HandHeart className="h-4 w-4 text-emerald-600" />
                <span>I Found Item</span>
              </Button>
            </Link>
            <Link href="/reports/lost">
              <Button variant="obsidian" size="sm">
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
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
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
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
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
                  className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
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

        {/* Clean, Honest Empty / Registry Ready State (No fabricated or confusing sample datasets) */}
        <FadeIn delay={0.12}>
          <div className="rounded-3xl border border-slate-200 bg-white p-12 sm:p-16 text-center space-y-5 shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Database className="h-7 w-7" />
            </div>

            <div className="max-w-lg mx-auto space-y-2">
              <Badge variant="outline">Phase 2 Public Preview · Live Search in Phase 5</Badge>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 pt-1">
                No Verified Reports Indexed Yet
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                We never fabricate reports or display fake search results. Once authentication
                (Phase 3), reporting workflows (Phase 4), and PostgreSQL full-text &amp; PostGIS search
                (Phase 5) are activated, real reports from across India will appear right here.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/reports/lost">
                <Button variant="obsidian">
                  <span>I Lost Something</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href="/reports/found">
                <Button variant="outline">
                  <span>I Found Something</span>
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50/50 py-14 px-4 text-center text-sm text-slate-500">
          Loading search...
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
