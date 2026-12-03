"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeIn, StaggerGrid, StaggerItem, EASE_PREMIUM } from "@/components/common/motion-primitives";
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Compass,
  MapPin,
  Clock,
  Layers,
  HelpCircle,
  Eye,
  FileCheck,
  ThumbsUp,
  XCircle,
  ChevronRight,
  Send,
  Loader2,
  RefreshCw,
  Search,
  Check,
} from "lucide-react";
import { SHOWCASE_MATCH_PAIRS, MatchCandidateResult } from "@/lib/ai-matcher";
import { SEED_PAN_INDIA_REPORTS, PublicReportItem } from "@/lib/registry";

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchCandidateResult[]>(SHOWCASE_MATCH_PAIRS);
  const [selectedPair, setSelectedPair] = useState<MatchCandidateResult>(SHOWCASE_MATCH_PAIRS[0]);
  const [activeTab, setActiveTab] = useState<"live" | "simulator">("live");

  // Simulator State
  const [simLostId, setSimLostId] = useState<string>(SEED_PAN_INDIA_REPORTS[0].id);
  const [simFoundId, setSimFoundId] = useState<string>(SEED_PAN_INDIA_REPORTS[1].id);
  const [simResult, setSimResult] = useState<MatchCandidateResult | null>(null);
  const [simEvaluating, setSimEvaluating] = useState<boolean>(false);

  // Double-Blind Modal State
  const [challengeModalOpen, setChallengeModalOpen] = useState(false);
  const [activeChallengePair, setActiveChallengePair] = useState<MatchCandidateResult | null>(null);
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [challengeSuccess, setChallengeSuccess] = useState(false);
  const [submittingChallenge, setSubmittingChallenge] = useState(false);
  const [challengeError, setChallengeError] = useState<string | null>(null);
  const [challengeAuditId, setChallengeAuditId] = useState<string>("");

  const lostOptions = SEED_PAN_INDIA_REPORTS.filter((r) => r.type === "LOST");
  const foundOptions = SEED_PAN_INDIA_REPORTS.filter((r) => r.type === "FOUND");

  // Run dynamic evaluation in simulator
  const handleSimulate = async () => {
    setSimEvaluating(true);
    const lostItem = SEED_PAN_INDIA_REPORTS.find((r) => r.id === simLostId);
    const foundItem = SEED_PAN_INDIA_REPORTS.find((r) => r.id === simFoundId);

    if (lostItem && foundItem) {
      try {
        const res = await fetch("/api/matches", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lostReport: lostItem, foundReport: foundItem }),
        });
        const data = await res.json();
        if (data.evaluation) {
          setSimResult(data.evaluation);
        }
      } catch {
        // Fallback
      }
    }
    setSimEvaluating(false);
  };

  const handleOpenChallenge = (pair: MatchCandidateResult) => {
    setActiveChallengePair(pair);
    setChallengeAnswer("");
    setChallengeError(null);
    setChallengeSuccess(false);
    setChallengeModalOpen(true);
  };

  const handleVerifyAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!challengeAnswer.trim() || !activeChallengePair) return;
    setChallengeError(null);
    setSubmittingChallenge(true);
    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportId: activeChallengePair.foundReport.id,
          reportTitle: activeChallengePair.foundReport.title,
          reportType: activeChallengePair.foundReport.type,
          matchCandidateId: activeChallengePair.candidateId,
          challengeQuestion:
            "Please describe any stickers, scratches, custom wallpapers, or items stored in the internal compartments that only the authentic owner would know.",
          proofDetails: challengeAnswer.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setChallengeError(data.error || "Failed to submit verification claim.");
      } else {
        setChallengeAuditId(data.claim?.auditId || "");
        setChallengeSuccess(true);
      }
    } catch {
      setChallengeError("Network error while submitting challenge. Please try again.");
    } finally {
      setSubmittingChallenge(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24 overflow-hidden">
      {/* ── AMBIENT HERO BANNER (Matches First-Page Aesthetic) ── */}
      <section className="relative hero-surface ambient-glow pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-100 overflow-hidden bg-white">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>Multimodal AI Discovery Engine · Active Vector Grid</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-tight">
              AI Smart Matching &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                Candidate Alerts
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Simultaneous cross-lingual text embeddings (BGE-M3), visual feature similarity (OpenCLIP), and PostGIS transit corridor alignment connecting lost &amp; found belongings nationwide.
            </p>
          </FadeIn>

          {/* Model Metrics Bar - Clean Light Aesthetic */}
          <FadeIn delay={0.1}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto pt-4">
              {[
                { label: "BGE-M3 Embeddings", value: "Cross-Lingual", detail: "English, Hindi, Regional" },
                { label: "Visual OpenCLIP", value: "Vector Match", detail: "Colorway & Silhouette" },
                { label: "Transit Geometry", value: "LOSTPATH Active", detail: "Flight & Rail Corridors" },
                { label: "Privacy Protocol", value: "Double-Blind", detail: "Zero-PII Verification" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-200/90 bg-white p-4 text-center space-y-1 shadow-2xs hover:shadow-xs transition-shadow"
                >
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold block">
                    {m.label}
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950 block">{m.value}</span>
                  <span className="text-[11px] text-indigo-600 font-semibold block">{m.detail}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Mode Switcher Tabs - Crisp Capsule */}
          <div className="flex justify-center pt-2">
            <div className="inline-flex bg-slate-100/90 border border-slate-200/80 p-1 rounded-2xl gap-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveTab("live")}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === "live"
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Live Candidate Network ({matches.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("simulator")}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === "simulator"
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Interactive Match Simulator
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TAB 1: LIVE CANDIDATE PAIRS ─────────────────────────── */}
      {activeTab === "live" && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
          <div className="space-y-6">
            {/* Candidate Matrix Grid */}
            <div className="grid grid-cols-1 gap-8">
              {matches.map((pair, idx) => (
                <FadeIn key={pair.candidateId} delay={idx * 0.08}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6 transition-all hover:shadow-md">
                    {/* Header: Score, Status & Corridors */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-black text-emerald-800">
                          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{pair.overallScore}% MATCH CONFIDENCE</span>
                        </div>

                        <span className="text-xs font-mono font-semibold text-slate-400">
                          PAIR #{pair.candidateId.toUpperCase().slice(-10)}
                        </span>

                        {pair.corridorOverlap && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                            <Compass className="h-3 w-3" />
                            {pair.corridorOverlap}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleOpenChallenge(pair)}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold text-xs gap-1.5 shadow-sm"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          <span>Initiate Double-Blind Challenge</span>
                        </Button>
                      </div>
                    </div>

                    {/* Side-by-Side Comparison Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                      {/* Column 1: Lost Item */}
                      <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-rose-600 text-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                            Reported Lost
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            ID: {pair.lostReport.id}
                          </span>
                        </div>

                        {pair.lostReport.imageUrl && (
                          <div className="relative h-36 w-full overflow-hidden rounded-xl border border-rose-100 bg-white">
                            <Image
                              src={pair.lostReport.imageUrl}
                              alt={pair.lostReport.title}
                              fill
                              unoptimized={pair.lostReport.imageUrl.startsWith("/api/") || pair.lostReport.imageUrl.startsWith("data:")}
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        )}

                        <div>
                          <h3 className="text-base font-bold text-slate-950">
                            {pair.lostReport.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                            {pair.lostReport.description}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-2 border-t border-rose-100 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5 font-medium text-slate-800">
                            <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                            <span>{pair.lostReport.city}, {pair.lostReport.state}</span>
                          </div>
                          <div className="text-[11px] text-slate-400 pl-5">
                            {pair.lostReport.approxLocation}
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-400 pt-1">
                            <Clock className="h-3 w-3 shrink-0" />
                            <span>Reported: {new Date(pair.lostReport.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Found Item Candidate */}
                      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/30 p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-emerald-600 text-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                            Found Candidate
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            ID: {pair.foundReport.id}
                          </span>
                        </div>

                        {pair.foundReport.imageUrl && (
                          <div className="relative h-36 w-full overflow-hidden rounded-xl border border-emerald-100 bg-white">
                            <Image
                              src={pair.foundReport.imageUrl}
                              alt={pair.foundReport.title}
                              fill
                              unoptimized={pair.foundReport.imageUrl.startsWith("/api/") || pair.foundReport.imageUrl.startsWith("data:")}
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        )}

                        <div>
                          <h3 className="text-base font-bold text-slate-950">
                            {pair.foundReport.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                            {pair.foundReport.description}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-2 border-t border-emerald-100 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5 font-medium text-slate-800">
                            <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            <span>{pair.foundReport.city}, {pair.foundReport.state}</span>
                          </div>
                          <div className="text-[11px] text-slate-400 pl-5">
                            {pair.foundReport.approxLocation}
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-400 pt-1">
                            <Clock className="h-3 w-3 shrink-0" />
                            <span>In Custody Since: {new Date(pair.foundReport.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Explanatory Signal Breakdown Progress Bars - Light Theme */}
                    <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 text-xs">
                        <span className="font-mono text-slate-500 font-bold uppercase tracking-wider">
                          Multimodal Convergence Signals
                        </span>
                        <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Explainable AI Active</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        {[
                          { label: "BGE-M3 Text Similarity", pct: pair.signals.textSemantic, weight: pair.weightsApplied.text },
                          { label: "OpenCLIP Visual Vector", pct: pair.signals.visualFeature, weight: pair.weightsApplied.visual },
                          { label: "Category & Brand Taxonomy", pct: pair.signals.categoryBrand, weight: pair.weightsApplied.categoryBrand },
                          { label: "Timeline Proximity Curve", pct: pair.signals.timeline, weight: pair.weightsApplied.timeline },
                          { label: "LOSTPATH Route Alignment", pct: pair.signals.corridorGeo, weight: pair.weightsApplied.corridorGeo },
                        ].map((sig) => (
                          <div key={sig.label} className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                            <div className="flex justify-between text-[11px]">
                              <span className="text-slate-700 font-semibold truncate">{sig.label}</span>
                              <span className="font-mono font-bold text-indigo-700">{sig.pct}%</span>
                            </div>
                            <div className="h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200/60">
                              <div
                                style={{ width: `${sig.pct}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-500"
                              />
                            </div>
                            <span className="text-[10px] text-slate-400 block font-medium">Weight: {sig.weight}%</span>
                          </div>
                        ))}
                      </div>

                      {/* Converging Factor Bullets */}
                      <div className="pt-2 flex flex-wrap gap-2 text-xs">
                        {pair.keyFactors.map((factor, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200/90 text-slate-700 text-[11px] font-medium shadow-2xs"
                          >
                            <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                            <span>{factor}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TAB 2: INTERACTIVE MATCH SIMULATOR ─────────────────── */}
      {activeTab === "simulator" && (
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-6 space-y-8">
          <FadeIn>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8">
              <div className="border-b border-slate-100 pb-5 space-y-1.5">
                <Badge variant="outline" className="text-indigo-600 border-indigo-200 bg-indigo-50/50">
                  Multimodal Sandbox
                </Badge>
                <h2 className="text-2xl font-bold text-slate-950">
                  Interactive Pair Match Evaluation
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Select any active Lost Report and Found Report from the nationwide registry to execute real-time BGE-M3 and OpenCLIP vector comparison.
                </p>
              </div>

              {/* Selector Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-rose-700 block">
                    Select Lost Report
                  </label>
                  <select
                    value={simLostId}
                    onChange={(e) => setSimLostId(e.target.value)}
                    className="w-full h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none cursor-pointer"
                  >
                    {lostOptions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title} ({r.city}, {r.state})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                    Select Found Report
                  </label>
                  <select
                    value={simFoundId}
                    onChange={(e) => setSimFoundId(e.target.value)}
                    className="w-full h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none cursor-pointer"
                  >
                    {foundOptions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title} ({r.city}, {r.state})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  disabled={simEvaluating}
                  onClick={handleSimulate}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 font-bold gap-2 shadow-md shadow-indigo-600/20"
                >
                  {simEvaluating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Computing Vector Distance...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Compute Match Compatibility</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Simulation Result Display */}
              {simResult && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6 space-y-6"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-indigo-100">
                    <div>
                      <span className="text-xs font-mono font-bold text-indigo-700 uppercase">
                        Simulation Outcome
                      </span>
                      <h4 className="text-xl font-black text-slate-950 mt-0.5">
                        {simResult.overallScore}% Overall Match Confidence
                      </h4>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide ${
                        simResult.overallScore >= 80
                          ? "bg-emerald-600 text-white"
                          : simResult.overallScore >= 60
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-700 text-white"
                      }`}
                    >
                      {simResult.confidenceBand} BAND
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {simResult.explanation}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                    {[
                      { label: "Semantic Text", score: simResult.signals.textSemantic },
                      { label: "Visual Color", score: simResult.signals.visualFeature },
                      { label: "Brand Taxonomy", score: simResult.signals.categoryBrand },
                      { label: "Timeline", score: simResult.signals.timeline },
                      { label: "Corridor Geo", score: simResult.signals.corridorGeo },
                    ].map((s) => (
                      <div key={s.label} className="bg-white p-3 rounded-xl border border-slate-200 text-center">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase block">
                          {s.label}
                        </span>
                        <span className="text-base font-bold text-slate-900 mt-1 block">
                          {s.score}%
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </FadeIn>
        </section>
      )}

      {/* ── DOUBLE-BLIND CHALLENGE MODAL ───────────────────────── */}
      <AnimatePresence>
        {challengeModalOpen && activeChallengePair && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl space-y-6 relative"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                    <Lock className="h-3 w-3" />
                    <span>Zero-PII Double-Blind Challenge</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-950">
                    Verify Ownership for Claim
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setChallengeModalOpen(false)}
                  className="rounded-full p-1 text-slate-400 hover:text-slate-700"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              {!challengeSuccess ? (
                <form onSubmit={handleVerifyAnswer} className="space-y-5">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
                    <span className="font-bold text-slate-800 block">
                      Finder&apos;s Private Verification Question:
                    </span>
                    <p className="text-slate-600 italic bg-white p-3 rounded-xl border border-slate-100">
                      &quot;Please describe any stickers, scratches, custom wallpapers, or items stored in the internal compartments that only the authentic owner would know.&quot;
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-800 block">
                      Your Private Answer:
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={challengeAnswer}
                      onChange={(e) => setChallengeAnswer(e.target.value)}
                      placeholder="e.g. There is a GitHub Octocat sticker in the bottom left, and a blue Kingston 32GB pendrive in the front zip pocket."
                      className="w-full rounded-xl border border-slate-200 p-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all resize-none"
                    />
                    <span className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
                      <Lock className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                      <span>Your answer is compared privately. Your phone number and home address remain shielded.</span>
                    </span>
                    {challengeError && (
                      <p className="text-[11px] font-medium text-rose-600 pt-1">{challengeError}</p>
                    )}
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setChallengeModalOpen(false)}
                      className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>

                    <Button
                      type="submit"
                      disabled={submittingChallenge || !challengeAnswer.trim()}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold text-xs px-6 gap-2"
                    >
                      {submittingChallenge ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Verifying Challenge...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>Submit Verification</span>
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <div className="h-16 w-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-slate-950">
                      Challenge Proof Recorded!
                    </h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                      Your verification claim{challengeAuditId ? ` (#${challengeAuditId})` : ""} has been saved to the backend claims ledger and is visible in your dashboard.
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link href="/profile">
                      <Button className="rounded-full bg-slate-950 hover:bg-black text-white text-xs font-bold px-6">
                        View Claim in Dashboard
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
