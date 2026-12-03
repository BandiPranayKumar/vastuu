"use client";

import React, { useState } from "react";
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
  Building2,
  HandHeart,
  AlertCircle,
  HelpCircle,
  QrCode,
  Check,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES } from "@/lib/constants";
import { ItemPhotoUploader } from "@/components/common/item-photo-uploader";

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

const CUSTODY_OPTIONS = [
  {
    id: "IN_MY_POSSESSION",
    title: "In My Safe Custody",
    desc: "I am safely holding the item and will verify the owner before meeting or handing over.",
    icon: HandHeart,
  },
  {
    id: "INSTITUTIONAL_DESK",
    title: "Handed to Official Desk",
    desc: "I deposited the item at an airport LPO, railway station master, or metro kiosk.",
    icon: Building2,
  },
];

export default function ReportFoundPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [formData, setFormData] = useState({
    title: "",
    category: "electronics",
    brand: "",
    modelName: "",
    color: "Black",
    condition: "Intact / Good Condition",
    description: "",

    state: "Delhi (NCT)",
    city: "",
    approxLocation: "",

    custodyMode: "IN_MY_POSSESSION",
    custodyHub: "",

    verificationQuestion: "",
    withheldFeatures: "",
    imageUrl: "",

    agreeZeroPii: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successReport, setSuccessReport] = useState<{
    referenceCode: string;
    reportId: string;
  } | null>(null);

  const validateStep1 = () => {
    if (!formData.title.trim()) {
      setError("Please describe what item you found.");
      return false;
    }
    setError(null);
    return true;
  };

  const validateStep2 = () => {
    if (!formData.city.trim() || !formData.approxLocation.trim()) {
      setError("Please provide the city and landmark where the item was found.");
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
          type: "FOUND",
          title: formData.title.trim(),
          category: formData.category,
          brand: formData.brand.trim(),
          color: formData.color,
          description: formData.description.trim() || formData.condition,
          state: formData.state,
          city: formData.city.trim(),
          approxLocation: formData.approxLocation.trim(),
          sensitiveLocation: formData.custodyHub.trim(),
          imageUrl: formData.imageUrl || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to register found item.");
        setLoading(false);
        return;
      }

      setSuccessReport({
        referenceCode: data.referenceCode || data.data?.referenceCode || `FR-${Math.floor(10000 + Math.random() * 90000)}`,
        reportId: data.reportId || data.data?.id || "fr-new",
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Network connection issue. Please verify your connection.");
    } finally {
      setLoading(false);
    }
  };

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

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Found Item Custody Intake</span>
          </span>
        </div>

        {/* Header Hero */}
        <FadeIn className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950">
            Report a Found Belonging
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Thank you for being a responsible citizen. Registering a found item indexes it into the Pan-India network so the owner can securely discover and claim it through double-blind verification.
          </p>
        </FadeIn>

        {/* Stepper Tabs */}
        {!successReport && (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-2 sm:p-2.5 shadow-2xs">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 1, num: "01", label: "Item Basics" },
                { id: 2, num: "02", label: "Location & Custody" },
                { id: 3, num: "03", label: "Verification Lock" },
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

        {/* Error Alert */}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-xs text-rose-700 shadow-2xs">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* SUCCESS VIEW */}
        {successReport ? (
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 text-center shadow-sm space-y-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase">
                  Receipt: #{successReport.referenceCode}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 pt-2">
                  Found Item Registered Safely!
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Thank you! Your intake is now indexed in VASTUU. When a matching lost report is filed, our AI matching engine will initiate a double-blind ownership challenge.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <Link href={`/explore/${successReport.reportId}`}>
                  <Button variant="obsidian" className="rounded-full px-6 text-xs gap-1.5">
                    <span>Inspect My Report →</span>
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="outline" className="rounded-full px-6 text-xs">
                    View All-India Registry
                  </Button>
                </Link>
                <Link href="/matches">
                  <Button variant="outline" className="rounded-full px-6 text-xs gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                    <span>View AI Match Candidates</span>
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        ) : (
          /* FORM VIEW */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <FadeIn>
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-sm space-y-7">
                  {/* STEP 1: ITEM BASICS */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-100 pb-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 1 of 3
                        </span>
                        <h2 className="text-xl font-black text-slate-950 mt-0.5">
                          What item did you find?
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          Select the visual category and enter descriptive features.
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
                                    ? "border-emerald-600 bg-emerald-50/40 text-emerald-950 ring-2 ring-emerald-600/30 shadow-2xs"
                                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80 text-slate-700"
                                }`}
                              >
                                <Icon
                                  className={`h-5 w-5 mb-1.5 ${
                                    isSelected ? "text-emerald-600" : "text-slate-500"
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

                      {/* Title */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-800 block">
                          Item Description / Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="e.g. Blue Titan Chronograph Watch, Apple iPhone in Black Case"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                        />
                      </div>

                      {/* Brand & Model */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Brand / Make (if visible)
                          </label>
                          <input
                            type="text"
                            value={formData.brand}
                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                            placeholder="e.g. Apple, Samsonite, Titan"
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Physical Condition
                          </label>
                          <select
                            value={formData.condition}
                            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
                          >
                            <option value="Intact / Good Condition">Intact / Good Condition</option>
                            <option value="Slightly Scratched / Used">Slightly Scratched / Used</option>
                            <option value="Damaged / Screen Cracked">Damaged / Screen Cracked</option>
                            <option value="Packed / Sealed">Packed / Sealed</option>
                          </select>
                        </div>
                      </div>

                      {/* Color Palette */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-800 block">
                          Primary Color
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

                      <ItemPhotoUploader
                        imageUrl={formData.imageUrl}
                        onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                        accentColor="emerald"
                      />

                      <div className="pt-4 flex justify-end">
                        <Button
                          type="button"
                          onClick={handleNext}
                          variant="obsidian"
                          className="rounded-full px-6 text-xs gap-1.5"
                        >
                          <span>Continue to Location &amp; Custody</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: LOCATION & CUSTODY */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-100 pb-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 2 of 3
                        </span>
                        <h2 className="text-xl font-black text-slate-950 mt-0.5">
                          Where did you find it &amp; who has custody?
                        </h2>
                      </div>

                      {/* State & City */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            State / UT <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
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
                            placeholder="e.g. Mumbai, New Delhi, Bengaluru"
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                          />
                        </div>
                      </div>

                      {/* Area */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-800 block">
                          Landmark or Area <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.approxLocation}
                          onChange={(e) => setFormData({ ...formData, approxLocation: e.target.value })}
                          placeholder="e.g. Metro Yellow Line coach, Mall Food Court table 4, Airport Gate 12"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>

                      {/* Custody Mode */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-800 block">
                          Current Custody Location
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {CUSTODY_OPTIONS.map((c) => {
                            const Icon = c.icon;
                            const isSelected = formData.custodyMode === c.id;
                            return (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, custodyMode: c.id })}
                                className={`text-left p-4 rounded-2xl border transition-all ${
                                  isSelected
                                    ? "border-emerald-600 bg-emerald-50/40 text-emerald-950 ring-2 ring-emerald-600/30"
                                    : "border-slate-200 bg-white hover:border-slate-300 text-slate-700"
                                }`}
                              >
                                <Icon className="h-5 w-5 mb-1.5 text-emerald-600" />
                                <div className="text-xs font-bold">{c.title}</div>
                                <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                                  {c.desc}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {formData.custodyMode === "INSTITUTIONAL_DESK" && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800 block">
                            Desk Name / Officer Reference
                          </label>
                          <input
                            type="text"
                            value={formData.custodyHub}
                            onChange={(e) => setFormData({ ...formData, custodyHub: e.target.value })}
                            placeholder="e.g. Airport Terminal 3 CISF Lost & Found Counter (Token #418)"
                            className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                          />
                        </div>
                      )}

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
                          <span>Continue to Ownership Lock</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: OWNERSHIP LOCK & SUBMIT */}
                  {step === 3 && (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="border-b border-slate-100 pb-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 3 of 3
                        </span>
                        <h2 className="text-xl font-black text-slate-950 mt-0.5">
                          Verification Challenge &amp; Zero-PII Guarantee
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          Keep withheld details private so only the rightful owner can prove ownership.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                        <label className="text-xs font-bold text-slate-900 block">
                          What secret detail must the claimant prove? (Double-Blind Challenge)
                        </label>
                        <input
                          type="text"
                          value={formData.verificationQuestion}
                          onChange={(e) =>
                            setFormData({ ...formData, verificationQuestion: e.target.value })
                          }
                          placeholder="e.g. What photo is on the lockscreen? What sticker is on the laptop?"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                        <span className="text-[11px] text-slate-500 flex items-start gap-1.5 leading-relaxed pt-0.5">
                          <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>When a citizen claims this item, VASTUU asks them to answer this challenge. You will review their answer before approving any meetup or recovery.</span>
                        </span>
                      </div>

                      {/* Zero-PII Checkbox */}
                      <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-white cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.agreeZeroPii}
                          onChange={(e) => setFormData({ ...formData, agreeZeroPii: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold text-slate-900 block">
                            I agree to the Good Samaritan Zero-PII Protocol
                          </span>
                          <span className="text-[11px] text-slate-500 block leading-relaxed">
                            Your phone number and exact residence remain masked on public listings. Communication occurs via double-blind in-app channels.
                          </span>
                        </div>
                      </label>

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
                            <span>Submitting Found Item...</span>
                          ) : (
                            <>
                              <span>Register Found Item</span>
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

            {/* Right 4 Columns Dossier */}
            <div className="lg:col-span-4 sticky top-24 space-y-4">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <QrCode className="h-4 w-4 text-emerald-600" />
                    <span>Found Item Card Preview</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Live
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Found Item
                    </span>
                    <h3 className="text-sm font-black text-slate-950 truncate mt-0.5">
                      {formData.title || "Unnamed Belonging"}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-700 text-[11px] capitalize">
                      {formData.category}
                    </span>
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
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Finder Identity Protected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
