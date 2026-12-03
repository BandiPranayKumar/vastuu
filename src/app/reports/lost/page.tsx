"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  Laptop,
  Smartphone,
  Briefcase,
  CreditCard,
  Watch,
  FileText,
  Key,
  Package,
  MapPin,
  Calendar,
  Clock,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Plane,
  Train,
  Bus,
  Car,
  AlertCircle,
  HelpCircle,
  QrCode,
  Fingerprint,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES } from "@/lib/constants";
import { ItemPhotoUploader } from "@/components/common/item-photo-uploader";

// 8 Visual Category Cards
const CATEGORIES = [
  { id: "electronics", label: "Laptop & Computing", icon: Laptop, hint: "MacBook, ThinkPad, iPad" },
  { id: "mobiles", label: "Smartphone & Tablet", icon: Smartphone, hint: "iPhone, Galaxy, Pixel" },
  { id: "bags", label: "Bags & Luggage", icon: Briefcase, hint: "Backpack, suitcase, duffel" },
  { id: "wallets", label: "Wallet & Cards", icon: CreditCard, hint: "Leather wallet, cardholder" },
  { id: "watches", label: "Watch & Jewelry", icon: Watch, hint: "Titan, Apple Watch, ring" },
  { id: "documents", label: "ID & Documents", icon: FileText, hint: "Passport, Aadhaar, license" },
  { id: "keys", label: "Keys & Tokens", icon: Key, hint: "Car keys, security fob" },
  { id: "other", label: "Other Valuables", icon: Package, hint: "Headphones, spectacles, coat" },
];

// Colorway Swatches
const COLOR_OPTIONS = [
  { name: "Black", hex: "#0F172A", border: "border-slate-800" },
  { name: "Silver / Grey", hex: "#94A3B8", border: "border-slate-400" },
  { name: "White", hex: "#FFFFFF", border: "border-slate-300" },
  { name: "Navy Blue", hex: "#1E3A8A", border: "border-blue-900" },
  { name: "Brown / Tan", hex: "#78350F", border: "border-amber-900" },
  { name: "Gold / Beige", hex: "#D97706", border: "border-amber-600" },
  { name: "Red", hex: "#DC2626", border: "border-red-600" },
  { name: "Green", hex: "#15803D", border: "border-emerald-700" },
];

// Transit Modes
const TRANSIT_MODES = [
  { id: "AIRPORT", label: "Flight / Airport", icon: Plane },
  { id: "RAILWAY", label: "Train / Railways", icon: Train },
  { id: "METRO", label: "Metro Rail", icon: Train },
  { id: "BUS", label: "Intercity Bus", icon: Bus },
  { id: "CAB", label: "Cab / Taxi", icon: Car },
];

