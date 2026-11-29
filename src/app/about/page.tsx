"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/common/logo";
import { FadeIn, StaggerGrid, StaggerItem, EASE_PREMIUM } from "@/components/common/motion-primitives";
import {
  CheckCircle2,
  Plane,
  Train,
  School,
  Hotel,
  Shield,
  Sparkles,
  Globe2,
  ArrowRight,
  Zap,
  Heart,
  Star,
  MapPin,
  Users,
} from "lucide-react";

const PHASES = [
  { num: "01", title: "Foundation", desc: "Next.js 14 scaffold, Prisma schema, 28-state constants, component library.", done: true },
  { num: "02", title: "Homepage UI/UX", desc: "8-section premium homepage, animated hero, India network stats.", done: true },
  { num: "03", title: "Auth & RBAC", desc: "6-tier role system, secure JWT sessions, middleware route guards.", done: true },
  { num: "04", title: "Zero-PII Reporting", desc: "5-step Lost & Found workflows, Zero-PII API, serial number hashing.", done: true },
  { num: "05", title: "Search & PostGIS", desc: "Full-text search, BM25 ranking, geographic transit corridor matching.", done: true },
  { num: "06", title: "AI Matching Engine", desc: "Multimodal similarity engine connecting lost ↔ found candidates.", done: true },
  { num: "07", title: "FINDNET & Radar", desc: "Verified institution desk system for airports, railways & push alerts.", done: true },
  { num: "08", title: "Trust & Safety", desc: "Double-blind verification, evidence vault, audited handovers.", done: true },
];

const FINDNET_ORGS = [
  { Icon: Plane, title: "Airports & Aviation", desc: "Terminal lost-property and baggage reclaim desk workflows for all major Indian airports.", color: "indigo" },
  { Icon: Train, title: "Railways & Metros", desc: "Station superintendent and metro kiosk lost property sync across Indian Railways.", color: "violet" },
  { Icon: School, title: "Universities & Campuses", desc: "Centralized student ID, laptop, and hostel recovery desks for educational institutions.", color: "blue" },
  { Icon: Hotel, title: "Hotels, Malls & Venues", desc: "Hospitality housekeeping logs with verified custodian handovers and tracking.", color: "purple" },
];

