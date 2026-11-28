"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  ChevronUp,
  FileText,
  Smartphone,
  Eye,
  Lock,
  Globe,
  HelpCircle,
  Clock,
  Layers,
  ArrowUpRight,
  Plane,
  Train,
  Bus,
  Car
} from "lucide-react";
import { CORE_MODULES, INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedState) params.set("state", selectedState);
    router.push(`/explore?${params.toString()}`);
  };

  const faqs = [
    {
      q: "Does VASTUU work across all Indian states and cities?",
      a: "Yes. VASTUU is designed as a single, unified national network covering all 28 states and 8 Union Territories. A lost report in Hyderabad is eligible for cross-state matching with found items in Delhi, Bengaluru, Mumbai, or anywhere in India. Distance influences ranking, but never eliminates eligible cross-city matches.",
    },
    {
      q: "How does the AI discovery and matching work?",
      a: "VASTUU leverages multilingual semantic text embeddings (BGE-M3) and visual multimodal embeddings (OpenCLIP). When you search or report an item, the engine compares item categories, brands, physical attributes, colors, time frames, and geographic transit corridors, generating an explainable match score.",
    },
    {
      q: "What is LOSTPATH and how does journey discovery work?",
      a: "LOSTPATH allows commuters and travelers to search along transit corridors: trains, flights, national highways, and intercity buses. Instead of searching just one city, LOSTPATH evaluates the entire journey corridor from origin to destination.",
    },
    {
      q: "How do you protect my privacy and personal details?",
      a: "We operate a strict Zero-PII public policy. Exact sensitive locations, contact phone numbers, serial numbers, and ownership proof are never displayed publicly. Ownership is verified via private double-blind questions and authenticated claim workflows.",
    },
    {
      q: "What is FINDNET?",
      a: "FINDNET is our institutional network integrating airports, railway stations, metro lines, universities, malls, and hotels. Items turned into lost property offices at verified hubs are indexed directly into the national discovery grid.",
    },
    {
      q: "Are the features currently available in this phase?",
      a: "We are developing VASTUU strictly phase-by-phase. Phase 1 established the technical architecture and data foundation. Phase 2 delivers the public discovery experience and exploration interface. Reporting workflows, authentication, and AI services are introduced in subsequent approved phases.",
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 subtle-grid pointer-events-none -z-10" />

      {/* =========================================================================
          SECTION 1 & 2: HERO & NATIONAL COVERAGE
          ========================================================================= */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* National Scope Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-4 py-1.5 text-xs font-medium text-indigo-800 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Pan-India Coverage across 28 States & 8 Union Territories</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl font-sans leading-tight">
              Lost something? <br />
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-900 bg-clip-text text-transparent">
                Let&apos;s help you find it.
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-lg text-slate-600 sm:text-xl leading-relaxed">
              One India. One Network. Every Lost Item Deserves a Way Back. <br className="hidden sm:inline" />
              Discover and recover belongings across cities, transit hubs, and institutions nationwide.
            </p>

            {/* =========================================================================
                SECTION 3 & 4: UNIVERSAL SEARCH & SEARCH ACTION
                ========================================================================= */}
            <div className="mx-auto max-w-2xl pt-4">
              <form onSubmit={handleSearchSubmit} className="space-y-3">
                <div className="relative flex flex-col sm:flex-row items-stretch rounded-2xl border-2 border-slate-200 bg-white p-2 shadow-lg shadow-indigo-100/50 transition-all focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-100 gap-2">
                  <div className="relative flex-1 flex items-center">
                    <Search className="ml-3 h-5 w-5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g. Black laptop bag at Hyderabad airport, or Titan watch in Mumbai"
                      className="w-full border-none bg-transparent px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      aria-label="Search lost and found items"
                    />
                  </div>

                  {/* Optional Region Select */}
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-600 shrink-0"
                    aria-label="Filter by region"
                  >
                    <option value="">All India (Default)</option>
                    <optgroup label="States">
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state}>
                          {state}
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

                  <Button type="submit" className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm font-medium py-2.5 px-6">
                    Search Items
                  </Button>
                </div>
              </form>

              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 px-2">
                <span>Default scope: <strong>All India</strong> (Never restricted to one city)</span>
                <Link href="/explore" className="text-indigo-600 hover:underline font-medium">
                  Advanced Filters →
                </Link>
              </div>
            </div>

            {/* =========================================================================
                SECTION 5: PRIMARY ACTIONS (I LOST / I FOUND)
                ========================================================================= */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link href="/reports/lost">
                <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white shadow-md font-medium px-8">
                  I Lost Something
                </Button>
              </Link>
              <Link href="/reports/found">
                <Button size="lg" variant="outline" className="border-slate-300 hover:bg-slate-100 font-medium px-8">
                  I Found Something
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: HOW VASTUU WORKS
          ========================================================================= */}
      <section className="py-20 border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="panIndia" className="mb-3">
              Lifecycle of Recovery
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              How VASTUU Connects Lost Belongings
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A four-step transparent recovery loop built on intelligent search, privacy-first evidence verification, and safe handovers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 hover:bg-white hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-sm">
                  01
                </span>
                <span className="text-xs font-mono text-slate-400">REPORT</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Report or Search</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Submit an item report or run a universal search across 28 states & 8 UTs. Approximate locations only—private clues stay confidential.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 hover:bg-white hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-sm">
                  02
                </span>
                <span className="text-xs font-mono text-slate-400">DISCOVER</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI Multimodal Match</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our models analyze item characteristics, brands, timestamps, and transit corridors, surfacing explainable candidate pairs.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 hover:bg-white hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-sm">
                  03
                </span>
                <span className="text-xs font-mono text-slate-400">VERIFY</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Double-Blind Claim</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Claimants provide distinctive identifying marks, engravings, or purchase receipts. Human custodians review privately.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 hover:bg-white hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-sm">
                  04
                </span>
                <span className="text-xs font-mono text-slate-400">RECOVER</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Secure Handover</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Coordinate safe handovers via verified FINDNET institutional desks or protected in-person exchanges with full audit trails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: AI-ASSISTED DISCOVERY
          ========================================================================= */}
      <section className="py-20 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="default" className="gap-1.5 py-1 px-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Discovery Engine</span>
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Semantic Text & Multimodal Visual Discovery
              </h2>
              <p className="text-slate-600 leading-relaxed">
                People describe items differently. A user reporting a &quot;black laptop backpack lost at Rajiv Gandhi Airport&quot; should match a found report for &quot;dark office travel bag at Kempegowda Airport&quot;.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Multilingual Understanding (BGE-M3)</h4>
                    <p className="text-xs text-slate-600">Cross-language semantic matching across Indian languages.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Visual Similarity (OpenCLIP)</h4>
                    <p className="text-xs text-slate-600">Compare photograph silhouettes, patterns, and logos.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Explainable Match Breakdown</h4>
                    <p className="text-xs text-slate-600">Match score is an indicator, not proof—every signal is transparently explained.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Link href="/how-it-works">
                  <Button variant="outline" className="gap-2 border-slate-300">
                    <span>Learn About AI Matching Architecture</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Match Card Simulation */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-slate-800">Match Candidate Simulation</span>
                </div>
                <Badge variant="success">88% Compatibility</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                  <span className="text-[10px] font-semibold text-indigo-600 uppercase">Lost Report #1029</span>
                  <p className="font-semibold text-slate-900">Black Lenovo ThinkPad Bag</p>
                  <p className="text-slate-500">Reported at: Hyderabad RGIA</p>
                </div>
                <div className="rounded-xl bg-indigo-50/50 p-3 space-y-1">
                  <span className="text-[10px] font-semibold text-emerald-600 uppercase">Found Report #8841</span>
                  <p className="font-semibold text-slate-900">Dark Laptop Backpack</p>
                  <p className="text-slate-500">Found at: Bengaluru Airport</p>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-indigo-950">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Explainable Match Signals</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  High semantic overlap on item description, compatible transit flight corridor (HYD → BLR), matching brand and colorway.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: LOSTPATH JOURNEY DISCOVERY
          ========================================================================= */}
      <section className="py-20 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-2xl border border-slate-200 bg-slate-900 text-white p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-indigo-400" />
                  <span className="font-bold text-sm tracking-wide">LOSTPATH Transit Corridor</span>
                </div>
                <span className="text-xs font-mono text-slate-400">PostGIS Geometry</span>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-slate-800 flex items-center justify-center text-indigo-400">
                    <Train className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-200">Vande Bharat Express Corridor</p>
                    <p className="text-slate-400">New Delhi → Kanpur → Prayagraj → Varanasi</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-slate-800 flex items-center justify-center text-indigo-400">
                    <Plane className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-200">Flight Transit Baggage Match</p>
                    <p className="text-slate-400">Mumbai (BOM) → Chennai (MAA)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-slate-800 flex items-center justify-center text-indigo-400">
                    <Bus className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-200">National Highway Road Corridors</p>
                    <p className="text-slate-400">NH 44 (Kashmir to Kanyakumari Travel Buffers)</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                Corridor queries evaluate actual transit paths and intermediate stops rather than straight-line Euclidean distance.
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <Badge variant="panIndia" className="gap-1.5 py-1 px-3">
                <Compass className="h-3.5 w-3.5" />
                <span>LOSTPATH Journey Search</span>
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Lost an Item During Travel? Search Along the Entire Route.
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Items lost during transit often go missing at an unknown point between cities. LOSTPATH allows you to search along your entire travel corridor—whether by flight, railway, intercity bus, or highway.
              </p>
              <div className="pt-2">
                <Link href="/how-it-works">
                  <Button className="bg-slate-900 hover:bg-slate-800 text-white font-medium">
                    Explore LOSTPATH Route Discovery
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: FINDNET INSTITUTIONS
          ========================================================================= */}
      <section className="py-20 bg-slate-50/50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="default" className="mb-3">
              Institutional Integration
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              FINDNET: Verified Organization Network
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Integrating verified organizations into India&apos;s unified lost and found registry. Unverified partners are never presented as verified.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Plane className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Airports & Metro Hubs</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect terminal lost property desks across metro cities, syncing found luggage, gadgets, and IDs into the national index.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Universities & Colleges</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Campus-wide recovery systems for students and faculty. Centralize departmental found items into one institutional dashboard.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Train className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Railways & Transit Authorities</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Facilitating item recovery across Indian Railways stations, coach depots, and state road transport terminals.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/about">
              <Button variant="outline" className="border-slate-300">
                Learn How Organizations Partner with FINDNET →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: SAFETY, TRUST & ZERO-PII
          ========================================================================= */}
      <section className="py-20 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-3xl space-y-6">
              <Badge variant="outline" className="text-emerald-400 border-emerald-400/40">
                Security by Architecture
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                VASTUU Trust: Zero-PII Public Policy & Double-Blind Verification
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Your personal privacy and safety are paramount. We never expose phone numbers, home addresses, government ID numbers, or exact sensitive locations publicly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Double-blind ownership verification questions</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Private evidence files in encrypted S3 with expiring URLs</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>AI assists discovery but never decides ownership</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Full audit log tracking for every handover</span>
                </div>
              </div>

              <div className="pt-4">
                <Link href="/safety">
                  <Button className="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-6">
                    Read Our Safety & Verification Policy
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 11: FREQUENTLY ASKED QUESTIONS (FAQ)
          ========================================================================= */}
      <section className="py-20 border-t border-slate-200 bg-slate-50/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Clear, transparent answers about the VASTUU platform and our nationwide network.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isExpanded = expandedFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isExpanded ? null : index)}
                    className="flex w-full items-center justify-between text-left font-semibold text-slate-900 text-sm sm:text-base"
                    aria-expanded={isExpanded}
                  >
                    <span>{faq.q}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-indigo-600 shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 12: CALL TO ACTION
          ========================================================================= */}
      <section className="py-16 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Ready to Search or Report an Item?
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            Every lost item deserves a way back. Search our nationwide registry or submit a report in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/explore">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-8">
                Search Items Nationwide
              </Button>
            </Link>
            <Link href="/reports/lost">
              <Button size="lg" variant="outline" className="border-slate-300 font-medium px-8">
                Report a Lost Item
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
