"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { FadeIn } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  ShieldCheck,
  Bell,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { INDIAN_STATES } from "@/lib/constants";

export default function ProfileSettingsPage() {
  const { data: session } = useSession();

  const [name, setName] = useState(session?.user?.name || "");
  const [phone, setPhone] = useState(
    (session?.user as unknown as { phone?: string })?.phone || ""
  );
  const [state, setState] = useState(
    (session?.user as unknown as { state?: string })?.state || "Telangana"
  );
  const [city, setCity] = useState(
    (session?.user as unknown as { city?: string })?.city || "Hyderabad"
  );

  const [maskPublicName, setMaskPublicName] = useState(true);
  const [aiMatchAlerts, setAiMatchAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/profile"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>

        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-8">
            <div className="pb-4 border-b border-slate-100">
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Account &amp; Privacy Settings
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Manage your Pan-India contact details, Zero-PII preferences, and notification channels.
              </p>
            </div>

            {saved && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 flex items-center gap-2 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Your profile and Zero-PII settings have been updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Profile Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <User className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Phone Number (Private)
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Primary State / UT
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                    >
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Default City
                    </label>
                    <div className="relative flex items-center">
                      <MapPin className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Hyderabad"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Zero-PII Controls */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Zero-PII Privacy Controls
                </h3>

                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={maskPublicName}
                      onChange={(e) => setMaskPublicName(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        Mask My Name on Public Listings
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Display as &quot;Aarav S.&quot; to other citizens rather than revealing full surname publicly.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiMatchAlerts}
                      onChange={(e) => setAiMatchAlerts(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        Instant Multilingual AI Match Alerts
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Receive instant notifications when compatible items are logged along your travel corridors.
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Link href="/profile">
                  <Button variant="outline" type="button" className="rounded-full">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" variant="obsidian" className="rounded-full px-6">
                  Save Settings
                </Button>
              </div>
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
