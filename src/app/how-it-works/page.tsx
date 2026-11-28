"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerGrid, StaggerItem, EASE_PREMIUM } from "@/components/common/motion-primitives";
import {
  Compass,
  Sparkles,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Train,
  Plane,
  Bus,
  ArrowRight,
  FileEdit,
  Search,
  UserCheck,
  Handshake,
  Lock,
  AlertTriangle,
  Zap,
} from "lucide-react";

const MATCHING_WEIGHTS = [
  { label: "Text Semantic Similarity (BGE-M3)", pct: 30, color: "from-indigo-500 to-indigo-400" },
  { label: "Visual Feature Similarity (OpenCLIP)", pct: 25, color: "from-violet-500 to-violet-400" },
  { label: "Category & Brand Compatibility", pct: 20, color: "from-blue-500 to-blue-400" },
  { label: "Date & Timeline Compatibility", pct: 15, color: "from-orange-500 to-orange-400" },
  { label: "Geographic & Route Corridor", pct: 10, color: "from-emerald-500 to-emerald-400" },
];

const STEPS = [
  {
    step: "01",
    icon: FileEdit,
    title: "Report",
    desc: "Submit a detailed lost or found report in under 3 minutes. Item details, location, transit route, and optional secret verification clues.",
    color: "indigo",
    highlight: "5-step guided form",
  },
  {
    step: "02",
    icon: Search,
    title: "Discover",
    desc: "AI scans the entire Pan-India registry instantly. Semantic text, visual similarity, and route-corridor matching find candidates automatically.",
    color: "violet",
    highlight: "AI-powered matching",
  },
  {
    step: "03",
    icon: UserCheck,
    title: "Verify",
    desc: "Double-blind verification questions confirm ownership without exposing private details. Finders pose private challenges. Claimants respond.",
    color: "blue",
    highlight: "Privacy-first trust",
  },
  {
    step: "04",
    icon: Handshake,
    title: "Reunite",
    desc: "Coordinate safe handover via FINDNET-verified desks, in-person meetup at public locations, or institutional custody transfer.",
    color: "emerald",
    highlight: "Safe & audited",
  },
];

const TRANSIT_MODES = [
  { Icon: Plane, title: "Flight Routes", desc: "Origin, layover, and arrival terminal matching for baggage and cabin items. Covers all major Indian airports." },
  { Icon: Train, title: "Railway Journeys", desc: "Corridor buffers spanning Indian Railways junctions and intermediate stops across all zones." },
  { Icon: Bus, title: "Intercity Buses", desc: "State transport and highway coach stop corridors between districts and cities." },
  { Icon: MapPin, title: "National Highways", desc: "Road journey corridors along expressways, toll plazas, and highway rest stops." },
];

