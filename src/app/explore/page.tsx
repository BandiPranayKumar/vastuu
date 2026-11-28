"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Filter, 
  Tag, 
  SlidersHorizontal, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Eye,
  ArrowUpDown,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

// Representative initial sample records illustrating Pan-India matching
const SAMPLE_REPORTS = [
  {
    id: "rep-001",
    type: "LOST" as const,
    title: "Black Lenovo ThinkPad Laptop Bag",
    category: "electronics",
    description: "Dark black water-resistant bag with 15.6 inch laptop compartment, charger, and grey notebook.",
    state: "Telangana",
    city: "Hyderabad",
    approxLocation: "Rajiv Gandhi International Airport (Terminal 1)",
    eventDate: "2026-11-25",
    brand: "Lenovo",
    status: "ACTIVE",
  },
  {
    id: "rep-002",
    type: "FOUND" as const,
    title: "Dark Laptop Backpack (Lenovo / Office)",
    category: "electronics",
    description: "Found near gate 14 baggage reclaim. Contains computer accessories and notebook.",
    state: "Karnataka",
    city: "Bengaluru",
    approxLocation: "Kempegowda International Airport (T2 Transit)",
    eventDate: "2026-11-26",
    brand: "Lenovo",
    status: "POTENTIAL_MATCH",
  },
  {
    id: "rep-003",
    type: "LOST" as const,
    title: "Titan Octane Chronograph Watch (Silver/Navy)",
    category: "jewellery-watches",
    description: "Stainless steel metallic band with deep blue dial. Small surface mark near 2 o'clock.",
    state: "Maharashtra",
    city: "Mumbai",
    approxLocation: "Chhatrapati Shivaji Maharaj Terminus (Platform 4)",
    eventDate: "2026-11-24",
    brand: "Titan",
    status: "ACTIVE",
  },
  {
    id: "rep-004",
    type: "FOUND" as const,
    title: "Blue Dial Metal Wristwatch",
    category: "jewellery-watches",
    description: "Turned over to railway lost property desk by passenger.",
    state: "Maharashtra",
    city: "Pune",
    approxLocation: "Pune Junction Railway Station Concourse",
    eventDate: "2026-11-25",
    brand: "Titan",
    status: "ACTIVE",
  },
  {
    id: "rep-005",
    type: "LOST" as const,
    title: "Brown Leather Tri-Fold Wallet with Aadhaar Card",
    category: "bags-wallets",
    description: "WildHorn brown leather wallet. Identifiers kept in private claim verification.",
    state: "Delhi (NCT)",
    city: "New Delhi",
    approxLocation: "Rajiv Chowk Metro Station (Gate 3)",
    eventDate: "2026-11-27",
    brand: "WildHorn",
    status: "ACTIVE",
  },
  {
    id: "rep-006",
    type: "FOUND" as const,
    title: "Brown Leather Wallet with Cards",
    category: "bags-wallets",
    description: "Deposited at DMRC Customer Care Desk. Verified identification cards inside.",
    state: "Delhi (NCT)",
    city: "New Delhi",
    approxLocation: "Kashmere Gate Metro Interchange",
    eventDate: "2026-11-27",
    brand: "WildHorn",
    status: "ACTIVE",
  },
];

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | "LOST" | "FOUND">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [sortBy, setSortBy] = useState<"recent" | "oldest">("recent");

  // Multi-signal filtering with Pan-India default scope
  const filteredReports = useMemo(() => {
    return SAMPLE_REPORTS.filter((item) => {
      // Type filter
      if (selectedType !== "ALL" && item.type !== selectedType) return false;

      // Category filter
      if (selectedCategory !== "ALL" && item.category !== selectedCategory) return false;

      // Region filter (optional, default is All-India)
      if (selectedRegion && item.state !== selectedRegion) return false;

      // Search term matching (title, description, city, brand)
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matches =
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.city.toLowerCase().includes(query) ||
          item.state.toLowerCase().includes(query) ||
          (item.brand && item.brand.toLowerCase().includes(query));
        if (!matches) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "recent") {
        return new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime();
      }
      return new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime();
    });
  }, [searchTerm, selectedType, selectedCategory, selectedRegion, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-slate-200 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="panIndia">Pan-India Universal Search</Badge>
              <span className="text-xs font-mono text-slate-500">28 States & 8 UTs Active</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 mt-1">
              Explore Lost & Found Items
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Nationwide discovery across cities, airports, railway networks, and educational institutions.
            </p>
          </div>

          <div className="flex gap-2">
            <Link href="/reports/lost">
              <Button size="sm" className="bg-slate-900 text-white font-medium">
                Report Lost Item
              </Button>
            </Link>
            <Link href="/reports/found">
              <Button size="sm" variant="outline" className="font-medium">
                Report Found Item
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-5 relative flex items-center">
              <Search className="absolute left-3.5 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by item name, brand, city or details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type Selector */}
            <div className="md:col-span-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
                className="w-full h-11 rounded-xl border border-slate-200 bg-background px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="ALL">All Reports</option>
                <option value="LOST">Lost Items Only</option>
                <option value="FOUND">Found Items Only</option>
              </select>
            </div>

            {/* Category Selector */}
            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 bg-background px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="ALL">All Categories</option>
                {ITEM_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Region Filter (Optional) */}
            <div className="md:col-span-2">
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 bg-background px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="">All India (Default)</option>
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
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">{filteredReports.length}</span>
              <span>items discoverable across India</span>
              {selectedRegion && (
                <span className="rounded bg-indigo-50 px-2 py-0.5 text-indigo-700 font-medium">
                  Region: {selectedRegion}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span>Sort by:</span>
              <button
                type="button"
                onClick={() => setSortBy(sortBy === "recent" ? "oldest" : "recent")}
                className="font-medium text-indigo-600 hover:underline flex items-center gap-1"
              >
                <span>{sortBy === "recent" ? "Most Recent" : "Oldest First"}</span>
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((item) => (
              <Card
                key={item.id}
                className="border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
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
                  <CardTitle className="text-base font-bold text-slate-900 mt-2 line-clamp-1">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-xs line-clamp-2 mt-1">
                    {item.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 pt-0 text-xs">
                  <div className="rounded-xl bg-slate-50 p-2.5 space-y-1.5 text-slate-600">
                    <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                      <span className="line-clamp-1">{item.approxLocation}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{item.city}, {item.state}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{item.eventDate}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    {item.status === "POTENTIAL_MATCH" ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                        <Sparkles className="h-3 w-3" />
                        <span>AI Match Candidate</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Status: Active</span>
                    )}

                    <Link href={`/explore/${item.id}`}>
                      <Button variant="ghost" size="sm" className="h-7 text-xs font-semibold text-indigo-600 hover:text-indigo-800 p-0">
                        View Details →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-3">
            <AlertCircle className="h-10 w-10 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">No matching reports found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try broadening your search keywords, switching region scope to &quot;All India&quot;, or selecting &quot;All Categories&quot;.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSelectedType("ALL");
                setSelectedCategory("ALL");
                setSelectedRegion("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
