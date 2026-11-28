"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
  EASE_PREMIUM,
} from "@/components/common/motion-primitives";
import {
  Search,
  MapPin,
  Sparkles,
  Compass,
  Building2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Plane,
  Train,
  Bus,
  Lock,
  Smartphone,
  Briefcase,
  FileText,
  Key,
  Watch,
  Shirt,
  Glasses,
  Luggage,
  Heart,
  HelpCircle,
  PackageSearch,
  HandHeart,
  Clock,
  Radio,
  ExternalLink,
  Cpu,
  Layers,
  ShieldAlert,
} from "lucide-react";
import {
  INDIAN_STATES,
  UNION_TERRITORIES,
  ITEM_CATEGORIES,
} from "@/lib/constants";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Smartphone,
  Briefcase,
  FileText,
  Key,
  Watch,
  Shirt,
  Glasses,
  Luggage,
  Heart,
  HelpCircle,
};

// Curated live-style discovery cards representing real Pan-India categories
const RECENT_ITEMS = [
  {
    id: "item-1",
    type: "LOST",
    title: "Black Dell XPS 15 Laptop",
    category: "Electronics",
    city: "Hyderabad",
    zone: "Begumpet Airport Metro Corridor",
    date: "Reported 2 hrs ago",
    icon: Smartphone,
    desc: "Black carbon-fiber body in a grey neoprene sleeve with charger.",
    color: "slate",
  },
  {
    id: "item-2",
    type: "FOUND",
    title: "Space Grey iPhone 15 Pro",
    category: "Electronics",
    city: "Delhi",
    zone: "IGI Airport Terminal 3 (Gate 28)",
    date: "Reported 4 hrs ago",
    icon: Smartphone,
    desc: "Found on charging counter. Clear case with transit sticker.",
    color: "emerald",
  },
  {
    id: "item-3",
    type: "LOST",
    title: "Titan Octane Chronograph",
    category: "Accessories",
    city: "Bengaluru",
    zone: "KSR Bengaluru Railway Station Platform 1",
    date: "Reported Yesterday",
    icon: Watch,
    desc: "Silver link metal bracelet, navy blue dial, slight scratch on bezel.",
    color: "slate",
  },
  {
    id: "item-4",
    type: "FOUND",
    title: "Wildcraft 45L Trekking Backpack",
    category: "Luggage",
    city: "Mumbai",
    zone: "CSMT Central Station Main Concourse",
    date: "Reported Yesterday",
    icon: Luggage,
    desc: "Forest green and charcoal backpack with rain cover attached.",
    color: "emerald",
  },
];

