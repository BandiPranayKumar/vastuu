"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  ShieldAlert,
  User,
  Activity,
  FileCheck,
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

const FAQS = [
  {
    q: "Does VASTUU work across all Indian states and cities?",
    a: "Yes. VASTUU operates as one unified national network covering all 28 states and 8 Union Territories. A lost report in Hyderabad is eligible for cross-state matching with found reports in Bengaluru, Delhi, Mumbai, or any location in India. Distance informs ranking without eliminating cross-city matches.",
  },
  {
    q: "How does AI-assisted discovery work?",
    a: "We combine BGE-M3 multilingual semantic text embeddings with OpenCLIP visual embeddings. Candidate matches are ranked across text similarity, visual similarity, brand, color, date compatibility, and transit geometry—always with human-readable explanations.",
  },
  {
    q: "What is LOSTPATH and how is it different from standard search?",
    a: "Items lost during travel could turn up anywhere along your route. LOSTPATH evaluates your full journey corridor—flight, train, intercity bus, or national highway—rather than restricting results to a single pin.",
  },
  {
    q: "How do you protect my personal identity and privacy?",
    a: "VASTUU enforces a strict Zero-PII public policy. Phone numbers, residential addresses, government ID numbers, and exact sensitive locations are never published. Claim verification uses private double-blind questions and access-controlled evidence.",
  },
  {
    q: "What is FINDNET?",
    a: "FINDNET connects verified organizations—such as airports, metro systems, railway lost-property offices, universities, hotels, and malls—directly into India's unified discovery registry.",
  },
  {
    q: "Which features are live right now in Phase 2?",
    a: "Phase 1 established the technical foundation, React.js frontend, and Prisma relational data architecture. Phase 2 delivers the public product experience, interactive Pan-India exploration, and safety framework. Authentication, full report submission, and live AI services activate in Phases 3 through 6.",
  },
];

