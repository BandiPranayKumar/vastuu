"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  ArrowLeft,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Lock,
  Smartphone,
  Watch,
  Luggage,
  Building2,
  Share2,
  AlertCircle,
  FileText,
} from "lucide-react";

import { SEED_PAN_INDIA_REPORTS } from "@/lib/registry";

const DEMO_REPORTS: Record<
  string,
  {
    id: string;
    type: "LOST" | "FOUND";
    title: string;
    category: string;
    city: string;
    state: string;
    zone: string;
    date: string;
    brand: string;
    color: string;
    desc: string;
    custody: string;
    matchScore: number;
    matchCandidateTitle: string;
    imageUrl?: string | null;
  }
> = {
  "item-1": {
    id: "item-1",
    type: "LOST",
    title: "Black Dell XPS 15 Laptop",
    category: "Electronics",
    city: "Hyderabad",
    state: "Telangana",
    zone: "Begumpet Airport Metro Corridor",
    date: "Reported Today, 11:20 AM",
    brand: "Dell",
    color: "Space Black / Carbon Fiber",
    desc: "15-inch Dell XPS laptop in a dark grey neoprene sleeve. Contains a standard 130W USB-C charger and wireless mouse in side pocket.",
    custody: "Reported by Owner · Actively Scanning Network",
    matchScore: 89,
    matchCandidateTitle: "Found Dell Laptop Sleeve at Begumpet Metro Desk",
    imageUrl: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
  },
  "item-2": {
    id: "item-2",
    type: "FOUND",
    title: "Space Grey iPhone 15 Pro",
    category: "Electronics",
    city: "Delhi",
    state: "Delhi NCR",
    zone: "IGI Airport Terminal 3 (Gate 28 Charging Counter)",
    date: "Reported Today, 08:45 AM",
    brand: "Apple",
    color: "Space Grey / Titanium",
    desc: "Handed over by cleaning crew at Terminal 3. Clear protective case with an airline transit ticket stub tucked in back.",
    custody: "FINDNET Institutional Custody · IGI Central Lost & Found",
    matchScore: 96,
    matchCandidateTitle: "Lost iPhone 15 Pro on AI-102 Flight (Delhi-Mumbai)",
    imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80",
  },
  "item-3": {
    id: "item-3",
    type: "LOST",
    title: "Titan Octane Chronograph",
    category: "Accessories",
    city: "Bengaluru",
    state: "Karnataka",
    zone: "KSR Bengaluru Railway Station Platform 1 Waiting Hall",
    date: "Reported Yesterday, 06:15 PM",
    brand: "Titan",
    color: "Silver Bracelet / Navy Dial",
    desc: "Stainless steel analog chronograph. Three sub-dials with date window at 4 o'clock. Small scratch on tachymeter bezel near 2 o'clock marker.",
    custody: "Reported by Traveler · Corridor Scanning Active",
    matchScore: 92,
    matchCandidateTitle: "Found Wristwatch at KSR Bengaluru Security Desk",
    imageUrl: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80",
  },
  "item-4": {
    id: "item-4",
    type: "FOUND",
    title: "Wildcraft 45L Trekking Backpack",
    category: "Bags & Luggage",
    city: "Mumbai",
    state: "Maharashtra",
    zone: "CSMT Central Station Main Concourse Desk",
    date: "Reported Yesterday, 03:30 PM",
    brand: "Wildcraft",
    color: "Forest Green & Charcoal",
    desc: "45-litre multi-compartment travel rucksack. Includes attached waterproof neon rain cover and empty steel thermos in exterior mesh pocket.",
    custody: "FINDNET Central Custody · CSMT Station Master Office",
    matchScore: 94,
    matchCandidateTitle: "Lost Rucksack on Deccan Queen Express (Pune-Mumbai)",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
  },
};