const TRUST_PILLARS = [
  {
    icon: Lock,
    title: "Double-Blind Questions",
    desc: "Finders or institutions pose private verification prompts such as an engraving, lockscreen pattern, or distinctive mark. Answers stay confidential.",
    badge: "Privacy-first",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted Evidence Vault",
    desc: "Purchase receipts, IMEI logs, or warranties reside in private storage accessed only via short-lived signed URLs — never publicly exposed.",
    badge: "Zero-PII",
  },
  {
    icon: CheckCircle2,
    title: "Audited Safe Handover",
    desc: "Recovery records capture handover type, timestamp, and authorized confirmation from both parties before closing a report permanently.",
    badge: "Fully audited",
  },
  {
    icon: AlertTriangle,
    title: "Scam Prevention",
    desc: "No real contact info is ever exchanged publicly. All communication flows through the VASTUU platform with moderation and dispute resolution.",
    badge: "Anti-fraud",
  },
];

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "ai" | "trust">("overview");

  return (
    <div className="min-h-screen bg-white overflow-hidden">

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-gradient-to-b from-indigo-100/60 via-violet-50/40 to-transparent blur-3xl" />
          <div className="absolute top-20 right-10 h-80 w-80 rounded-full bg-orange-100/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="panIndia" className="text-sm px-4 py-1.5">Architecture Guide</Badge>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 leading-none">
              How{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                VASTUU
              </span>{" "}
              Works
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              A transparent breakdown of our nationwide discovery grid, multimodal AI matching,
              LOSTPATH corridor search, and double-blind ownership verification.
            </p>
          </FadeIn>

          {/* Tab nav */}
          <FadeIn delay={0.15} className="mt-12 flex justify-center">
            <div className="inline-flex bg-slate-100 rounded-2xl p-1.5 gap-1">
              {[
                { key: "overview", label: "4-Step Process" },
                { key: "ai", label: "AI Matching" },
                { key: "trust", label: "Trust & Safety" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === tab.key
                      ? "bg-white shadow-sm text-indigo-700"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── OVERVIEW: 4-STEP PROCESS ───────────────────────────── */}
      {activeTab === "overview" && (
        <>
          <section className="pb-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              {/* Steps */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                {STEPS.map((s, i) => (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, ease: EASE_PREMIUM, duration: 0.5 }}
                    className="relative"
                  >
                    {/* Connector line */}
                    {i < STEPS.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-indigo-200 to-transparent z-0" style={{ width: "calc(100% - 2.5rem)", left: "calc(100% - 1.25rem)" }} />
                    )}
                    <div className="card-shimmer rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow relative z-10">
                      <div className="flex items-start justify-between">
                        <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
                          <s.icon className="h-6 w-6 text-indigo-600" />
                        </div>
                        <span className="text-4xl font-black text-slate-100">{s.step}</span>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-slate-900 mb-2">{s.title}</div>
                        <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                        <Zap className="h-3 w-3" />
                        {s.highlight}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* LOSTPATH section */}
              <FadeIn className="rounded-[2.5rem] bg-slate-950 text-white p-10 sm:p-14 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />

                <div className="relative space-y-8">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                      <Compass className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div>
                      <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30 text-xs">Route Intelligence</Badge>
                      <h2 className="text-3xl font-black text-white mt-1">LOSTPATH Corridor Search</h2>
                    </div>
                  </div>

                  <p className="text-slate-400 max-w-2xl leading-relaxed">
                    Instead of searching in a simple radius, LOSTPATH searches along actual transit
                    geometry — the corridors that people actually travel. A item lost on a Delhi–Mumbai
                    flight is searched along that actual air corridor, not a straight-line circle.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {TRANSIT_MODES.map((mode) => (
                      <div key={mode.title} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3 hover:border-indigo-700/50 transition-colors">
                        <div className="h-9 w-9 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                          <mode.Icon className="h-4 w-4 text-indigo-400" />
                        </div>
                        <div className="font-bold text-white text-sm">{mode.title}</div>
                        <p className="text-slate-400 text-xs leading-relaxed">{mode.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>
        </>
      )}

      {/* ── AI MATCHING TAB ────────────────────────────────────── */}
      {activeTab === "ai" && (
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

              <FadeIn className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                    <h2 className="text-3xl font-black text-slate-950">Multimodal AI Matching Engine</h2>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    New reports trigger an asynchronous background matching job without slowing down
                    submission. Five signal types are combined into a single explainable score.
                  </p>
                </div>

                <div className="space-y-5">
                  {[
                    { title: "Multilingual Embeddings (BGE-M3)", desc: "Cross-language semantic retrieval across English, Hindi, Telugu, Tamil, and all major Indian languages simultaneously." },
                    { title: "Visual Vectors (OpenCLIP)", desc: "Compares uploaded photographs by colorways, silhouettes, distinctive hardware, brand markings, and wear patterns." },
                    { title: "Missing-Signal Renormalization", desc: "If a report has no photograph, the available weights dynamically renormalize instead of penalizing the report." },
                    { title: "Route-Corridor Proximity", desc: "Items lost and found within the same transit corridor are scored higher even if geographically distant." },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">{item.title}</div>
                        <div className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-950">
                  <div className="flex gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                    <div>
                      <strong>Important Principle:</strong> An AI similarity score is a discovery
                      ranking indicator — never proof of ownership. Human verification via double-blind
                      questions is always mandatory before any handover.
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="rounded-3xl border border-slate-200 bg-slate-950 text-white p-8 space-y-6 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <span className="text-sm font-mono text-slate-400">MULTIMODAL_RANKING_SIGNALS</span>
                    <span className="text-xs text-emerald-400 font-semibold">● Explainable</span>
                  </div>
                  <div className="space-y-5">
                    {MATCHING_WEIGHTS.map((w) => (
                      <div key={w.label} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">{w.label}</span>
                          <span className="font-mono font-bold text-indigo-400">{w.pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${w.pct * 3.2}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: EASE_PREMIUM }}
                            className={`h-full rounded-full bg-gradient-to-r ${w.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800 space-y-3">
                    <div className="text-xs text-slate-500 font-mono">EXAMPLE_MATCH_RESULT</div>
                    <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-xs text-slate-400">Lost Black Backpack · Hyderabad</span>
                        <span className="text-xs font-bold text-emerald-400">94% match</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-slate-400">Found Dark Bag · Secunderabad</span>
                        <span className="text-xs text-indigo-400">Possible candidate</span>
                      </div>
                      <div className="text-xs text-slate-500">Route overlap: Musi Corridor · Same date range</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      )}

      {/* ── TRUST & SAFETY TAB ─────────────────────────────────── */}
      {activeTab === "trust" && (
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <FadeIn className="text-center space-y-3 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950">Trust & Verification System</h2>
              <p className="text-slate-600 leading-relaxed">
                Multiple layered verification steps ensure ownership is confirmed before any handover,
                while preventing scams and protecting everyone involved.
              </p>
            </FadeIn>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TRUST_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div className="card-shimmer h-full rounded-3xl border border-slate-200 bg-white p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
                        <pillar.icon className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-slate-900">{pillar.title}</h3>
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">{pillar.badge}</span>
                        </div>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">{pillar.desc}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            {/* Verification flow */}
            <FadeIn>
              <div className="rounded-[2.5rem] bg-slate-950 text-white p-10 space-y-8 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
                <h3 className="text-2xl font-black text-white relative">Verification Flow</h3>
                <div className="relative grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  {[
                    { label: "Match\nDetected", icon: Sparkles },
                    { label: "Claimant\nNotified", icon: CheckCircle2 },
                    { label: "Secret\nChallenge", icon: Lock },
                    { label: "Identity\nVerification", icon: UserCheck },
                    { label: "Safe\nHandover", icon: Handshake },
                  ].map((step, i) => (
                    <React.Fragment key={step.label}>
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div className="h-12 w-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                          <step.icon className="h-5 w-5 text-emerald-400" />
                        </div>
                        <span className="text-xs text-slate-400 whitespace-pre-line leading-tight font-medium">{step.label}</span>
                      </div>
                      {i < 4 && (
                        <div className="hidden md:flex items-center justify-center">
                          <ArrowRight className="h-4 w-4 text-slate-600" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── CLOSING CTA ──────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950">
              Ready to Find What You&apos;ve Lost?
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto mt-3">
              Join India&apos;s most trusted lost and found platform. Report in minutes,
              discover with AI, reunite safely.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Link href="/reports/lost">
                <Button size="lg" className="btn-glow bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl px-8 font-semibold">
                  Report Lost Item <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="rounded-2xl px-8 font-semibold border-slate-300">
                  Explore Found Items
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}