type PreviewTab = "ai" | "lostpath" | "trust" | "admin";

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewTab, setPreviewTab] = useState<PreviewTab>("ai");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (query.trim()) p.set("q", query.trim());
    if (region) p.set("state", region);
    router.push(`/explore?${p.toString()}`);
  };

  const quickSearch = (term: string) => {
    router.push(`/explore?q=${encodeURIComponent(term)}`);
  };

  return (
    <div className="bg-white overflow-x-hidden">
      {/* =====================================================================
          SECTION 1: HERO & UNIVERSAL ALL-INDIA SEARCH
          ===================================================================== */}
      <section className="relative hero-gradient dot-grid pt-14 pb-20 sm:pt-20 sm:pb-28 border-b border-slate-100">
        {/* Ambient Subtle Blobs */}
        <div className="pointer-events-none absolute -top-36 -left-36 h-[460px] w-[460px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full bg-orange-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* National Coverage Badge */}
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 backdrop-blur px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm mb-7"
            >
              <span className="pulse-ring h-2 w-2 rounded-full bg-emerald-500 inline-block" />
              <span>One India · 28 States & 8 Union Territories</span>
            </motion.div>

            {/* Hero Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_PREMIUM }}
              className="text-4xl sm:text-6xl lg:text-[64px] font-black tracking-tight text-slate-950 leading-[1.08]"
            >
              Lost something?
              <br />
              <span className="text-gradient">Let&apos;s help you find it.</span>
            </motion.h1>

            {/* Brand Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_PREMIUM }}
              className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              One India. One Network. Every Lost Item Deserves a Way Back.
              Discover, report, and recover belongings across cities, airports, railways, and campuses.
            </motion.p>

            {/* Universal All-India Search Bar */}
            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_PREMIUM }}
              onSubmit={handleSearch}
              className="mt-9 mx-auto max-w-2xl"
            >
              <div className="search-glow flex flex-col sm:flex-row items-stretch gap-2 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-200/50 transition-all duration-200">
                <div className="relative flex flex-1 items-center">
                  <Search className="absolute left-3.5 h-5 w-5 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Black laptop bag at Hyderabad airport, Titan watch..."
                    className="w-full h-11 pl-11 pr-3 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    aria-label="Universal Pan-India search"
                  />
                </div>

                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200/70 bg-slate-50/80 px-3 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:w-44"
                  aria-label="Filter by Indian state or union territory"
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

                <Button
                  type="submit"
                  className="btn-glow h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 rounded-xl shadow-md shadow-indigo-600/20 shrink-0"
                >
                  Search Items
                </Button>
              </div>

              {/* Quick Suggestions & Scope Info */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
                <span className="text-slate-400">Try:</span>
                {["Black laptop bag", "Titan watch", "Metro wallet"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => quickSearch(term)}
                    className="rounded-full border border-slate-200 bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-700 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.form>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link href="/reports/lost">
                <Button
                  size="lg"
                  className="btn-glow bg-slate-950 hover:bg-slate-800 text-white font-semibold px-8 rounded-2xl shadow-md h-12"
                >
                  I Lost Something
                </Button>
              </Link>
              <Link href="/reports/found">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-semibold px-8 rounded-2xl border-slate-200 bg-white hover:bg-slate-50 text-slate-800 h-12 shadow-sm"
                >
                  I Found Something
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* =================================================================
              INTERACTIVE PLATFORM WORKBENCH PREVIEW (Linear / Stripe Style)
              ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE_PREMIUM }}
            className="mt-16 mx-auto max-w-5xl"
          >
            <div className="rounded-3xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-200/70 overflow-hidden backdrop-blur">
              {/* Browser / App Window Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Interactive Platform Blueprint
                  </span>
                </div>

                {/* Portal / Module Tabs */}
                <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/60 p-1">
                  {(
                    [
                      { id: "ai", label: "AI Discovery", icon: Sparkles },
                      { id: "lostpath", label: "LOSTPATH", icon: Compass },
                      { id: "trust", label: "VASTUU Trust", icon: ShieldCheck },
                      { id: "admin", label: "Command Centre", icon: ShieldAlert },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = previewTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPreviewTab(tab.id)}
                        className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active ? "text-indigo-700" : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-preview-pill"
                            className="absolute inset-0 rounded-lg bg-white shadow-sm"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Area */}
              <div className="p-6 sm:p-8 min-h-[260px] flex items-center">
                <AnimatePresence mode="wait">
                  {previewTab === "ai" && (
                    <motion.div
                      key="ai"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-center"
                    >
                      <div className="md:col-span-5 space-y-3 text-left">
                        <Badge variant="panIndia">Cross-State Matching</Badge>
                        <h3 className="text-xl font-bold text-slate-900">
                          Hyderabad Lost → Bengaluru Found
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Geographic distance informs ranking without eliminating cross-city matches.
                          Explainable signals evaluate text, brand, color, and transit timing.
                        </p>
                      </div>
                      <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-red-200/80 bg-red-50/40 p-4 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-red-600 uppercase">
                              Lost Report
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">HYD · Nov 25</span>
                          </div>
                          <p className="text-sm font-bold text-slate-900">
                            Black Lenovo Laptop Bag
                          </p>
                          <p className="text-xs text-slate-500">
                            Rajiv Gandhi Intl Airport, Telangana
                          </p>
                        </div>

                        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-emerald-700 uppercase">
                              Found Match
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">BLR · Nov 26</span>
                          </div>
                          <p className="text-sm font-bold text-slate-900">
                            Dark Laptop Backpack
                          </p>
                          <p className="text-xs text-slate-500">
                            Kempegowda Intl Airport, Karnataka
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {previewTab === "lostpath" && (
                    <motion.div
                      key="lostpath"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-center"
                    >
                      <div className="md:col-span-5 space-y-3 text-left">
                        <Badge variant="default">Phase 9 · Route Geometry</Badge>
                        <h3 className="text-xl font-bold text-slate-900">
                          Search Along Your Entire Travel Corridor
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Rather than guessing one city, LOSTPATH queries actual PostGIS route
                          corridors across intermediate railway junctions, flights, and highways.
                        </p>
                      </div>
                      <div className="md:col-span-7 space-y-2.5">
                        {[
                          { Icon: Train, title: "Vande Bharat Express", path: "New Delhi → Kanpur → Prayagraj → Varanasi" },
                          { Icon: Plane, title: "Domestic Flight Corridor", path: "Mumbai (BOM) → Chennai (MAA)" },
                          { Icon: Bus, title: "National Highway Corridor", path: "NH-44 Transit Buffer" },
                        ].map((row) => (
                          <div
                            key={row.title}
                            className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3"
                          >
                            <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                              <row.Icon className="h-4 w-4" />
                            </div>
                            <div className="text-left">
                              <p className="text-xs font-bold text-slate-900">{row.title}</p>
                              <p className="text-[11px] text-slate-500">{row.path}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {previewTab === "trust" && (
                    <motion.div
                      key="trust"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-center"
                    >
                      <div className="md:col-span-5 space-y-3 text-left">
                        <Badge variant="success">Zero-PII Architecture</Badge>
                        <h3 className="text-xl font-bold text-slate-900">
                          Double-Blind Verification & Safe Handover
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Public search displays only approximate vicinity. Ownership is verified via
                          private clues, encrypted S3 receipts, and human custodian approval.
                        </p>
                      </div>
                      <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                        {[
                          { Icon: Lock, title: "Private Evidence Vault", desc: "Short-lived signed URLs for receipts & serials" },
                          { Icon: FileCheck, title: "Human Approval Only", desc: "AI ranks matches; custodians confirm ownership" },
                          { Icon: ShieldCheck, title: "Masked Exact Location", desc: "Only approximate public area is searchable" },
                          { Icon: Activity, title: "Immutable Audit Logs", desc: "Every review & handover step is recorded" },
                        ].map((item) => (
                          <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1">
                            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs">
                              <item.Icon className="h-3.5 w-3.5 text-indigo-600" />
                              <span>{item.title}</span>
                            </div>
                            <p className="text-[11px] text-slate-500">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {previewTab === "admin" && (
                    <motion.div
                      key="admin"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-center"
                    >
                      <div className="md:col-span-5 space-y-3 text-left">
                        <Badge variant="destructive">Phase 10–11 Governance</Badge>
                        <h3 className="text-xl font-bold text-slate-900">
                          Command Centre & FINDNET Portal
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Dedicated server-authorized portals for platform moderators, airports,
                          railways, universities, and hotel lost-property desks.
                        </p>
                      </div>
                      <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1">
                          <User className="h-4 w-4 text-indigo-600" />
                          <p className="text-xs font-bold text-slate-900">User Portal</p>
                          <p className="text-[11px] text-slate-500">Reports, saved searches & claims</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1">
                          <Building2 className="h-4 w-4 text-indigo-600" />
                          <p className="text-xs font-bold text-slate-900">FINDNET Staff</p>
                          <p className="text-[11px] text-slate-500">Verified desk intake & handovers</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1">
                          <ShieldAlert className="h-4 w-4 text-amber-600" />
                          <p className="text-xs font-bold text-slate-900">Admin Console</p>
                          <p className="text-[11px] text-slate-500">Moderation, audit logs & health</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: EXPLORE BY CATEGORY (With Real Icons)
          ===================================================================== */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Item Registry
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Browse Across All Item Categories
            </h2>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {ITEM_CATEGORIES.map((cat) => {
              const IconComp = CATEGORY_ICONS[cat.icon] || HelpCircle;
              return (
                <StaggerItem key={cat.id}>
                  <Link href={`/explore?category=${cat.id}`}>
                    <div className="card-shimmer group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100/50">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors line-clamp-1">
                        {cat.label}
                      </span>
                      <span className="text-[11px] text-slate-400 mt-0.5">
                        Explore reports →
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
          SECTION 3: HOW VASTUU WORKS (4-STEP PIPELINE)
          ===================================================================== */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              How VASTUU Works
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
              Four Steps from Loss to Verified Recovery
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Designed for speed when discovering and rigor when verifying ownership.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                n: "01",
                title: "Report or Search",
                body: "Submit a lost/found report or search across all 28 states & 8 UTs. Public views show approximate vicinity only.",
                icon: Search,
              },
              {
                n: "02",
                title: "AI Discovery Match",
                body: "Multilingual text & visual embeddings compare item features, timestamps, brands, and transit routes.",
                icon: Sparkles,
              },
              {
                n: "03",
                title: "Double-Blind Claim",
                body: "Prove ownership with private identifying clues and encrypted receipts. Zero personal contact leaks.",
                icon: Lock,
              },
              {
                n: "04",
                title: "Safe Handover",
                body: "Complete return through a verified FINDNET institutional desk or public meeting point with full audit logs.",
                icon: CheckCircle2,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.n}>
                  <div className="card-shimmer group h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 hover:border-indigo-200 transition-all duration-300">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-4xl font-black text-slate-100 group-hover:text-indigo-100 transition-colors">
                        {step.n}
                      </span>
                      <div className="h-11 w-11 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-bold text-slate-950 text-base mb-2">{step.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{step.body}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: AI-ASSISTED DISCOVERY SPOTLIGHT
          ===================================================================== */}
      <section className="py-24 bg-[#070B19] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-[360px] w-[360px] rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <FadeIn className="space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                AI Discovery Engine
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Multilingual. Visual. Explainable.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Two people rarely describe the same item identically. VASTUU connects
                &quot;black laptop bag at Hyderabad airport&quot; with &quot;dark backpack found
                at Bengaluru airport&quot; using multimodal similarity rather than rigid exact keywords.
              </p>

              <ul className="space-y-3.5 pt-1 text-sm">
                {[
                  {
                    label: "BGE-M3 Multilingual Semantic Search",
                    sub: "Cross-language retrieval across English, Hindi, Telugu & regional scripts",
                  },
                  {
                    label: "OpenCLIP Visual Similarity",
                    sub: "Compare product silhouettes, colors & logos directly from photographs",
                  },
                  {
                    label: "Transparent Signal Breakdown",
                    sub: "AI score indicates ranking priority—never proof of ownership",
                  },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">{item.label}</span>
                      <span className="text-slate-400 text-xs">{item.sub}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link href="/how-it-works">
                  <Button
                    variant="outline"
                    className="border-slate-700 bg-slate-900/60 text-white hover:bg-slate-800 hover:text-white gap-2 rounded-xl"
                  >
                    <span>Explore AI Architecture</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-7 shadow-2xl"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Sparkles className="h-4 w-4 text-indigo-400" />
                    <span>Illustrative Match Breakdown</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 text-emerald-400 text-[11px] font-bold px-3 py-1 border border-emerald-500/30">
                    Candidate Pair
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-5">
                  <div className="rounded-2xl bg-red-500/10 border border-red-500/20 p-3.5 space-y-1">
                    <span className="text-red-400 font-bold uppercase text-[10px]">
                      Lost · HYD Airport
                    </span>
                    <p className="font-bold text-white">Black Lenovo ThinkPad Bag</p>
                    <p className="text-slate-400">Reported Nov 25 · Electronics</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-3.5 space-y-1">
                    <span className="text-emerald-400 font-bold uppercase text-[10px]">
                      Found · BLR Airport
                    </span>
                    <p className="font-bold text-white">Dark Laptop Backpack</p>
                    <p className="text-slate-400">Found Nov 26 · Gate 14</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-indigo-500/10 border border-indigo-400/20 p-3.5 text-xs text-slate-300 leading-relaxed mb-5">
                  <span className="font-bold text-indigo-300">Why it surfaced: </span>
                  Semantic description overlap, matching Lenovo brand tag, compatible transit date window, and active HYD→BLR flight corridor.
                </div>

                {/* Animated Signal Bars */}
                <div className="grid grid-cols-5 gap-2 text-[11px]">
                  {[
                    { label: "Text", pct: 90 },
                    { label: "Visual", pct: 82 },
                    { label: "Brand", pct: 95 },
                    { label: "Date", pct: 78 },
                    { label: "Corridor", pct: 88 },
                  ].map((s) => (
                    <div key={s.label} className="text-center space-y-1.5">
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: EASE_PREMIUM }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-orange-400 rounded-full"
                        />
                      </div>
                      <span className="text-slate-400 block">{s.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: LOSTPATH JOURNEY DISCOVERY
          ===================================================================== */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <FadeIn className="order-2 lg:order-1">
              <div className="rounded-3xl border border-slate-200 bg-slate-950 text-white p-7 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-indigo-400" />
                    <span className="font-bold text-sm">LOSTPATH Corridor Search</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">PostGIS Route Buffer</span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      Icon: Train,
                      title: "Vande Bharat Express Corridor",
                      sub: "New Delhi → Kanpur → Prayagraj → Varanasi",
                    },
                    {
                      Icon: Plane,
                      title: "Flight Transit Baggage Corridor",
                      sub: "Mumbai (BOM) → Chennai (MAA)",
                    },
                    {
                      Icon: Bus,
                      title: "National Highway Road Corridors",
                      sub: "NH-44 Intercity Travel & Rest Stop Buffers",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5"
                    >
                      <div className="h-9 w-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
                        <item.Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-slate-400">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-slate-500 pt-1">
                  Uses actual route geometry and intermediate stops—never a misleading straight-line distance.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="order-1 lg:order-2 space-y-5">
              <Badge variant="panIndia" className="gap-1.5 py-1 px-3">
                <Compass className="h-3.5 w-3.5" />
                <span>LOSTPATH</span>
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
                Lost an Item During Travel? Search Along the Entire Route.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                When you misplace a bag on a train, flight, or highway bus, you rarely know the exact pin code. LOSTPATH queries reports along your entire origin-to-destination route corridor.
              </p>
              <div>
                <Link href="/how-it-works#lostpath">
                  <Button className="bg-slate-950 hover:bg-slate-800 text-white font-semibold rounded-2xl px-6">
                    Explore LOSTPATH Methodology →
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: FINDNET INSTITUTIONAL NETWORK
          ===================================================================== */}
      <section className="py-24 bg-slate-50/70 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              FINDNET Network
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
              Verified Organization Integration
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Connecting airports, railway stations, metro lines, universities, hotels, and malls.
              Unverified organizations are never displayed as verified.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Plane,
                title: "Airports & Aviation Hubs",
                desc: "Synchronize terminal lost-property offices across Indian domestic and international airports.",
              },
              {
                Icon: Train,
                title: "Railways & Metro Transit",
                desc: "Index belongings deposited at station superintendent rooms and metro customer care desks.",
              },
              {
                Icon: Building2,
                title: "Universities, Hotels & Malls",
                desc: "Centralized institutional dashboards with role-scoped staff permissions and claim queues.",
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <div className="card-shimmer group h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-xl hover:shadow-indigo-100/40 hover:border-indigo-200 transition-all duration-300">
                  <div className="mb-4 h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors flex items-center justify-center">
                    <card.Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 text-center">
            <Link href="/about">
              <Button variant="outline" className="border-slate-200 bg-white rounded-2xl font-semibold">
                Learn About FINDNET Onboarding →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: VASTUU TRUST & SECURITY
          ===================================================================== */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-[2.25rem] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-8 sm:p-14 shadow-2xl relative overflow-hidden">
              <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />

              <div className="relative max-w-2xl space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Security by Architecture
                </span>
                <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                  VASTUU Trust: Zero-PII Policy & Double-Blind Verification
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  We never expose personal phone numbers, home addresses, identity numbers, or exact sensitive locations publicly. Claim verification is private, audited, and human-approved.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-200">
                  {[
                    "Double-blind private ownership questions",
                    "Encrypted S3 evidence with signed expiring URLs",
                    "AI assists discovery—never approves ownership alone",
                    "Immutable audit logs on all state transitions",
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <Link href="/safety">
                    <Button className="bg-white text-slate-950 hover:bg-slate-100 font-bold rounded-2xl px-6">
                      Read Full Safety Policy
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: INTERACTIVE FAQ ACCORDION
          ===================================================================== */}
      <section className="py-24 bg-slate-50/70 border-t border-slate-200/70">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">FAQ</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-shadow hover:shadow"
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
                        transition={{ duration: 0.28, ease: EASE_PREMIUM }}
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
          SECTION 9: BRAND CENTERPIECE & FINAL CTA
          ===================================================================== */}
      <section className="py-24 bg-white border-t border-slate-100">
        <FadeIn className="mx-auto max-w-2xl px-4 text-center space-y-6">
          <div className="flex justify-center">
            <Logo variant="stacked" size="md" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
            Ready to Search Across India?
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Explore active listings nationwide or review how VASTUU safeguards every step of recovery.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link href="/explore">
              <Button
                size="lg"
                className="btn-glow bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 rounded-2xl shadow-md shadow-indigo-600/20"
              >
                Search Items
              </Button>
            </Link>
            <Link href="/reports/lost">
              <Button
                size="lg"
                variant="outline"
                className="font-semibold px-8 rounded-2xl border-slate-200"
              >
                I Lost Something
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
