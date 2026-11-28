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
    a: "Yes. VASTUU operates as one unified national network across all 28 states and 8 Union Territories. Reports from different states remain eligible for matching—geographic distance ranks results rather than excluding cross-city discoveries.",
  },
  {
    q: "How does AI-assisted discovery work?",
    a: "VASTUU uses multilingual semantic text embeddings and visual similarity models to compare descriptions, photos, categories, brands, colors, dates, and travel corridors—giving you explainable match rankings rather than rigid keyword filtering.",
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (query.trim()) p.set("q", query.trim());
    if (region) p.set("state", region);
    router.push(`/explore?${p.toString()}`);
  };

  return (
    <div className="bg-white overflow-x-hidden">
      {/* =====================================================================
          HERO SECTION — Clean, Calm, Spacious, High-Craft
          ===================================================================== */}
      <section className="relative hero-surface pt-20 pb-24 sm:pt-28 sm:pb-32 border-b border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Coverage Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm mb-8"
          >
            <span className="pulse-ring h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            <span>Pan-India Network · 28 States & 8 Union Territories</span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_PREMIUM }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1]"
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
            className="mt-6 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            One India. One Network. Every Lost Item Deserves a Way Back.
            Search across cities, airports, railway hubs, and institutions nationwide.
          </motion.p>

          {/* Universal Pan-India Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_PREMIUM }}
            onSubmit={handleSearch}
            className="mt-10 mx-auto max-w-2xl"
          >
            <div className="search-halo flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_8px_30px_rgb(15,23,42,0.06)] transition-all duration-200">
              <div className="relative flex flex-1 items-center min-w-0">
                <Search className="ml-3 h-4 w-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search lost or found items across India..."
                  className="w-full h-11 px-3 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  aria-label="Search lost and found items"
                />
              </div>

              <div className="hidden sm:block h-6 w-px bg-slate-200 shrink-0" />

              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="h-11 rounded-xl bg-transparent px-3 text-xs font-medium text-slate-600 hover:text-slate-900 focus:outline-none sm:w-36 shrink-0 cursor-pointer"
                aria-label="Filter by Indian region"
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

              <Button type="submit" size="lg" className="h-11 px-6 rounded-xl shrink-0">
                <span>Search Items</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </motion.form>

          {/* Crafted Dual Action Cards (Replacing generic flat buttons) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE_PREMIUM }}
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto"
          >
            <Link href="/reports/lost" className="block group">
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 p-4 text-left text-white border border-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_-6px_rgba(15,23,42,0.3)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_28px_-6px_rgba(15,23,42,0.38)] active:scale-[0.98]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/10 text-indigo-300 shrink-0">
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
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 text-left text-slate-900 border border-slate-200/90 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_8px_20px_-6px_rgba(15,23,42,0.06)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-slate-300 group-hover:shadow-[0_10px_24px_-6px_rgba(15,23,42,0.12)] active:scale-[0.98]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 shrink-0">
                    <HandHeart className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold tracking-tight">I Found Something</div>
                    <div className="text-xs text-slate-500">Help return it to owner</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-slate-900 shrink-0" />
              </div>
            </Link>
          </motion.div>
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
          HOW VASTUU WORKS
          ===================================================================== */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              How It Works
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Simple discovery. Verified recovery.
            </h2>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Report or Search",
                desc: "Submit a report or search all 28 states & 8 UTs without city locks. Only approximate locations appear publicly.",
                icon: Search,
              },
              {
                step: "02",
                title: "AI Discovery",
                desc: "Multilingual text and visual matching ranks compatible items across cities, timestamps, and travel routes.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Private Verification",
                desc: "Claimants verify ownership through double-blind identifying clues and private evidence—never exposed publicly.",
                icon: Lock,
              },
              {
                step: "04",
                title: "Safe Handover",
                desc: "Coordinate return via a verified FINDNET institutional desk or safe public spot with full audit logging.",
                icon: CheckCircle2,
              },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-md">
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
          AI DISCOVERY & LOSTPATH (Clean Architectural Blocks)
          ===================================================================== */}
      <section className="py-24 bg-[#070B19] text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* AI Discovery */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn className="space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Assisted Discovery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Intelligent matching across languages and cities.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Two people rarely describe the same item in identical words. VASTUU compares
                semantic meaning, uploaded photos, brands, colors, dates, and travel context to
                surface relevant candidates with clear explanations.
              </p>
              <div className="pt-2">
                <Link href="/how-it-works">
                  <Button variant="outline" className="border-slate-700 bg-slate-900 text-white hover:bg-slate-800 hover:text-white hover:border-slate-600">
                    <span>Explore AI Matching</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Explainable Ranking Signals
                </div>
                <div className="space-y-3 text-xs">
                  {[
                    { name: "Multilingual Text Semantics (BGE-M3)", detail: "English, Hindi, Telugu & more" },
                    { name: "Visual Feature Similarity (OpenCLIP)", detail: "Photo-to-photo matching" },
                    { name: "Attributes & Brand Compatibility", detail: "Category, brand, color & model" },
                    { name: "Date & Geographic Corridor", detail: "Distance ranks, never eliminates" },
                  ].map((sig) => (
                    <div
                      key={sig.name}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
                    >
                      <span className="font-medium text-slate-200">{sig.name}</span>
                      <span className="text-slate-400 text-[11px]">{sig.detail}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500">
                  AI similarity scores guide discovery—human custodians always verify ownership.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="border-t border-slate-800/80" />

          {/* LOSTPATH */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn className="order-2 lg:order-1">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Supported Transit Corridors
                </div>
                {[
                  { Icon: Plane, title: "Airports & Flight Routes", desc: "Origin, transit, and arrival terminal coverage" },
                  { Icon: Train, title: "Railways & Metro Lines", desc: "Corridor queries across intermediate stations" },
                  { Icon: Bus, title: "Intercity Buses & Highways", desc: "Route geometry along national travel corridors" },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
                  >
                    <div className="h-9 w-9 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
                      <row.Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">{row.title}</p>
                      <p className="text-[11px] text-slate-400">{row.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="order-1 lg:order-2 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-300">
                <Compass className="h-3.5 w-3.5" />
                LOSTPATH Journey Discovery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Lost during travel? Search along your entire route.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Items lost in transit rarely stay in one city. LOSTPATH evaluates your journey
                corridor from origin to destination using route geometry rather than straight-line guesses.
              </p>
              <div className="pt-2">
                <Link href="/how-it-works#lostpath">
                  <Button variant="outline" className="border-slate-700 bg-slate-900 text-white hover:bg-slate-800 hover:text-white hover:border-slate-600">
                    <span>Learn About LOSTPATH</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINDNET & VASTUU TRUST
          ===================================================================== */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          <FadeIn className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              FINDNET & Trust
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Built for Public Trust & Verified Institutions
            </h2>
            <p className="text-sm text-slate-500">
              Integrating airports, railways, campuses, and hospitality desks under strict Zero-PII privacy.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Building2,
                title: "FINDNET Organizations",
                desc: "Dedicated institutional desks for airports, railways, metros, universities, hotels, and malls. Verified status is strictly vetted.",
              },
              {
                Icon: ShieldCheck,
                title: "Double-Blind Verification",
                desc: "Private ownership clues and encrypted S3 evidence protect both finders and claimants—no phone numbers or addresses exposed.",
              },
              {
                Icon: MapPin,
                title: "Approximate Public Zones",
                desc: "Search results display safe general areas only, safeguarding exact coordinates until an authorized handover is approved.",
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
          CLEAN CLOSING CTA
          ===================================================================== */}
      <section className="py-24 bg-white">
        <FadeIn className="mx-auto max-w-2xl px-4 text-center space-y-6">
          <div className="flex justify-center">
            <Logo variant="stacked" size="md" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950">
            Ready to search or report across India?
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/explore">
              <Button size="lg">
                <span>Search Items</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <Link href="/reports/lost">
              <Button size="lg" variant="obsidian">
                <span>I Lost Something</span>
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