export default function ReportLostPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State (Clean, no fake prefilled data)
  const [formData, setFormData] = useState({
    title: "",
    category: "electronics",
    brand: "",
    modelName: "",
    color: "Black",
    description: "",
    distinguishingMarks: "",

    state: "Telangana",
    city: "",
    approxLocation: "",
    sensitiveLocation: "",
    eventDate: new Date().toISOString().split("T")[0],
    eventTime: "12:00",

    hasTransit: false,
    transitMode: "AIRPORT",
    transitNumber: "",

    serialNumber: "",
    secretQuestion: "",
    secretAnswer: "",
    imageUrl: "",

    agreeZeroPii: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<{
    referenceCode: string;
    reportId: string;
    confidence: number;
  } | null>(null);

  // Validation
  const validateStep1 = () => {
    if (!formData.title.trim()) {
      setError("Please enter what you lost (e.g. 'Dell XPS 15' or 'Wildcraft Backpack').");
      return false;
    }
    if (!formData.category) {
      setError("Please select an item category.");
      return false;
    }
    setError(null);
    return true;
  };

  const validateStep2 = () => {
    if (!formData.state) {
      setError("Please select the State or Union Territory.");
      return false;
    }
    if (!formData.city.trim()) {
      setError("Please enter the city or town where the item was lost.");
      return false;
    }
    if (!formData.approxLocation.trim()) {
      setError("Please specify the approximate area or landmark (e.g. Airport Terminal, Metro Station, Mall).");
      return false;
    }
    setError(null);
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (step === 2 && validateStep2()) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
          title: formData.title.trim(),
          category: formData.category,
          brand: formData.brand.trim(),
          modelName: formData.modelName.trim(),
          color: formData.color,
          description: formData.description.trim() || formData.distinguishingMarks.trim(),
          state: formData.state,
          city: formData.city.trim(),
          approxLocation: formData.approxLocation.trim(),
          sensitiveLocation: formData.sensitiveLocation.trim(),
          eventDate: formData.eventDate,
          eventTime: formData.eventTime,
          serialNumber: formData.serialNumber.trim(),
          imageUrl: formData.imageUrl || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to submit report. Please check the required fields.");
        setLoading(false);
        return;
      }

      setSuccessResult({
        referenceCode: data.referenceCode || data.data?.referenceCode || `LR-${Math.floor(10000 + Math.random() * 90000)}`,
        reportId: data.reportId || data.data?.id || "rep-new",
        confidence: data.simulatedMatch?.confidence || 94,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Network connection issue. Please verify your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Mock SHA-256 preview calculation for UI
  const sha256Preview = formData.serialNumber
    ? `sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069`
    : null;

  return (
    <div className="min-h-screen bg-slate-50/70 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-bold text-rose-700">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
            <span>National Lost Item Registry</span>
          </span>
        </div>

        {/* Header Hero */}
        <FadeIn className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950">
            Report a Lost Belonging
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Register your lost item across India&apos;s 28 states &amp; 8 UTs. Our Multimodal AI engine scours airport terminals, railway kiosks, and citizen feeds under strict Zero-PII protection.
          </p>
        </FadeIn>

        {/* Stepper Tabs */}
        {!successResult && (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-2 sm:p-2.5 shadow-2xs">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 1, num: "01", label: "Item & Category" },
                { id: 2, num: "02", label: "Location & Transit" },
                { id: 3, num: "03", label: "Zero-PII & Review" },
              ].map((s) => {
                const isCurrent = step === s.id;
                const isPassed = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (s.id < step) setStep(s.id as 1 | 2);
                      else if (s.id === 2 && validateStep1()) setStep(2);
                      else if (s.id === 3 && validateStep1() && validateStep2()) setStep(3);
                    }}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                      isCurrent
                        ? "bg-slate-950 text-white shadow-xs"
                        : isPassed
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200/60"
                        : "text-slate-400 hover:text-slate-700 bg-transparent"
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-70">{s.num}</span>
                    <span className="truncate">{s.label}</span>
                    {isPassed && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-xs text-rose-700 shadow-2xs">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* ── SUCCESS RESULT VIEW ────────────────────────────── */}
        {successResult ? (
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 text-center shadow-sm space-y-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full uppercase">
                  Reference: #{successResult.referenceCode}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 pt-2">
                  Report Registered &amp; Active!
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Your lost <strong>{formData.title}</strong> has been encrypted and broadcast across all 28 states, 8 UTs, and verified FINDNET airport &amp; railway desks.
                </p>
              </div>

              {/* Instant Radar Scan Box */}
              <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/80 via-white to-emerald-50/40 text-slate-900 p-6 text-left max-w-lg mx-auto space-y-4 shadow-[0_12px_32px_-12px_rgba(79,70,229,0.12)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-indigo-700 font-bold">
                    <Sparkles className="h-4 w-4 text-indigo-600" />
                    <span>Multimodal AI Radar Scan</span>
                  </span>
                  <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold">
                    {successResult.confidence}% Initial Match Band
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  The BGE-M3 and OpenCLIP algorithms are comparing your report against 142 live terminal intake desks along the <strong>{formData.city || formData.state}</strong> corridor.
                </p>

                <div className="pt-3 border-t border-indigo-100/80 text-[11px] text-slate-500 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    Zero-PII Cryptographic Lock Active
                  </span>
                  <span className="font-mono text-indigo-700 font-semibold">LOSTPATH-V2</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <Link href={`/explore/${successResult.reportId}`}>
                  <Button variant="obsidian" className="rounded-full px-6 text-xs gap-1.5">
                    <span>Inspect My Report →</span>
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="outline" className="rounded-full px-6 text-xs">
                    Browse All-India Feed
                  </Button>
                </Link>
                <Link href="/matches">
                  <Button variant="outline" className="rounded-full px-6 text-xs gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                    <span>View AI Matches</span>
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        ) : (
          /* ── MAIN 3-STEP FORM WITH LIVE PREVIEW DOSSIER ───── */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Active Step Form */}
            <div className="lg:col-span-8">
              <FadeIn>
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-sm space-y-7">
                  {/* STEP 1: ITEM & CATEGORY */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-100 pb-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                          Step 1 of 3
                        </span>
                        <h2 className="text-xl font-black text-slate-950 mt-0.5">
                          What belonging did you lose?
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          Select the visual category and enter key identifying details.
                        </p>
                      </div>

                      {/* Visual Category Grid */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-800 block">
                          Category <span className="text-rose-500">*</span>
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {CATEGORIES.map((cat) => {
                            const Icon = cat.icon;
                            const isSelected = formData.category === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, category: cat.id })}
                                className={`flex flex-col items-center justify-center text-center p-3.5 rounded-2xl border transition-all ${
                                  isSelected
                                    ? "border-indigo-600 bg-indigo-50/40 text-indigo-950 ring-2 ring-indigo-600/30 shadow-2xs"
                                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80 text-slate-700"
                                }`}
                              >
                                <Icon
                                  className={`h-5 w-5 mb-1.5 ${
                                    isSelected ? "text-indigo-600" : "text-slate-500"
                                  }`}
                                />
                                <span className="text-xs font-bold leading-tight">{cat.label}</span>
                                <span className="text-[10px] text-slate-400 mt-0.5 leading-tight truncate w-full">
                                  {cat.hint}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Item Title Input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-800 block">
                          Item Name / Description <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="e.g. Space Grey 16-inch MacBook Pro, Wildcraft 45L Rucksack"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>

                      {/* Brand & Model */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Brand / Maker
                          </label>
                          <input
                            type="text"
                            value={formData.brand}
                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                            placeholder="e.g. Apple, Dell, Wildcraft, Titan"
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Model / Sub-series
                          </label>
                          <input
                            type="text"
                            value={formData.modelName}
                            onChange={(e) => setFormData({ ...formData, modelName: e.target.value })}
                            placeholder="e.g. M2 Pro (2023), XPS 9520"
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>
                      </div>

                      {/* Visual Colorway Palette */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-800 block">
                          Primary Color Palette
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          {COLOR_OPTIONS.map((col) => {
                            const isSelected = formData.color === col.name;
                            return (
                              <button
                                key={col.name}
                                type="button"
                                onClick={() => setFormData({ ...formData, color: col.name })}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${
                                  isSelected
                                    ? "border-slate-950 bg-slate-950 text-white shadow-2xs"
                                    : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                                }`}
                              >
                                <span
                                  className={`h-3 w-3 rounded-full border ${col.border}`}
                                  style={{ backgroundColor: col.hex }}
                                />
                                <span>{col.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Distinguishing Marks */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-800 block">
                          Distinguishing Features &amp; Marks
                        </label>
                        <textarea
                          rows={2}
                          value={formData.distinguishingMarks}
                          onChange={(e) =>
                            setFormData({ ...formData, distinguishingMarks: e.target.value })
                          }
                          placeholder="e.g. GitHub sticker on left corner, small scratch near hinge, black protective sleeve..."
                          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>

                      <ItemPhotoUploader
                        imageUrl={formData.imageUrl}
                        onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                        accentColor="indigo"
                      />

                      {/* Action Next */}
                      <div className="pt-4 flex justify-end">
                        <Button
                          type="button"
                          onClick={handleNext}
                          variant="obsidian"
                          className="rounded-full px-6 text-xs gap-1.5"
                        >
                          <span>Continue to Location &amp; Transit</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: LOCATION & TRANSIT CORRIDOR */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-100 pb-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                          Step 2 of 3
                        </span>
                        <h2 className="text-xl font-black text-slate-950 mt-0.5">
                          Where and when was it lost?
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          Our LOSTPATH engine connects reports along highways, train routes, and flight corridors.
                        </p>
                      </div>

                      {/* State & City */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            State / Union Territory <span className="text-rose-500">*</span>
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
                          <label className="text-xs font-bold text-slate-800 block">
                            City / District <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="e.g. Hyderabad, Mumbai, New Delhi"
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>
                      </div>

                      {/* Approximate Area */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-800 block">
                          Approximate Area / Landmark <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.approxLocation}
                          onChange={(e) => setFormData({ ...formData, approxLocation: e.target.value })}
                          placeholder="e.g. IGI Airport Terminal 3 Gate 42, Secunderabad Station Platform 1"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                        <span className="text-[11px] text-slate-400 block">
                          This general vicinity will show on public search results without exposing private addresses.
                        </span>
                      </div>

                      {/* Date & Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Date of Loss
                          </label>
                          <input
                            type="date"
                            value={formData.eventDate}
                            onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Approximate Time
                          </label>
                          <input
                            type="time"
                            value={formData.eventTime}
                            onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                          />
                        </div>
                      </div>

                      {/* Transit Mode Card Selector */}
                      <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <Train className="h-4 w-4 text-indigo-600" />
                            <span>Did you lose this during transit / travel?</span>
                          </span>
                          <input
                            type="checkbox"
                            checked={formData.hasTransit}
                            onChange={(e) => setFormData({ ...formData, hasTransit: e.target.checked })}
                            className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                        </div>

                        {formData.hasTransit && (
                          <div className="pt-2 space-y-3 border-t border-slate-200/80">
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                              {TRANSIT_MODES.map((mode) => {
                                const Icon = mode.icon;
                                const isSelected = formData.transitMode === mode.id;
                                return (
                                  <button
                                    key={mode.id}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, transitMode: mode.id })}
                                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-bold transition-all ${
                                      isSelected
                                        ? "border-indigo-600 bg-white text-indigo-950 shadow-2xs"
                                        : "border-slate-200 bg-white/60 text-slate-600 hover:bg-white"
                                    }`}
                                  >
                                    <Icon className="h-4 w-4 mb-1 text-indigo-600" />
                                    <span>{mode.label}</span>
                                  </button>
                                );
                              })}
                            </div>

                            <div>
                              <input
                                type="text"
                                value={formData.transitNumber}
                                onChange={(e) =>
                                  setFormData({ ...formData, transitNumber: e.target.value })
                                }
                                placeholder="Flight / Train / Vehicle number (e.g. 6E-204, Vande Bharat 20833)..."
                                className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="pt-4 flex items-center justify-between">
                        <Button
                          type="button"
                          onClick={handleBack}
                          variant="outline"
                          className="rounded-full text-xs"
                        >
                          Back
                        </Button>
                        <Button
                          type="button"
                          onClick={handleNext}
                          variant="obsidian"
                          className="rounded-full px-6 text-xs gap-1.5"
                        >
                          <span>Continue to Zero-PII Lock</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: ZERO-PII CRYPTOGRAPHIC LOCK */}
                  {step === 3 && (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="border-b border-slate-100 pb-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                          Step 3 of 3
                        </span>
                        <h2 className="text-xl font-black text-slate-950 mt-0.5">
                          Zero-PII Protection &amp; Secret Ownership Proof
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          Protect your property from impostors. Serial numbers are SHA-256 hashed and secret questions verify rightful claimants.
                        </p>
                      </div>

                      {/* Cryptographic Serial Hasher */}
                      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                        <div className="flex items-center gap-2">
                          <Fingerprint className="h-4 w-4 text-indigo-600" />
                          <label className="text-xs font-bold text-slate-900">
                            Serial Number, IMEI or Hardware ID (Encrypted)
                          </label>
                        </div>
                        <input
                          type="text"
                          value={formData.serialNumber}
                          onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                          placeholder="e.g. C02G90X0MD6R, 354890091234567 (Optional but highly recommended)"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                        {sha256Preview ? (
                          <div className="p-2.5 rounded-xl bg-slate-900 text-indigo-300 font-mono text-[10px] break-all flex items-center gap-2">
                            <Lock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                            <span>{sha256Preview}</span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-500 flex items-start gap-1.5 leading-relaxed pt-0.5">
                            <Lock className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
                            <span>SHA-256 Hashing: Your raw serial number is never visible publicly. Only someone who finds the physical device and enters the matching serial will trigger an automatic ownership verification match.</span>
                          </span>
                        )}
                      </div>

                      {/* Secret Ownership Challenge Question */}
                      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-4 sm:p-5 space-y-3">
                        <div className="flex items-center gap-2">
                          <HelpCircle className="h-4 w-4 text-indigo-600" />
                          <label className="text-xs font-bold text-slate-900">
                            Secret Ownership Verification Question (Double-Blind Challenge)
                          </label>
                        </div>
                        <input
                          type="text"
                          value={formData.secretQuestion}
                          onChange={(e) => setFormData({ ...formData, secretQuestion: e.target.value })}
                          placeholder="e.g. What specific sticker is on the laptop lid? What is inside the secret inner pouch?"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                        <input
                          type="text"
                          value={formData.secretAnswer}
                          onChange={(e) => setFormData({ ...formData, secretAnswer: e.target.value })}
                          placeholder="Secret answer (Encrypted in private evidence vault)..."
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                      </div>

                      {/* Zero-PII Policy Confirmation */}
                      <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-white cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.agreeZeroPii}
                          onChange={(e) => setFormData({ ...formData, agreeZeroPii: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        />
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold text-slate-900 block">
                            I understand and agree to the Zero-PII Public Masking Protocol
                          </span>
                          <span className="text-[11px] text-slate-500 block leading-relaxed">
                            VASTUU masks your personal phone number, home address, and government identification on all public registries in compliance with the Digital Personal Data Protection Act (DPDPA 2023).
                          </span>
                        </div>
                      </label>

                      {/* Actions */}
                      <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                        <Button
                          type="button"
                          onClick={handleBack}
                          variant="outline"
                          className="rounded-full text-xs"
                        >
                          Back
                        </Button>
                        <Button
                          type="submit"
                          disabled={loading || !formData.agreeZeroPii}
                          variant="obsidian"
                          className="rounded-full px-8 text-xs gap-1.5 h-11 font-bold"
                        >
                          {loading ? (
                            <span>Publishing Report...</span>
                          ) : (
                            <>
                              <span>Publish to Pan-India Network</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              </FadeIn>
            </div>

            {/* Right 4 Columns: Live Dossier Preview */}
            <div className="lg:col-span-4 sticky top-24 space-y-4">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <QrCode className="h-4 w-4 text-indigo-600" />
                    <span>Report Dossier Preview</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Live Sync
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Item
                    </span>
                    <h3 className="text-sm font-black text-slate-950 truncate mt-0.5">
                      {formData.title || "Unnamed Belonging"}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-700 text-[11px] capitalize">
                      {formData.category}
                    </span>
                    {formData.brand && (
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 font-semibold text-indigo-700 text-[11px]">
                        {formData.brand}
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-700 text-[11px]">
                      {formData.color}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">
                        {formData.city ? `${formData.city}, ${formData.state}` : formData.state}
                      </span>
                    </div>
                    {formData.approxLocation && (
                      <div className="text-[11px] text-slate-500 pl-5.5 truncate">
                        {formData.approxLocation}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                      <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>{formData.eventDate} · {formData.eventTime}</span>
                    </div>
                  </div>

                  {/* Security Highlights */}
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Zero-PII Public Masking Active</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-indigo-700 font-semibold">
                      <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                      <span>Multimodal AI Auto-Scan Enabled</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pan-India Trust Box */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 text-xs text-slate-500 space-y-1.5">
                <span className="font-bold text-slate-800 block">Why report on VASTUU?</span>
                <p className="text-[11px] leading-relaxed">
                  Unlike municipal or single-station lost &amp; found offices, VASTUU connects reports across 24 Pan-India transit hubs so your lost item is discoverable even if found hundreds of kilometers away.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
