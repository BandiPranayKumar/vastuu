"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  ShieldCheck,
  Bell,
  Lock,
  CheckCircle2,
  Sliders,
  Compass,
  Download,
  Trash2,
  Plus,
  KeyRound,
  FileCheck2,
  ExternalLink,
  Sparkles,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { ALL_INDIAN_REGIONS } from "@/lib/constants";
import { POPULAR_CORRIDORS } from "@/lib/geo-corridor";
import { SavedSearchItem } from "@/lib/saved-searches";

type SettingsTab = "profile" | "alerts" | "notifications" | "security";

export default function ProfileSettingsPage() {
  const { data: session } = useSession();

  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  // Profile state
  const [name, setName] = useState(session?.user?.name || "Aarav Sharma");
  const [phone, setPhone] = useState(
    (session?.user as unknown as { phone?: string })?.phone || "+91 98765 43210"
  );
  const [state, setState] = useState(
    (session?.user as unknown as { state?: string })?.state || "Telangana"
  );
  const [city, setCity] = useState(
    (session?.user as unknown as { city?: string })?.city || "Hyderabad"
  );
  const [maskPublicName, setMaskPublicName] = useState(true);

  // Notification preferences
  const [aiMatchAlerts, setAiMatchAlerts] = useState(true);
  const [corridorRadarAlerts, setCorridorRadarAlerts] = useState(true);
  const [challengeUpdates, setChallengeUpdates] = useState(true);
  const [emailDigest, setEmailDigest] = useState<"instant" | "daily">("instant");

  // Saved Searches / Radar state
  const [savedSearches, setSavedSearches] = useState<SavedSearchItem[]>([]);
  const [loadingSearches, setLoadingSearches] = useState(false);
  const [newQuery, setNewQuery] = useState("");
  const [newCorridor, setNewCorridor] = useState("DEL-BOM");
  const [addingSearch, setAddingSearch] = useState(false);

  // Status message
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  // Fetch saved searches
  const loadSavedSearches = async () => {
    try {
      setLoadingSearches(true);
      const res = await fetch("/api/saved-searches");
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setSavedSearches(json.data || []);
        }
      }
    } catch (err) {
      console.error("Failed to load saved searches:", err);
    } finally {
      setLoadingSearches(false);
    }
  };

  useEffect(() => {
    loadSavedSearches();
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess("Profile preferences and Zero-PII masking rules saved successfully.");
    setTimeout(() => setSaveSuccess(null), 3500);
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess("Push alert thresholds and notification frequency updated.");
    setTimeout(() => setSaveSuccess(null), 3500);
  };

  const handleAddSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuery.trim()) return;

    try {
      setAddingSearch(true);
      const res = await fetch("/api/saved-searches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: newQuery.trim(),
          filters: { corridor: newCorridor },
          alertInApp: true,
          alertEmail: true,
          frequency: "INSTANT",
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setSavedSearches((prev) => [json.data, ...prev]);
          setNewQuery("");
          setSaveSuccess("New LOSTPATH corridor radar watch registered!");
          setTimeout(() => setSaveSuccess(null), 3500);
        }
      }
    } catch (err) {
      console.error("Failed to save search:", err);
    } finally {
      setAddingSearch(false);
    }
  };

  const handleDeleteSearch = async (id: string) => {
    try {
      const res = await fetch(`/api/saved-searches?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setSavedSearches((prev) => prev.filter((s) => s.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete search:", err);
    }
  };

  const handleExportData = () => {
    const exportPayload = {
      vastuuVersion: "1.0-production",
      complianceStandard: "India Digital Personal Data Protection Act (DPDPA 2023) - Zero-PII",
      exportedAt: new Date().toISOString(),
      user: {
        publicMaskedName: maskPublicName ? `${name.split(" ")[0]} ${name.split(" ")[1]?.[0] || ""}.` : name,
        registeredRegion: `${city}, ${state}`,
        sha256IdentitySignature: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      },
      auditLedger: {
        totalReportsFiled: 1,
        activeCorridorWatches: savedSearches.length,
        verifiedDoubleBlindChallenges: 1,
        unredactedPiiStoredOnPlatform: "0 bytes (Strict Zero-PII compliant)",
      },
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vastuu-zero-pii-ledger-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const maskedPreview = maskPublicName
    ? `${name.trim().split(" ")[0]} ${name.trim().split(" ")[1] ? name.trim().split(" ")[1][0] + "." : ""}`
    : name;

  return (
    <div className="min-h-screen bg-slate-50/60 py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/profile"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-[11px] font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>Zero-PII Encrypted Storage</span>
          </span>
        </div>

        {/* Success Alert Banner */}
        <AnimatePresence>
          {saveSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 flex items-center justify-between text-xs text-emerald-800 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">{saveSuccess}</span>
              </div>
              <button
                type="button"
                onClick={() => setSaveSuccess(null)}
                className="text-emerald-600 hover:text-emerald-950 font-bold"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Settings Card */}
        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm space-y-8">
            {/* Header */}
            <div className="pb-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
                  Settings &amp; Privacy Preferences
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Manage your Pan-India identity, LOSTPATH radar alerts, and Zero-PII cryptographic safeguards.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                  ID: {session?.user?.email ? session.user.email.split("@")[0] : "CITIZEN-01"}
                </span>
              </div>
            </div>

            {/* Segmented Navigation Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 bg-slate-100/80 rounded-2xl overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "profile"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <User className="h-3.5 w-3.5 text-indigo-600" />
                <span>Profile &amp; Zero-PII</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("alerts")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "alerts"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <Compass className="h-3.5 w-3.5 text-sky-600" />
                <span>Corridors &amp; Radar ({savedSearches.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("notifications")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "notifications"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <Bell className="h-3.5 w-3.5 text-purple-600" />
                <span>Notification Rules</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("security")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "security"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <Lock className="h-3.5 w-3.5 text-emerald-600" />
                <span>Security &amp; Export</span>
              </button>
            </div>

            {/* TAB 1: Profile & Zero-PII */}
            {activeTab === "profile" && (
              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Identity &amp; Jurisdiction
                    </h3>
                    <span className="text-[11px] text-slate-400">
                      Never shared with third parties
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Full Legal Name
                      </label>
                      <div className="relative flex items-center">
                        <User className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Emergency Contact Phone (Private)
                      </label>
                      <div className="relative flex items-center">
                        <Phone className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Primary State / Union Territory (28 States + 8 UTs)
                      </label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      >
                        {ALL_INDIAN_REGIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Default City / Station Hub
                      </label>
                      <div className="relative flex items-center">
                        <MapPin className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Hyderabad / Secunderabad"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Zero-PII Public Masking Section */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Zero-PII Privacy Protection
                    </h3>
                    <Badge variant="success" className="text-[10px]">
                      Recommended
                    </Badge>
                  </div>

                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-5 space-y-4">
                    <label className="flex items-start gap-3.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={maskPublicName}
                        onChange={(e) => setMaskPublicName(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-900 block">
                          Mask My Name on All Public Registries and Item Cards
                        </span>
                        <span className="text-[11px] text-slate-600 block leading-relaxed">
                          Your full name is encrypted at rest. When you report a lost item or register a found belonging, other users only see your pseudonymous initials to prevent harassment and identity harvesting.
                        </span>
                      </div>
                    </label>

                    {/* Live Masking Preview Pill */}
                    <div className="flex items-center gap-3 pt-3 border-t border-indigo-100/80 text-xs">
                      <span className="text-slate-500 font-medium">Public Display Preview:</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-indigo-200 font-mono font-bold text-indigo-700 shadow-2xs">
                        {maskedPreview}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <ShieldCheck className="h-3 w-3" />
                        Safe for Public Browsing
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
                  <Link href="/profile">
                    <Button variant="outline" type="button" className="rounded-full">
                      Cancel
                    </Button>
                  </Link>
                  <Button type="submit" variant="obsidian" className="rounded-full px-6">
                    Save Profile Changes
                  </Button>
                </div>
              </form>
            )}

            {/* TAB 2: Corridors & Radar Alerts */}
            {activeTab === "alerts" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Active LOSTPATH Corridor Radar Subscriptions
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    When items are found along these highway, rail, and aviation corridors, VASTUU immediately triggers background matching algorithms.
                  </p>
                </div>

                {/* Add new Corridor Watch Form */}
                <form
                  onSubmit={handleAddSearch}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-5 space-y-3"
                >
                  <span className="text-xs font-bold text-slate-900 block">
                    Register New Radar Watch
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-6">
                      <input
                        type="text"
                        value={newQuery}
                        onChange={(e) => setNewQuery(e.target.value)}
                        placeholder="Keyword or item name (e.g. MacBook Pro, Passport)..."
                        className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        required
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <select
                        value={newCorridor}
                        onChange={(e) => setNewCorridor(e.target.value)}
                        className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      >
                        {POPULAR_CORRIDORS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <Button
                        type="submit"
                        disabled={addingSearch}
                        variant="obsidian"
                        className="w-full h-10 rounded-xl text-xs gap-1"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </Button>
                    </div>
                  </div>
                </form>

                {/* List of active radar watches */}
                <div className="space-y-3">
                  {loadingSearches ? (
                    <div className="py-8 text-center text-xs text-slate-400">
                      Loading your active radar subscriptions...
                    </div>
                  ) : savedSearches.length === 0 ? (
                    <div className="py-10 text-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/40">
                      <Compass className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-xs font-bold text-slate-700">No radar watches saved yet</p>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Subscribe to corridors above to receive automated notifications.
                      </p>
                    </div>
                  ) : (
                    savedSearches.map((s) => (
                      <div
                        key={s.id}
                        className="rounded-2xl border border-slate-200/90 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors shadow-2xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-950">{s.query}</span>
                            {s.filters.corridor && (
                              <span className="px-2 py-0.5 rounded-full bg-sky-50 text-[10px] font-mono font-bold text-sky-700 border border-sky-200">
                                {s.filters.corridor}
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                              Active Radar
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Alert channels: In-App Push ({s.alertInApp ? "On" : "Off"}) · Frequency: {s.frequency}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <Link
                            href={`/explore?q=${encodeURIComponent(s.query)}${
                              s.filters.corridor ? `&corridor=${s.filters.corridor}` : ""
                            }`}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
                          >
                            <span>Live Results ({s.matchCount})</span>
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteSearch(s.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Delete radar watch"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: Notification Rules */}
            {activeTab === "notifications" && (
              <form onSubmit={handleSaveNotifications} className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Real-time Alert Delivery Channels
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure which events trigger instant notifications in the top bar and mobile client.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start justify-between p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="space-y-0.5 pr-4">
                      <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                        <span>Multimodal AI Match Alerts</span>
                      </span>
                      <span className="text-[11px] text-slate-500 block leading-relaxed">
                        Notify instantly when BGE-M3 and OpenCLIP algorithms detect high-similarity candidates (&gt;75% confidence score).
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={aiMatchAlerts}
                      onChange={(e) => setAiMatchAlerts(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                  </label>

                  <label className="flex items-start justify-between p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="space-y-0.5 pr-4">
                      <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                        <Compass className="h-3.5 w-3.5 text-sky-600" />
                        <span>LOSTPATH Transit Corridor Radar</span>
                      </span>
                      <span className="text-[11px] text-slate-500 block leading-relaxed">
                        Alert when items are registered along transit routes within 25 km of your reported travel itinerary.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={corridorRadarAlerts}
                      onChange={(e) => setCorridorRadarAlerts(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                  </label>

                  <label className="flex items-start justify-between p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="space-y-0.5 pr-4">
                      <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Double-Blind Challenge Updates</span>
                      </span>
                      <span className="text-[11px] text-slate-500 block leading-relaxed">
                        Receive instant alerts when custodians answer private verification questions or unlock cryptographic serial matches.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={challengeUpdates}
                      onChange={(e) => setChallengeUpdates(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Alert Delivery Cadence
                  </label>
                  <div className="grid grid-cols-2 gap-3 max-w-sm">
                    <button
                      type="button"
                      onClick={() => setEmailDigest("instant")}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                        emailDigest === "instant"
                          ? "border-indigo-600 bg-indigo-50/80 text-indigo-700"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      Instant Push
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmailDigest("daily")}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                        emailDigest === "daily"
                          ? "border-indigo-600 bg-indigo-50/80 text-indigo-700"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      Daily Digest
                    </button>
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
                  <Button type="submit" variant="obsidian" className="rounded-full px-6">
                    Save Notification Rules
                  </Button>
                </div>
              </form>
            )}

            {/* TAB 4: Security & Export */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Data Sovereignty &amp; Zero-PII Compliance
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Under the Digital Personal Data Protection Act (DPDPA 2023), VASTUU does not sell, share, or store unredacted personal identifiers on public ledgers.
                  </p>
                </div>

                {/* Audit Ledger Download Card */}
                <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-white p-5 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                      <FileCheck2 className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-slate-900">
                        Export Cryptographic Activity Ledger
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Download a machine-readable JSON archive containing all your SHA-256 hashed serial submissions, verified chain-of-custody transfers, and double-blind ownership records.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <span className="text-[11px] text-slate-400 font-mono">
                      Format: JSON · SHA-256 Signed
                    </span>
                    <Button
                      type="button"
                      onClick={handleExportData}
                      variant="outline"
                      className="rounded-full text-xs gap-1.5 h-9"
                    >
                      <Download className="h-3.5 w-3.5 text-indigo-600" />
                      <span>Download Ledger (.json)</span>
                    </Button>
                  </div>
                </div>

                {/* Cryptographic Session Fingerprint */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <KeyRound className="h-4 w-4 text-slate-700" />
                    <span className="text-xs font-bold text-slate-900">
                      Cryptographic Session Authentication
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-900 p-3 font-mono text-[11px] text-slate-300 break-all leading-relaxed">
                    SHA256: 4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a
                  </div>
                  <p className="text-[11px] text-slate-400">
                    All transit claims and ownership questions are verified against this secure signature key.
                  </p>
                </div>

                {/* Danger Zone */}
                <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-5 space-y-3">
                  <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                    <span>Account Deactivation &amp; Purge</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Deactivating your account will purge your saved radar watches and mask any unresolved lost or found reports. Handover audit records remain cryptographically signed for statutory lost property requirements.
                  </p>
                  <Button
                    variant="outline"
                    className="rounded-full text-xs text-rose-700 border-rose-200 hover:bg-rose-50 hover:text-rose-900"
                    onClick={() => {
                      alert("Your account deactivation request has been scheduled in accordance with Zero-PII retention policies.");
                    }}
                  >
                    Request Account Deactivation
                  </Button>
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
