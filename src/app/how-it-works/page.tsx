"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
} from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="panIndia">Architecture Guide</Badge>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            How VASTUU Operates Across India
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            A transparent breakdown of our nationwide discovery grid, multimodal AI matching,
            LOSTPATH corridor search, and double-blind ownership verification.
          </p>
        </FadeIn>

        {/* 1. Pan-India Discovery */}
        <div className="space-y-8">
          <FadeIn className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-bold text-slate-950">1. Pan-India Discovery Principle</h2>
            <p className="text-sm text-slate-600 mt-1">
              All 28 states and 8 union territories connected in one unified registry.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "All-India Scope by Default",
                desc: "We never restrict searches to one city or campus. Travelers move between states daily with laptops, wallets, watches, and documents.",
              },
              {
                num: "02",
                title: "Distance Ranks, Never Excludes",
                desc: "Geographic distance acts as a ranking signal alongside item attributes, ensuring a report in Bengaluru still surfaces for a loss in Hyderabad.",
              },
              {
                num: "03",
                title: "Approximate Public Locations",
                desc: "Public listings expose only general vicinity (e.g., Terminal 1 Concourse). Exact sensitive details are safeguarded.",
              },
            ].map((item) => (
              <StaggerItem key={item.num}>
                <Card className="card-shimmer h-full border-slate-200">
                  <CardHeader>
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm mb-2">
                      {item.num}
                    </div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed pt-1">
                      {item.desc}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* 2. AI Multimodal Matching */}
        <div className="space-y-8">
          <FadeIn className="border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h2 className="text-2xl font-bold text-slate-950">2. Multimodal AI Matching Engine</h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Semantic text embeddings + visual similarity + explainable candidate ranking.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <FadeIn className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                New reports trigger an asynchronous background job without slowing down submission.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-1" />
                  <span>
                    <strong>Multilingual Embeddings (BGE-M3):</strong> Cross-language semantic retrieval across English, Hindi, Telugu, and regional Indian languages.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-1" />
                  <span>
                    <strong>Visual Vectors (OpenCLIP):</strong> Compares uploaded photos by colorways, silhouettes, and distinctive hardware.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-1" />
                  <span>
                    <strong>Missing-Signal Renormalization:</strong> If a report has no photograph, available weights dynamically renormalize instead of penalizing it.
                  </span>
                </li>
              </ul>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
                <strong>Important Principle:</strong> An AI similarity score is a discovery ranking indicator—never proof of ownership. Human verification is mandatory.
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-3xl border border-slate-200 bg-slate-950 text-white p-7 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
                  <span>MULTIMODAL_RANKING_SIGNALS</span>
                  <span>Explainable</span>
                </div>
                <div className="space-y-3 text-xs">
                  {[
                    { label: "Text Semantic Similarity (BGE-M3)", pct: 30 },
                    { label: "Visual Feature Similarity (OpenCLIP)", pct: 25 },
                    { label: "Category & Brand Compatibility", pct: 20 },
                    { label: "Date & Timeline Compatibility", pct: 15 },
                    { label: "Geographic & Route Corridor", pct: 10 },
                  ].map((w) => (
                    <div key={w.label} className="space-y-1.5">
                      <div className="flex justify-between text-slate-300">
                        <span>{w.label}</span>
                        <span className="font-mono text-indigo-400">{w.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${w.pct * 3}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-orange-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* 3. LOSTPATH */}
        <div id="lostpath" className="space-y-8 scroll-mt-24">
          <FadeIn className="border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-indigo-600" />
              <h2 className="text-2xl font-bold text-slate-950">3. LOSTPATH Route-Corridor Search</h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Search along actual transit geometry instead of misleading straight lines.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {[
              { Icon: Plane, title: "Flight Routes", desc: "Origin, layover, and arrival terminal matching for baggage & cabin items." },
              { Icon: Train, title: "Railway Journeys", desc: "Corridor buffers spanning Indian Railways junctions and intermediate stops." },
              { Icon: Bus, title: "Intercity Buses", desc: "State transport and highway coach stops between districts." },
              { Icon: MapPin, title: "National Highways", desc: "Road journey corridors along expressways and rest plazas." },
            ].map((mode) => (
              <StaggerItem key={mode.title}>
                <div className="card-shimmer h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
                  <mode.Icon className="h-5 w-5 text-indigo-600" />
                  <h4 className="font-bold text-slate-900 text-sm">{mode.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{mode.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* 4. VASTUU Trust */}
        <div className="space-y-8">
          <FadeIn className="border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <h2 className="text-2xl font-bold text-slate-950">4. VASTUU Trust & Verification</h2>
            </div>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Double-Blind Questions",
                desc: "Finders or institutions pose private verification prompts (such as engraving or lockscreen marks). Answers stay confidential.",
              },
              {
                title: "Encrypted Evidence Vault",
                desc: "Purchase receipts, IMEI logs, or warranties reside in private S3 storage accessed only via short-lived signed URLs.",
              },
              {
                title: "Audited Safe Handover",
                desc: "Recovery records capture handover type, timestamp, and authorized confirmation before closing a report.",
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <Card className="h-full border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base">{card.title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed pt-1">
                      {card.desc}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        <FadeIn className="text-center pt-8 border-t border-slate-200 space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">Start Discovering Across India</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/explore">
              <Button size="lg" className="btn-glow bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl">
                Search Items
              </Button>
            </Link>
            <Link href="/safety">
              <Button size="lg" variant="outline" className="rounded-2xl">
                Review Safety Policies
              </Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
