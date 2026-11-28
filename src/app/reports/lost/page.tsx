"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FadeIn, EASE_PREMIUM } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  PackageSearch,
  MapPin,
  Clock,
  Lock,
  Compass,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Plane,
  Train,
  Bus,
  Sparkles,
  HelpCircle,
  FileCheck,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

const STEPS = [
  { id: 1, label: "Item Details" },
  { id: 2, label: "Location & Time" },
  { id: 3, label: "Transit Route" },
  { id: 4, label: "Secret Clues" },
  { id: 5, label: "Review & Submit" },
];

export default function ReportLostPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    category: "electronics",
    brand: "",
    modelName: "",
    primaryColor: "Black",
    secondaryColor: "",
    description: "",
    distinguishingMarks: "",

    state: "Telangana",
    city: "Hyderabad",
    district: "",
    approxLocation: "Begumpet Airport Metro Corridor",
    sensitiveLocation: "",
    eventDate: new Date().toISOString().split("T")[0],
    eventTime: "10:30",

    hasTransit: false,
    transitMode: "METRO",
    transitNumber: "",
    originCity: "",
    destinationCity: "",

    serialNumber: "",
    secretQuestion: "",
    secretAnswer: "",

    agreeZeroPii: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successReport, setSuccessReport] = useState<{
    referenceCode: string;
    reportId: string;
    confidence: number;
  } | null>(null);

  const nextStep = () => {
    setError(null);
    if (currentStep === 1) {
      if (!formData.title.trim() || !formData.category) {
        setError("Please enter the item title and choose a category.");
        return;
      }
    } else if (currentStep === 2) {
      if (!formData.state || !formData.approxLocation.trim()) {
        setError("Please specify the state and general approximate location where lost.");
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, 5));
  };

  const prevStep = () => {
    setError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "LOST",
          ...formData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to register report. Please check required fields.");
        setLoading(false);
      } else {
        setSuccessReport({
          referenceCode: data.referenceCode || "LR-89412",
          reportId: data.reportId || "lr-89412",
          confidence: data.simulatedMatch?.confidence || 92,
        });
        setLoading(false);
      }
    } catch {
      setError("An unexpected network error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Header */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>

          <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 border border-rose-200/60 px-3 py-1 rounded-full uppercase">
            LOST BELONGING INTAKE
          </span>
        </div>

        {/* Page Title & Tagline */}
        <FadeIn className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
            Report a Lost Belonging
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
            Register your lost item across India&apos;s unified 28 states &amp; 8 UTs network. Zero-PII protects your phone and private identity while AI scours transit corridors.
          </p>
        </FadeIn>

        {/* Stepper Progress Bar */}
        {!successReport && (
          <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs">
            <div className="grid grid-cols-5 gap-2 text-center">
              {STEPS.map((s) => (
                <div
                  key={s.id}
                  className={`flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs font-semibold transition-all ${
                    currentStep === s.id
                      ? "bg-slate-950 text-white shadow-xs"
                      : currentStep > s.id
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                      : "text-slate-400 bg-slate-50"
                  }`}
                >
                  <span className="hidden sm:inline font-mono">{s.id}.</span>
                  <span className="truncate">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Step Container */}
        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm space-y-6">
            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-xs text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            {successReport ? (
              /* Success Confirmation View */
              <div className="py-8 text-center space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-sm">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div className="space-y-2 max-w-md mx-auto">
                  <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3 py-1 rounded-full uppercase">
                    Report Ref: #{successReport.referenceCode}
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-950 pt-2">
                    Report Registered Successfully!
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Your lost item is now actively indexed across 28 states, 8 UTs, and verified FINDNET airport &amp; railway desks under strict Zero-PII masking.
                  </p>
                </div>

                {/* Instant Simulated AI Match Card */}
                <div className="rounded-2xl border border-slate-800 bg-[#090D1A] text-white p-5 sm:p-6 text-left max-w-lg mx-auto space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-indigo-300 font-bold">
                      <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                      Instant AI Discovery Scan
                    </span>
                    <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-bold">
                      {successReport.confidence}% Initial Match
                    </span>
                  </div>

                  <p className="text-xs text-slate-300">
                    Comparing <strong>{formData.title}</strong> against recent intake logs along the {formData.city} transit corridor.
                  </p>

                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Double-blind ownership verification active</span>
                    <span className="text-emerald-400 font-mono">Zero-PII Safe</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link href="/profile">
                    <Button variant="obsidian" className="rounded-full px-6">
                      View in My Dashboard →
                    </Button>
                  </Link>
                  <Link href="/explore">
                    <Button variant="outline" className="rounded-full px-6">
                      Browse Registry
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              /* Multi-step Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* STEP 1: ITEM DETAILS */}
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="text-lg font-bold text-slate-950">
                        Step 1: Item Classification &amp; Attributes
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Describe what was lost. AI models compare category, brand, and color vectors.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Item Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      >
                        {ITEM_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Item Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Space Black Dell XPS 15 Laptop"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Brand / Manufacturer
                        </label>
                        <input
                          type="text"
                          value={formData.brand}
                          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                          placeholder="e.g. Dell, Apple, Titan, Wildcraft"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Model / Variant
                        </label>
                        <input
                          type="text"
                          value={formData.modelName}
                          onChange={(e) => setFormData({ ...formData, modelName: e.target.value })}
                          placeholder="e.g. 9520 (32GB RAM)"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Primary Color
                        </label>
                        <input
                          type="text"
                          value={formData.primaryColor}
                          onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                          placeholder="e.g. Black"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Secondary Accent Color
                        </label>
                        <input
                          type="text"
                          value={formData.secondaryColor}
                          onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                          placeholder="e.g. Silver trim, Yellow tag"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        General Description
                      </label>
                      <textarea
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Provide details about accessories, sleeve, or visible marks (without giving away secret clues)..."
                        className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 2: LOCATION & TIME */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="text-lg font-bold text-slate-950">
                        Step 2: Location &amp; Timestamp
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Specify where and when the loss occurred. Distance ranks results without regional blocks.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          State / Union Territory *
                        </label>
                        <select
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                        >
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

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          City / District
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. Hyderabad"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Approximate Public Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.approxLocation}
                        onChange={(e) => setFormData({ ...formData, approxLocation: e.target.value })}
                        placeholder="e.g. Begumpet Airport Metro Corridor, Waiting Lounge"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                      <span className="text-[11px] text-slate-500 block">
                        This approximate location will appear on public searches. Exact coordinates are protected.
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Sensitive Private Location (Zero-PII Vault)
                      </label>
                      <input
                        type="text"
                        value={formData.sensitiveLocation}
                        onChange={(e) => setFormData({ ...formData, sensitiveLocation: e.target.value })}
                        placeholder="e.g. Seat 24A, Locker #4, or private office floor"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                      <span className="text-[11px] text-emerald-600 font-medium block">
                        🔒 Stored in private encrypted fields. Never displayed publicly.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Date Lost
                        </label>
                        <input
                          type="date"
                          value={formData.eventDate}
                          onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Approximate Time
                        </label>
                        <input
                          type="time"
                          value={formData.eventTime}
                          onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: LOSTPATH TRANSIT ROUTE */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <Compass className="h-5 w-5 text-indigo-600" />
                        <h3 className="text-lg font-bold text-slate-950">
                          Step 3: LOSTPATH Travel Corridor (Optional)
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Did you lose this item during travel? LOSTPATH traces along entire flight, train, or metro corridors.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: "FLIGHT", label: "Flight", icon: Plane },
                        { id: "TRAIN", label: "Train / Metro", icon: Train },
                        { id: "BUS", label: "Bus / Road", icon: Bus },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, transitMode: t.id, hasTransit: true })}
                          className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                            formData.transitMode === t.id
                              ? "border-indigo-600 bg-indigo-50 font-bold text-indigo-700 shadow-2xs"
                              : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <t.icon className="h-5 w-5 mb-1" />
                          <span className="text-xs">{t.label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Flight Number / Train Name / Metro Line
                      </label>
                      <input
                        type="text"
                        value={formData.transitNumber}
                        onChange={(e) => setFormData({ ...formData, transitNumber: e.target.value })}
                        placeholder="e.g. AI-102, Deccan Queen Exp, Hyderabad Blue Line"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Origin Hub / City
                        </label>
                        <input
                          type="text"
                          value={formData.originCity}
                          onChange={(e) => setFormData({ ...formData, originCity: e.target.value })}
                          placeholder="e.g. Delhi (IGI Terminal 3)"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Destination Hub / City
                        </label>
                        <input
                          type="text"
                          value={formData.destinationCity}
                          onChange={(e) => setFormData({ ...formData, destinationCity: e.target.value })}
                          placeholder="e.g. Hyderabad (RGIA)"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: SECRET CLUES & SERIAL NUMBER */}
                {currentStep === 4 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <Lock className="h-5 w-5 text-indigo-600" />
                        <h3 className="text-lg font-bold text-slate-950">
                          Step 4: Secret Identifying Clues (Zero-PII Vault)
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Provide private details only the genuine owner would know. Kept in access-controlled storage for double-blind verification.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Serial Number / IMEI (Hashed Cryptographically)
                      </label>
                      <input
                        type="text"
                        value={formData.serialNumber}
                        onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                        placeholder="e.g. C02G412... (SHA-256 hashed immediately)"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono"
                      />
                      <span className="text-[11px] text-slate-500 block">
                        Serial numbers are converted to one-way SHA-256 hashes to match found items without exposing your serial publicly.
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Secret Ownership Question
                      </label>
                      <input
                        type="text"
                        value={formData.secretQuestion}
                        onChange={(e) => setFormData({ ...formData, secretQuestion: e.target.value })}
                        placeholder="e.g. What sticker is pasted on the lower left lid?"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Your Secret Answer (Encrypted Proof)
                      </label>
                      <input
                        type="text"
                        value={formData.secretAnswer}
                        onChange={(e) => setFormData({ ...formData, secretAnswer: e.target.value })}
                        placeholder="e.g. A small yellow cartoon duck sticker"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 5: REVIEW & SUBMIT */}
                {currentStep === 5 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="text-lg font-bold text-slate-950">
                        Step 5: Review &amp; Register Report
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Verify summary details before broadcasting to the Pan-India discovery network.
                      </p>
                    </div>

                    {/* Summary Card */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                        <span className="font-bold text-slate-900 text-sm">{formData.title}</span>
                        <Badge variant="destructive">LOST REPORT</Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-slate-600">
                        <div>
                          <strong className="text-slate-900 block">Category:</strong>
                          <span>{formData.category}</span>
                        </div>
                        <div>
                          <strong className="text-slate-900 block">Brand &amp; Color:</strong>
                          <span>{formData.brand || "N/A"} · {formData.primaryColor}</span>
                        </div>
                        <div>
                          <strong className="text-slate-900 block">Location:</strong>
                          <span>{formData.approxLocation}, {formData.city}, {formData.state}</span>
                        </div>
                        <div>
                          <strong className="text-slate-900 block">Timestamp:</strong>
                          <span>{formData.eventDate} at {formData.eventTime}</span>
                        </div>
                      </div>

                      {formData.transitNumber && (
                        <div className="pt-2 border-t border-slate-200 text-indigo-700">
                          <strong>LOSTPATH Transit Corridor:</strong> {formData.transitMode} {formData.transitNumber} ({formData.originCity} → {formData.destinationCity})
                        </div>
                      )}
                    </div>

                    {/* Zero-PII Guarantee Box */}
                    <div className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4 space-y-2">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.agreeZeroPii}
                          onChange={(e) => setFormData({ ...formData, agreeZeroPii: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                        />
                        <span className="text-xs text-slate-700 leading-relaxed font-medium">
                          I confirm this lost report is truthful and agree to VASTUU&apos;s <strong>Zero-PII Public Privacy Policy</strong>. My phone number and sensitive serials remain encrypted.
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Stepper Navigation Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-700 transition-all active:scale-95"
                    >
                      ← Previous
                    </button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 5 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="rounded-full bg-slate-950 hover:bg-black text-white px-6 py-2.5 text-xs font-semibold tracking-wide shadow-md flex items-center gap-1.5 transition-all hover:scale-[1.02] active:scale-95"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading || !formData.agreeZeroPii}
                      className="rounded-full bg-indigo-600 hover:bg-indigo-500 text-white px-7 py-2.5 text-xs font-bold tracking-wide shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                      <span>{loading ? "Registering Report..." : "Submit Lost Report"}</span>
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
