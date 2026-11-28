"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FadeIn } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  HandHeart,
  MapPin,
  Clock,
  Building2,
  Lock,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

const STEPS = [
  { id: 1, label: "Found Item Basics" },
  { id: 2, label: "Where & When" },
  { id: 3, label: "Custody Status" },
  { id: 4, label: "Proof Challenge" },
  { id: 5, label: "Review & Submit" },
];

export default function ReportFoundPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    category: "electronics",
    brand: "",
    primaryColor: "Space Grey",
    condition: "Intact / Good Condition",
    description: "",

    state: "Delhi",
    city: "New Delhi",
    approxLocation: "IGI Airport Terminal 3 Departure Gate 28",
    eventDate: new Date().toISOString().split("T")[0],
    eventTime: "14:15",

    custodyMode: "INSTITUTIONAL_DESK", // "IN_MY_POSSESSION" | "INSTITUTIONAL_DESK"
    custodyHub: "Delhi IGI Airport Terminal 3 Lost & Found Central Desk",
    custodyDeskContact: "CISF / Terminal Lost Property Counter",

    verificationQuestion: "What is the phone case color and what airline ticket stub is inside?",
    withheldFeatures: "Ticket stub airline name and seat number",

    agreeZeroPii: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successReport, setSuccessReport] = useState<{
    referenceCode: string;
    reportId: string;
  } | null>(null);

  const nextStep = () => {
    setError(null);
    if (currentStep === 1) {
      if (!formData.title.trim() || !formData.category) {
        setError("Please enter the found item title and select a category.");
        return;
      }
    } else if (currentStep === 2) {
      if (!formData.state || !formData.approxLocation.trim()) {
        setError("Please specify the state and approximate location where found.");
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
          type: "FOUND",
          ...formData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to register found item. Please check inputs.");
        setLoading(false);
      } else {
        setSuccessReport({
          referenceCode: data.referenceCode || "FR-41092",
          reportId: data.reportId || "fr-41092",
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

          <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full uppercase">
            FOUND BELONGING INTAKE
          </span>
        </div>

        {/* Page Title & Tagline */}
        <FadeIn className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
            Report a Found Belonging
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
            Help reconnect a lost item with its rightful owner. Good Samaritans and verified FINDNET institutional custodians use this intake to record custody safely.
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
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full uppercase">
                    Intake Ref: #{successReport.referenceCode}
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-950 pt-2">
                    Found Item Logged Successfully!
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Thank you for helping reconnect belongings. This item is now indexed for matching claimants across India under double-blind verification.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left max-w-lg mx-auto space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>Safe Handover Protection Active</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    When someone claims this item, they must correctly answer your verification challenge question before custody release is authorized.
                  </p>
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
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* STEP 1: FOUND ITEM BASICS */}
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="text-lg font-bold text-slate-950">
                        Step 1: Found Item Basics &amp; Condition
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Describe the item found so owners can locate it through semantic discovery.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Category *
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
                        placeholder="e.g. Space Grey iPhone 15 Pro with Clear Case"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Brand (if recognizable)
                        </label>
                        <input
                          type="text"
                          value={formData.brand}
                          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                          placeholder="e.g. Apple, Dell, Titan, Wildcraft"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Physical Condition
                        </label>
                        <select
                          value={formData.condition}
                          onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                        >
                          <option value="Intact / Good Condition">Intact / Good Condition</option>
                          <option value="Minor Scratches / Wear">Minor Scratches / Wear</option>
                          <option value="Locked / Passcode Protected">Locked / Passcode Protected</option>
                          <option value="Damaged / Broken Screen">Damaged / Broken Screen</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Visible Description (Public)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Mention general color, size, and packaging. Withhold distinctive secret clues for the verification step..."
                        className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 2: WHERE & WHEN FOUND */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="text-lg font-bold text-slate-950">
                        Step 2: Location &amp; Timestamp Found
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Where did you find this item? Approximate vicinity helps the owner identify their travel path.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          State / UT *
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
                          City
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. New Delhi"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Approximate Location Zone *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.approxLocation}
                        onChange={(e) => setFormData({ ...formData, approxLocation: e.target.value })}
                        placeholder="e.g. IGI Airport Terminal 3 Departure Gate 28 Charging Counter"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Date Found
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
                          Time Found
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

                {/* STEP 3: CUSTODY STATUS */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-indigo-600" />
                        <h3 className="text-lg font-bold text-slate-950">
                          Step 3: Current Physical Custody
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Where is the item currently physically stored?
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, custodyMode: "INSTITUTIONAL_DESK" })}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          formData.custodyMode === "INSTITUTIONAL_DESK"
                            ? "border-indigo-600 bg-indigo-50 font-bold text-indigo-950 shadow-2xs"
                            : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <Building2 className="h-5 w-5 text-indigo-600 mb-1" />
                        <div className="text-xs font-bold text-slate-900">
                          Deposited with FINDNET Desk
                        </div>
                        <div className="text-[11px] text-slate-500 font-normal mt-0.5">
                          Airport lost-property, Railway station master, or Metro customer service counter.
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, custodyMode: "IN_MY_POSSESSION" })}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          formData.custodyMode === "IN_MY_POSSESSION"
                            ? "border-emerald-600 bg-emerald-50 font-bold text-emerald-950 shadow-2xs"
                            : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <HandHeart className="h-5 w-5 text-emerald-600 mb-1" />
                        <div className="text-xs font-bold text-slate-900">
                          In My Safe Keeping (Citizen Finder)
                        </div>
                        <div className="text-[11px] text-slate-500 font-normal mt-0.5">
                          I will hold the item until an authorized verified handover is scheduled.
                        </div>
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Custody Location / Counter Identifier
                      </label>
                      <input
                        type="text"
                        value={formData.custodyHub}
                        onChange={(e) => setFormData({ ...formData, custodyHub: e.target.value })}
                        placeholder="e.g. Delhi IGI T3 Lost Property Office / Safe public spot"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 4: VERIFICATION PROOF CHALLENGE */}
                {currentStep === 4 && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <Lock className="h-5 w-5 text-indigo-600" />
                        <h3 className="text-lg font-bold text-slate-950">
                          Step 4: Ownership Verification Challenge
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Set a secret question that only the true owner can answer to prevent fraudulent claims.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Verification Challenge Question *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.verificationQuestion}
                        onChange={(e) => setFormData({ ...formData, verificationQuestion: e.target.value })}
                        placeholder="e.g. What is inside the back compartment or what is the phone wallpaper?"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                      <span className="text-[11px] text-slate-500 block">
                        This challenge will be presented to anyone attempting to claim this item.
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Withheld Secret Details (Vault Note)
                      </label>
                      <input
                        type="text"
                        value={formData.withheldFeatures}
                        onChange={(e) => setFormData({ ...formData, withheldFeatures: e.target.value })}
                        placeholder="e.g. Airline boarding pass stub inside back case (Mr. Sharma)"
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
                        Step 5: Review &amp; Register Intake
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Confirm details before publishing to the discovery network.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                        <span className="font-bold text-slate-900 text-sm">{formData.title}</span>
                        <Badge variant="success">FOUND INTAKE</Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-slate-600">
                        <div>
                          <strong className="text-slate-900 block">Category &amp; Brand:</strong>
                          <span>{formData.category} · {formData.brand || "Unbranded"}</span>
                        </div>
                        <div>
                          <strong className="text-slate-900 block">Condition:</strong>
                          <span>{formData.condition}</span>
                        </div>
                        <div>
                          <strong className="text-slate-900 block">Location Found:</strong>
                          <span>{formData.approxLocation}, {formData.city}, {formData.state}</span>
                        </div>
                        <div>
                          <strong className="text-slate-900 block">Custody Mode:</strong>
                          <span>{formData.custodyMode.replace("_", " ")}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-200 text-slate-700">
                        <strong>Challenge Question:</strong> {formData.verificationQuestion}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4 space-y-2">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.agreeZeroPii}
                          onChange={(e) => setFormData({ ...formData, agreeZeroPii: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                        />
                        <span className="text-xs text-slate-700 leading-relaxed font-medium">
                          I agree to VASTUU&apos;s <strong>Safe Handover Charter</strong> and Zero-PII Policy. I will adhere to double-blind verification before releasing custody.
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
                      className="rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-2.5 text-xs font-bold tracking-wide shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                      <span>{loading ? "Registering Intake..." : "Submit Found Intake"}</span>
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