const PRINCIPLES = [
  {
    Icon: Globe2,
    title: "Pan-India by Design",
    desc: "Every lost item report is instantly visible across all 28 states and 8 union territories. No municipal silos. No geographic restrictions.",
    color: "indigo",
  },
  {
    Icon: Shield,
    title: "Zero-PII Architecture",
    desc: "Personal identifiers are never exposed publicly. Serial numbers are SHA-256 hashed. Only approximate locations appear in public listings.",
    color: "emerald",
  },
  {
    Icon: Sparkles,
    title: "AI-Powered Discovery",
    desc: "Semantic embeddings, visual similarity, and route-corridor geometry connect lost reports with found items across the country.",
    color: "violet",
  },
  {
    Icon: Heart,
    title: "Radical Honesty",
    desc: "We never fabricate statistics, unverified partnerships, or recovery counts. Every phase is built, verified, and shipped step by step.",
    color: "rose",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-gradient-to-b from-indigo-100/60 via-violet-50/40 to-transparent blur-3xl" />
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-orange-100/40 blur-3xl" />
          <div className="absolute top-40 right-10 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="flex justify-center pb-2">
              <Logo variant="stacked" size="lg" />
            </div>
            <div className="flex justify-center">
              <Badge variant="panIndia" className="text-sm px-4 py-1.5">
                About VASTUU · Pan-India Platform
              </Badge>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 leading-none">
              One India.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                One Network.
              </span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              VASTUU is an independent technology platform building a unified Pan-India lost and found
              discovery and recovery network — connecting citizens, travelers, and verified institutions
              across every state and union territory.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/explore">
                <Button size="lg" className="btn-glow bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl px-8 font-semibold">
                  Explore the Network <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-2xl px-8 font-semibold border-slate-300">
                  Contact Us
                </Button>
              </Link>
            </div>
          </FadeIn>

          {/* Quick stats */}
          <FadeIn delay={0.2} className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: "States & UTs", value: "36", icon: MapPin },
                { label: "Platform Phases", value: "8", icon: Zap },
                { label: "Zero PII Exposed", value: "100%", icon: Shield },
                { label: "India Coverage", value: "Full", icon: Star },
              ].map((s) => (
                <div key={s.label} className="card-shimmer rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-sm p-4 text-center space-y-1 shadow-sm">
                  <s.icon className="h-5 w-5 text-indigo-600 mx-auto" />
                  <div className="text-2xl font-black text-slate-950">{s.value}</div>
                  <div className="text-xs text-slate-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── PRINCIPLES ──────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <FadeIn className="text-center space-y-3">
            <Badge variant="outline" className="text-slate-600 border-slate-300">Our Foundation</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950">Built on 4 Core Principles</h2>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title}>
                <div className="card-shimmer h-full rounded-3xl border border-slate-200 bg-white p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className={`h-12 w-12 rounded-2xl bg-${p.color}-50 flex items-center justify-center`}>
                    <p.Icon className={`h-6 w-6 text-${p.color}-600`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{p.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ── FINDNET ──────────────────────────────────────────────── */}
      <section className="py-20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-slate-950 text-white p-10 sm:p-14 space-y-10 shadow-2xl relative overflow-hidden">
              {/* Background orbs */}
              <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />

              <div className="relative flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-slate-800">
                <div className="space-y-3 max-w-2xl">
                  <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30 w-fit">
                    FINDNET Institutional Platform
                  </Badge>
                  <h2 className="text-4xl font-black tracking-tight text-white">
                    FINDNET for Verified Organizations
                  </h2>
                  <p className="text-slate-400 leading-relaxed">
                    A dedicated institutional layer for transit authorities, airports, campuses, and
                    hospitality venues. Unverified organizations are <span className="text-white font-semibold">never</span> displayed
                    as verified on VASTUU.
                  </p>
                </div>
                <Link href="/findnet" className="shrink-0">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-6 py-3">
                    Open FINDNET Portal <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {FINDNET_ORGS.map((org) => (
                  <div
                    key={org.title}
                    className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-3 hover:border-indigo-700/50 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                      <org.Icon className="h-5 w-5 text-indigo-400" />
                    </div>
                    <h4 className="font-bold text-white">{org.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{org.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── EXECUTION PHASES ──────────────────────────────────── */}
      <section className="py-20 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <FadeIn className="text-center space-y-3">
            <Badge variant="outline" className="text-slate-600 border-slate-300">Transparent Execution</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950">Phased Rollout Status</h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Built cleanly phase by phase with verification at every milestone. No feature is
              launched until it passes TypeScript, production build, and manual review.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PHASES.map((phase, i) => (
              <motion.div
                key={phase.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, ease: EASE_PREMIUM, duration: 0.5 }}
                className={`rounded-2xl border p-5 space-y-2 ${
                  phase.done
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-slate-200 bg-white/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono font-bold ${phase.done ? "text-emerald-600" : "text-slate-400"}`}>
                    {phase.num}
                  </span>
                  {phase.done ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-slate-300" />
                  )}
                </div>
                <div className={`font-bold text-sm ${phase.done ? "text-emerald-900" : "text-slate-700"}`}>
                  Phase {phase.num}: {phase.title}
                </div>
                <p className={`text-xs leading-relaxed ${phase.done ? "text-emerald-700" : "text-slate-500"}`}>
                  {phase.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM / PHILOSOPHY ─────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn className="space-y-6">
              <Badge variant="outline" className="text-slate-600 border-slate-300">Our Story</Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950">
                Why India Needs a Unified Lost & Found Platform
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  India sees hundreds of millions of domestic travelers annually across railways, airways,
                  and highways. When something is lost in transit, existing systems are fragmented —
                  each city, airport, and transit operator maintains their own siloed records.
                </p>
                <p>
                  VASTUU was created to end that fragmentation. A wallet lost in Chennai should be
                  discoverable by someone who found it in Mumbai. A laptop left on the Rajdhani should
                  be trackable the moment it reaches a lost property office.
                </p>
                <p className="font-semibold text-slate-800">
                  One India. One network. Every lost item deserves a way back.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="space-y-4">
              {[
                { icon: Users, title: "Citizens First", desc: "Built for everyday travelers, students, and commuters across all 28 states and 8 union territories." },
                { icon: Shield, title: "Privacy Protected", desc: "Zero-PII architecture means your personal data never appears in public listings or search results." },
                { icon: Sparkles, title: "AI Enhanced", desc: "Semantic matching technology that finds connections humans would miss across millions of reports." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-sm transition-all">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{item.title}</div>
                    <div className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────────────── */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <FadeIn>
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30">Join the Network</Badge>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-4">
              Be Part of India&apos;s Largest{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                Lost & Found Network
              </span>
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-xl mx-auto mt-4">
              Whether you&apos;ve lost something or found something — VASTUU connects you with
              the right people across all of India.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Link href="/reports/lost">
                <Button size="lg" className="btn-glow bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl px-8 font-semibold">
                  Report Lost Item <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="rounded-2xl px-8 font-semibold border-slate-700 text-white hover:bg-slate-800">
                  Browse Found Items
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}