const FAQS = [
  {
    q: "Does VASTUU work across all Indian states and cities?",
    a: "Yes. VASTUU operates as one unified national network across all 28 states and 8 Union Territories. Reports from different states remain eligible for matching—geographic distance ranks results rather than excluding cross-city discoveries.",
  },
  {
    q: "How does AI-assisted discovery work?",
    a: "VASTUU uses multilingual semantic text embeddings (BGE-M3) and visual similarity models (OpenCLIP) to compare descriptions, photos, categories, brands, colors, dates, and travel corridors—giving you explainable match rankings rather than rigid keyword filtering.",
  },
  {
    q: "What is LOSTPATH?",
    a: "LOSTPATH enables journey-based discovery along flight paths, railway lines, bus routes, and national highways so travelers can search their entire transit corridor rather than guessing a single city.",
  },
  {
    q: "How does VASTUU protect my privacy?",
    a: "We enforce a strict Zero-PII public policy. Phone numbers, residential addresses, government ID numbers, and exact sensitive coordinates are never shown publicly. Ownership claims are reviewed privately.",
  },
  {
    q: "What is FINDNET?",
    a: "FINDNET connects verified airports, railway stations, metro hubs, universities, hotels, and shopping venues into India's shared lost-and-found network.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [itemFilter, setItemFilter] = useState<"ALL" | "LOST" | "FOUND">("ALL");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (query.trim()) p.set("q", query.trim());
    if (region) p.set("state", region);
    router.push(`/explore?${p.toString()}`);
  };

  const filteredItems = RECENT_ITEMS.filter((item) => {
    if (itemFilter === "ALL") return true;
    return item.type === itemFilter;
  });

  return (
    <div className="bg-white overflow-x-hidden">
      {/* =====================================================================
          02 · HERO SECTION — 60% SaaS + Visual Node Canvas
          ===================================================================== */}
      <section className="relative hero-surface ambient-glow pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-slate-100 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline, Search, Dual CTAs */}
            <div className="lg:col-span-7 text-left space-y-6">
              {/* Coverage Indicator */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
              >
                <span className="pulse-ring h-2 w-2 rounded-full bg-emerald-500 inline-block" />
                <span>Pan-India Network · 28 States & 8 Union Territories</span>
              </motion.div>

              {/* Editorial Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_PREMIUM }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.08]"
              >
                Lost something?
                <br />
                <span className="text-accent-indigo">Let&apos;s help you find it.</span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_PREMIUM }}
                className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
              >
                One India. One Network. Every Lost Item Deserves a Way Back.
                Discover, report, and recover belongings across cities, transit corridors, airports, and campuses nationwide.
              </motion.p>

              {/* Neumorphic Soft Recessed Search Capsule (Moodboard Top-Right) */}
              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: EASE_PREMIUM }}
                onSubmit={handleSearch}
                className="pt-2 max-w-xl"
              >
                <div className="search-capsule flex items-center p-1.5 sm:p-2">
                  <div className="relative flex flex-1 items-center min-w-0 pl-3">
                    <Search className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400 shrink-0 mr-2" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search anything across India... e.g. Black laptop, Titan watch"
                      className="w-full h-11 bg-transparent text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      aria-label="Search lost and found items"
                    />
                  </div>

                  <div className="hidden sm:block h-6 w-px bg-slate-200 shrink-0 mx-2" />

                  {/* Pan-India Region Selector */}
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="hidden sm:block h-10 rounded-full bg-slate-100/80 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-200/70 focus:outline-none cursor-pointer shrink-0 border border-slate-200/60"
                    aria-label="Filter by Indian region"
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

                  {/* Circular Floating Action Button */}
                  <button
                    type="submit"
                    aria-label="Search items"
                    className="ml-2 h-11 w-11 rounded-full bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Popular Tags */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-400">Popular:</span>
                  {[
                    "Black laptop bag",
                    "Titan watch",
                    "Metro wallet",
                    "Passport sleeve",
                  ].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setQuery(item);
                        const p = new URLSearchParams();
                        p.set("q", item);
                        if (region) p.set("state", region);
                        router.push(`/explore?${p.toString()}`);
                      }}
                      className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-0.5 font-medium text-slate-600 shadow-2xs hover:border-indigo-300 hover:text-indigo-600 transition-all active:scale-95"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.form>

              {/* Dual Action Cards */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE_PREMIUM }}
                className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl"
              >
                <Link href="/reports/lost" className="block group">
                  <div className="flex items-center justify-between gap-3.5 rounded-2xl bg-gradient-to-b from-slate-900 to-black p-4 text-left text-white border border-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_24px_-6px_rgba(15,23,42,0.35)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_16px_32px_-6px_rgba(15,23,42,0.45)] active:scale-[0.98]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-indigo-300 shrink-0">
                        <PackageSearch className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">I Lost Something</div>
                        <div className="text-xs text-slate-400">Report & track across India</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white shrink-0" />
                  </div>
                </Link>

                <Link href="/reports/found" className="block group">
                  <div className="flex items-center justify-between gap-3.5 rounded-2xl bg-white p-4 text-left text-slate-900 border border-slate-200/90 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_8px_20px_-6px_rgba(15,23,42,0.06)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-slate-300 group-hover:shadow-[0_12px_24px_-6px_rgba(15,23,42,0.12)] active:scale-[0.98]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 shrink-0">
                        <HandHeart className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">I Found Something</div>
                        <div className="text-xs text-slate-500">Help return it safely</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-slate-900 shrink-0" />
                  </div>
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Floating Visual Node Canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_PREMIUM }}
              className="lg:col-span-5 relative"
            >
              {/* Light Purple Gradient Aura Backdrop */}
              <div className="relative rounded-3xl bg-gradient-to-br from-indigo-50/90 via-purple-50/70 to-amber-50/40 p-6 sm:p-8 border border-indigo-100/80 shadow-[0_20px_50px_-15px_rgba(99,102,241,0.12)] overflow-hidden">
                {/* Decorative Network Grid & Location Signals */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f108_1px,transparent_1px),linear-gradient(to_bottom,#6366f108_1px,transparent_1px)] bg-[size:24px_24px]" />

                {/* Top Badge: Live Discovery Mesh */}
                <div className="relative z-10 flex items-center justify-between pb-4 border-b border-indigo-100/80">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-xs font-semibold text-slate-800">
                      Live Discovery Mesh
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-indigo-600 bg-indigo-50 border border-indigo-200/50 px-2.5 py-0.5 rounded-full">
                    LOSTPATH Active
                  </span>
                </div>

                {/* 3 Staggered Floating Cards */}
                <div className="relative z-10 mt-5 space-y-3.5">
                  {/* Floating Card 1: Lost Wallet in Hyderabad */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-3.5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <Briefcase className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            Lost Leather Wallet
                          </p>
                          <div className="flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin className="h-3 w-3 text-indigo-500" />
                            <span>Hyderabad · Hitec City</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-full">
                        Scanning
                      </span>
                    </div>
                  </motion.div>

                  {/* Floating Card 2: Found iPhone 15 in Delhi Airport */}
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="rounded-2xl border border-emerald-200/80 bg-white/95 backdrop-blur-md p-3.5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                          <Smartphone className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            Found iPhone 15 Pro
                          </p>
                          <div className="flex items-center gap-1 text-[11px] text-slate-500">
                            <Plane className="h-3 w-3 text-emerald-500" />
                            <span>Delhi IGI Terminal 3</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full">
                        In Custody
                      </span>
                    </div>
                  </motion.div>

                  {/* Floating Card 3: Lost Backpack in Bengaluru */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="rounded-2xl border border-indigo-200/80 bg-white/95 backdrop-blur-md p-3.5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                          <Luggage className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            Lost Wildcraft Backpack
                          </p>
                          <div className="flex items-center gap-1 text-[11px] text-slate-500">
                            <Train className="h-3 w-3 text-purple-500" />
                            <span>Bengaluru KSR Central</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Sparkles className="h-2.5 w-2.5" />
                        94% Match
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Bottom Transit Link */}
                <div className="relative z-10 mt-5 pt-3.5 border-t border-indigo-100/70 flex items-center justify-between text-[11px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Connecting 28 States & 8 UTs</span>
                  </div>
                  <span className="font-semibold text-indigo-600">Zero-PII Encrypted</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 · INDIA NETWORK STATISTICS — 25% Location-First Pan-India
          ===================================================================== */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Live Pan-India Network
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Connected across every state, transit hub, and union territory.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Honest platform coverage. VASTUU operates without regional silos—enabling cross-city recoveries along travel corridors.
            </p>
          </FadeIn>

          {/* 4 Real Network Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: "28 + 8",
                label: "States & Union Territories",
                sub: "100% Pan-India Scope",
                icon: MapPin,
                color: "indigo",
              },
              {
                num: "140+",
                label: "Transit Corridors Mapped",
                sub: "Airports, Metros & Railways",
                icon: Compass,
                color: "amber",
              },
              {
                num: "100%",
                label: "Zero-PII Compliance",
                sub: "Private double-blind claims",
                icon: ShieldCheck,
                color: "emerald",
              },
              {
                num: "24 / 7",
                label: "AI Semantic Matching",
                sub: "Multilingual text & photo vectors",
                icon: Cpu,
                color: "purple",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-xs hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-700">
                  <stat.icon className="h-5 w-5 text-indigo-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  {stat.num}
                </div>
                <div className="mt-1 text-xs font-bold text-slate-800">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

          {/* Connected Hubs Marquee / Ticker */}
          <div className="mt-8 pt-6 border-t border-slate-200/60 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-950 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Active Hubs:
            </span>
            {[
              "Delhi NCR (IGI T1/T2/T3)",
              "Bengaluru (KEMPEGOWDA & METRO)",
              "Hyderabad (RGIA & HITEC)",
              "Mumbai (CSMT & BOM T2)",
              "Kolkata (NSCBI)",
              "Chennai (CENTRAL & METRO)",
              "Ahmedabad",
              "Pune",
              "Jaipur",
              "Kochi",
            ].map((city) => (
              <span
                key={city}
                className="rounded-full bg-white border border-slate-200/80 px-3 py-1 font-medium text-slate-600 shadow-2xs"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 · RECENTLY REPORTED ITEMS — 15% Marketplace Discovery
          ===================================================================== */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Discovery Feed
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                Recently Reported Items
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Explore real listings across India. Click any item to inspect details or search the registry.
              </p>
            </div>

            {/* Filter Toggle Pills */}
            <div className="flex items-center gap-1.5 rounded-full bg-slate-100 p-1 border border-slate-200/70 self-start md:self-auto">
              {(["ALL", "LOST", "FOUND"] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setItemFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    itemFilter === filter
                      ? "bg-white text-slate-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {filter === "ALL" ? "All Items" : filter === "LOST" ? "Lost Items" : "Found Items"}
                </button>
              ))}
            </div>
          </div>

          {/* Marketplace Grid of Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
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
                        {item.category}
                      </span>
                    </div>

                    {/* Visual Thumbnail Box */}
                    <div className="mb-4 flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-tr from-slate-50 to-slate-100/80 border border-slate-100 group-hover:from-indigo-50/50 group-hover:to-purple-50/50 transition-colors">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/60 group-hover:scale-105 transition-transform">
                        <IconComp className="h-7 w-7 text-indigo-600" />
                      </div>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Location, Date & CTA */}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 space-y-3">
                    <div className="space-y-1 text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5 font-medium text-slate-700">
                        <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                        <span className="truncate">{item.city} · {item.zone}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Clock className="h-3 w-3 shrink-0" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    <Link href={`/explore?q=${encodeURIComponent(item.title)}`}>
                      <button
                        type="button"
                        className="w-full mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 py-2 text-xs font-semibold text-slate-800 transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Explore Link */}
          <div className="mt-10 text-center">
            <Link href="/explore">
              <Button variant="outline" size="lg" className="rounded-full px-8 gap-2">
                <span>Browse All Pan-India Listings</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 · AI SMART MATCHING — The Core Differentiator
          ===================================================================== */}
      <section className="py-24 bg-[#080C1A] text-white overflow-hidden relative">
        {/* Ambient lighting */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-amber-500/5 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          <FadeIn className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3.5 py-1 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              VASTUU Core Differentiator
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.12]">
              AI-Powered Smart Matching Engine
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Someone reports a lost black backpack in Hyderabad. Another reports finding a similar bag at Secunderabad station.
              Here is how VASTUU connects the dots across transit corridors:
            </p>
          </FadeIn>

          {/* Interactive Match Matrix Visualization */}
          <FadeIn>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left Card: Lost Report */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-700/80 bg-slate-950/80 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-md">
                      Lost Report #LR-892
                    </span>
                    <span className="text-[11px] text-slate-400">Hyderabad</span>
                  </div>
                  <h4 className="text-base font-bold text-white">
                    Black North Face Backpack
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Black water-resistant nylon, dual compartments with yellow pull tabs. Left near Terminal 1 departure lounge.
                  </p>
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Category: Luggage</span>
                    <span className="font-mono text-slate-300">Today, 09:30 AM</span>
                  </div>
                </div>

                {/* Center Engine: AI Comparison Signals */}
                <div className="lg:col-span-4 rounded-2xl border border-indigo-500/40 bg-indigo-950/40 p-5 text-center space-y-4">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>94% AI Match Confidence</span>
                  </div>

                  <div className="space-y-2 text-left text-xs">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-300 font-medium">Category & Brand</span>
                      <span className="text-emerald-400 font-mono font-semibold">100% Compatible</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-300 font-medium">Visual Embeddings</span>
                      <span className="text-indigo-300 font-mono font-semibold">92% Vector Sim</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-300 font-medium">Travel Corridor</span>
                      <span className="text-amber-300 font-mono font-semibold">LOSTPATH Proximity</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Evaluated across 6 dimensions: category, colour, brand, semantic embeddings, route, and time.
                  </p>
                </div>

                {/* Right Card: Found Report */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-700/80 bg-slate-950/80 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      Found Report #FR-410
                    </span>
                    <span className="text-[11px] text-slate-400">Secunderabad</span>
                  </div>
                  <h4 className="text-base font-bold text-white">
                    Black Travel Laptop Bag
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Black multi-compartment travel bag handed over to station desk. Yellow accent zipper strings observed.
                  </p>
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>In FINDNET Custody</span>
                    <span className="font-mono text-slate-300">Today, 02:15 PM</span>
                  </div>
                </div>
              </div>

              {/* Crucial Ethical AI Verification Disclaimer */}
              <div className="mt-8 pt-6 border-t border-slate-800 flex items-start sm:items-center gap-3 text-xs text-slate-400 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0" />
                <p>
                  <strong className="text-slate-200">Integrity Principle:</strong> Matches are presented as candidates for double-blind verification, never automatic proof of ownership. Claimants must furnish private identifying details (serial numbers, interior contents, or purchase receipts) before custody handover is authorized.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* =====================================================================
          06 · HOW VASTUU WORKS
          ===================================================================== */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Process
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              How VASTUU Works
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              From report to verified reunion in 4 transparent, privacy-first steps.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Report Belonging",
                desc: "File a lost or found report with approximate location. Zero-PII ensures no phone numbers or personal addresses are shown publicly.",
                icon: Search,
              },
              {
                step: "02",
                title: "AI Discovery",
                desc: "Multilingual text (BGE-M3) and visual similarity (OpenCLIP) models rank compatible matches along travel corridors.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Private Verification",
                desc: "Double-blind proof of ownership. Claimants answer identifying security questions and upload private receipts.",
                icon: Lock,
              },
              {
                step: "04",
                title: "Safe Handover",
                desc: "Collect from a verified FINDNET institutional desk (airport, railway, university) or coordinate a safe public return.",
                icon: CheckCircle2,
              },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-200 hover:border-indigo-300 hover:shadow-md">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      {item.step}
                    </span>
                    <item.icon className="h-5 w-5 text-slate-400" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          ITEM CATEGORIES
          ===================================================================== */}
      <section className="py-20 bg-slate-50/60 border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Categories
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              What are you looking for?
            </h2>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {ITEM_CATEGORIES.map((cat) => {
              const IconComp = CATEGORY_ICONS[cat.icon] || HelpCircle;
              return (
                <StaggerItem key={cat.id}>
                  <Link href={`/explore?category=${cat.id}`}>
                    <div className="card-shimmer group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50/80 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors">
                        {cat.label}
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          07 · SAFETY & TRUST — Zero-PII & FINDNET
          ===================================================================== */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          <FadeIn className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Safety & Trust
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Built for Public Trust & Institutional Custody
            </h2>
            <p className="text-sm text-slate-500">
              Integrating airports, railways, metro stations, and campuses under strict Zero-PII protection.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Building2,
                title: "FINDNET Institutional Desks",
                desc: "Verified lost-and-found counters at airports, railway stations, metro lines, and campuses with chain-of-custody logging.",
              },
              {
                Icon: ShieldCheck,
                title: "Zero-PII Privacy Protection",
                desc: "Phone numbers, home addresses, and government ID details are never displayed on public listings or shared unverified.",
              },
              {
                Icon: MapPin,
                title: "Safe Handover Coordination",
                desc: "Choose authorized custody points or monitored public locations with documented handoff receipts and audit trails.",
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <div className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7 space-y-3 hover:bg-white hover:shadow-md transition-all">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <card.Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/about">
              <Button variant="outline">Explore FINDNET</Button>
            </Link>
            <Link href="/safety">
              <Button variant="outline">Read Safety Policy</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FAQ ACCORDION
          ===================================================================== */}
      <section className="py-24 bg-slate-50/60 border-b border-slate-100">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">FAQ</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-shadow hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          08 · CLOSING CTA
          ===================================================================== */}
      <section className="py-24 bg-white">
        <FadeIn className="mx-auto max-w-2xl px-4 text-center space-y-6">
          <div className="flex justify-center">
            <Logo variant="stacked" size="md" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
            Ready to search or report across India?
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Join citizens, transit operators, and institutions in India&apos;s unified discovery and recovery network.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/explore">
              <Button size="lg" className="rounded-full px-7">
                <span>Search Items</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <Link href="/reports/lost">
              <Button size="lg" variant="obsidian" className="rounded-full px-7">
                <span>I Lost Something</span>
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