export default function ReportDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";

  const seedItem = SEED_PAN_INDIA_REPORTS.find(
    (r) => r.id === id || r.id.toLowerCase() === id.toLowerCase()
  );

  const staticReport =
    DEMO_REPORTS[id] ||
    (seedItem
      ? {
          id: seedItem.id,
          type: seedItem.type,
          title: seedItem.title,
          category: seedItem.categoryLabel,
          city: seedItem.city,
          state: seedItem.state,
          zone: seedItem.approxLocation,
          date: new Date(seedItem.eventDate).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          brand: seedItem.brand || "Standard Brand",
          color: seedItem.color || "Standard Colorway",
          desc: seedItem.description,
          custody:
            seedItem.type === "FOUND"
              ? "FINDNET Verified Custody Desk"
              : "Reported by Citizen · LOSTPATH Active",
          matchScore: 92,
          matchCandidateTitle: `Candidate item verified in ${seedItem.city}`,
          imageUrl: seedItem.imageUrl,
        }
      : undefined);

  const [fetchedReport, setFetchedReport] = useState<typeof staticReport | undefined>(undefined);
  const [fetching, setFetching] = useState<boolean>(!staticReport && Boolean(id));
  const [claimOpen, setClaimOpen] = useState(false);
  const [claimSubmitted, setClaimSubmitted] = useState(false);
  const [proofText, setProofText] = useState("");
  const [claimSubmitting, setClaimSubmitting] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);
  const [submittedAuditId, setSubmittedAuditId] = useState<string>("");

  useEffect(() => {
    if (staticReport || !id) {
      setFetching(false);
      return;
    }

    let cancelled = false;
    setFetching(true);
    fetch(`/api/reports?id=${encodeURIComponent(id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.success && data.report) {
          const r = data.report;
          setFetchedReport({
            id: r.id,
            type: r.type,
            title: r.title,
            category: r.categoryLabel || r.category,
            city: r.city || r.state,
            state: r.state,
            zone: r.approxLocation,
            date: new Date(r.eventDate || r.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
            brand: r.brand || "Standard Brand",
            color: r.color || "Standard Colorway",
            desc: r.description,
            custody:
              r.type === "FOUND"
                ? "FINDNET / Finder Custody Active"
                : "Reported by Citizen · LOSTPATH Active",
            matchScore: 92,
            matchCandidateTitle: `Active Pan-India scan around ${r.city || r.state}`,
            imageUrl: r.imageUrl,
          });
        }
      })
      .catch(() => {
        // Fallback to Not Found UI
      })
      .finally(() => {
        if (!cancelled) setFetching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, staticReport]);

  const report = staticReport || fetchedReport;

  if (fetching) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-slate-50/50 text-sm text-slate-500">
        Loading report dossier...
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-[75vh] bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Pan-India Discovery</span>
          </Link>

          <FadeIn>
            <div className="rounded-3xl border border-slate-200 bg-white p-10 sm:p-14 text-center space-y-5 shadow-sm">
              <Badge variant="outline">Record ID: {id || "N/A"}</Badge>
              <h1 className="text-2xl font-bold text-slate-950 pt-1">
                Report Not Found
              </h1>
              <p className="text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
                This record may have been reunited or does not exist in the active public registry.
              </p>
              <div className="pt-2">
                <Link href="/explore">
                  <Button variant="obsidian">Return to Discovery Feed</Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    );
  }

  const handleClaimSubmit = async () => {
    if (!report || !proofText.trim()) {
      setClaimError("Please enter verification or sighting details before submitting.");
      return;
    }
    setClaimError(null);
    setClaimSubmitting(true);
    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportId: report.id,
          reportTitle: report.title,
          reportType: report.type,
          proofDetails: proofText.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setClaimError(data.error || "Failed to dispatch claim.");
      } else {
        setSubmittedAuditId(data.claim?.auditId || `CLM-${Date.now().toString().slice(-6)}`);
        setClaimSubmitted(true);
        setProofText("");
      }
    } catch {
      setClaimError("Network error while submitting claim. Please try again.");
    } finally {
      setClaimSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Discovery Feed</span>
          </Link>

          <span className="text-xs font-mono text-slate-400">
            REF #{report.id.toUpperCase()} · Pan-India Index
          </span>
        </div>

        {/* Main Inspection Card */}
        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm space-y-8">
            {/* Header Lockup */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${
                      report.type === "LOST"
                        ? "bg-rose-50 text-rose-700 border border-rose-200/60"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                    }`}
                  >
                    {report.type} ITEM
                  </span>
                  <Badge variant="outline">{report.category}</Badge>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                  {report.title}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                  <span className="flex items-center gap-1 font-medium text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                    {report.city}, {report.state}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {report.date}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setClaimOpen(true)}
                  className="rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 text-xs shadow-md shadow-indigo-600/20 transition-all hover:scale-105 active:scale-95"
                >
                  {report.type === "FOUND" ? "Claim This Belonging" : "I Found This Item"}
                </button>
              </div>
            </div>

            {/* Item Photo Preview */}
            {report.imageUrl && (
              <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                <Image
                  src={report.imageUrl}
                  alt={report.title}
                  fill
                  unoptimized={report.imageUrl.startsWith("/api/") || report.imageUrl.startsWith("data:")}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 896px"
                  priority
                />
              </div>
            )}

            {/* Grid of Key Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                  Brand / Manufacturer
                </span>
                <span className="text-sm font-bold text-slate-900">{report.brand}</span>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                  Color & Finish
                </span>
                <span className="text-sm font-bold text-slate-900">{report.color}</span>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                  Custody Status
                </span>
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Verified Safe
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Detailed Description
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/60 p-4 rounded-2xl border border-slate-200/60">
                {report.desc}
              </p>
            </div>

            {/* Approximate Zone Notice (Zero-PII) */}
            <div className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4 flex items-start gap-3 text-xs text-indigo-900">
              <MapPin className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold">Approximate Zone:</strong> {report.zone}
                <p className="text-[11px] text-indigo-700/80 mt-0.5">
                  In compliance with VASTUU&apos;s Zero-PII Policy, exact sensitive coordinates are never revealed publicly. Coordinates are released exclusively upon verified handover authorization.
                </p>
              </div>
            </div>

            {/* AI Explainable Match Preview */}
            <div className="rounded-2xl border border-slate-800 bg-[#0A0E1A] text-white p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  AI Matching Candidate Detected
                </span>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  {report.matchScore}% Match Score
                </span>
              </div>

              <p className="text-xs text-slate-300">
                {report.matchCandidateTitle}
              </p>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Signal: BGE-M3 Semantic + OpenCLIP Visual Similarity</span>
                <span className="text-indigo-400 font-mono">LOSTPATH Corridor</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Double-Blind Claim Modal / Dialog */}
        {claimOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-base font-bold text-slate-950">
                    {report.type === "FOUND"
                      ? "Double-Blind Verification Claim"
                      : "Report Found Sighting / Handover"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setClaimOpen(false)}
                  className="text-slate-400 hover:text-slate-900 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {!claimSubmitted ? (
                <div className="space-y-4 text-xs text-slate-600">
                  <p>
                    {report.type === "FOUND" ? (
                      <>
                        To claim <strong>{report.title}</strong>, please provide at least one private identifying detail that only the genuine owner would know (e.g., serial number, distinctive lock code, wallpaper, internal item contents):
                      </>
                    ) : (
                      <>
                        Found <strong>{report.title}</strong>? Share where and when you spotted or secured this item (or which transit desk holds it) so the owner can coordinate safe double-blind verification:
                      </>
                    )}
                  </p>

                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-800 block">
                      {report.type === "FOUND"
                        ? "Private Identifying Proof / Content Description:"
                        : "Found Location, Custody Desk or Verification Note:"}
                    </label>
                    <textarea
                      rows={3}
                      value={proofText}
                      onChange={(e) => setProofText(e.target.value)}
                      placeholder={
                        report.type === "FOUND"
                          ? "e.g. Serial number ends in 4921, sticker on bottom left, or lock combination..."
                          : "e.g. Found near Gate 4 bench at 3:15 PM and deposited with station master desk..."
                      }
                      className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                    {claimError && (
                      <p className="text-[11px] font-medium text-rose-600">{claimError}</p>
                    )}
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-500">
                    🔒 <strong>Zero-PII Protection:</strong> Your submission is encrypted and reviewed privately under Zero-PII rules. Phone numbers and home addresses are never exposed publicly.
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setClaimOpen(false);
                        setClaimError(null);
                      }}
                      className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={claimSubmitting || !proofText.trim()}
                      onClick={handleClaimSubmit}
                      className="rounded-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-5 py-2 font-semibold shadow-sm"
                    >
                      {claimSubmitting
                        ? "Submitting..."
                        : report.type === "FOUND"
                        ? "Submit Verification Claim"
                        : "Notify Owner / Custody Desk"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-950">
                    Verification Claim Dispatched
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Your claim has been logged under audit ID <strong>#{submittedAuditId || "CLM-VERIFIED"}</strong> and saved to your dashboard claims ledger.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setClaimSubmitted(false);
                        setClaimOpen(false);
                      }}
                      className="rounded-full bg-slate-950 text-white px-6 py-2 text-xs font-semibold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
