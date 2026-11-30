"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import {
  Building2,
  Plane,
  Train,
  School,
  Hotel,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  FileCheck,
  Lock,
  ArrowRight,
  ExternalLink,
  Search,
  Sparkles,
  MapPin,
  ChevronRight,
  Clock,
  KeyRound,
  ShieldAlert,
  Send,
  Plus,
} from "lucide-react";
import { ALL_INDIAN_REGIONS } from "@/lib/constants";

interface InstitutionDesk {
  id: string;
  name: string;
  category: "AIRPORT" | "RAILWAY" | "METRO" | "CAMPUS" | "HOTEL";
  city: string;
  state: string;
  terminalCode: string;
  activeItemsInCustody: number;
  contactDesk: string;
  status: "ONLINE" | "SYNCHRONIZED";
  recentIntake: string;
}

const INSTITUTION_DESKS: InstitutionDesk[] = [
  {
    id: "desk-del-t3",
    name: "Indira Gandhi International Airport (T3)",
    category: "AIRPORT",
    city: "New Delhi",
    state: "Delhi",
    terminalCode: "DEL-T3-LPO",
    activeItemsInCustody: 48,
    contactDesk: "Security Hall & Baggage Reclaim Bureau",
    status: "ONLINE",
    recentIntake: "Dell XPS 15 (9520) Silver · Locker A-14",
  },
  {
    id: "desk-bom-csmt",
    name: "CSMT Central Lost Property Bureau",
    category: "RAILWAY",
    city: "Mumbai",
    state: "Maharashtra",
    terminalCode: "CR-CSMT-CUS",
    activeItemsInCustody: 34,
    contactDesk: "Station Superintendent Custody Office",
    status: "SYNCHRONIZED",
    recentIntake: "Wildcraft 45L Rucksack · Safe Room 2",
  },
  {
    id: "desk-blr-t1",
    name: "Kempegowda International Airport (T1 & T2)",
    category: "AIRPORT",
    city: "Bengaluru",
    state: "Karnataka",
    terminalCode: "BLR-BIAL-LP",
    activeItemsInCustody: 62,
    contactDesk: "Terminal Operations Lost & Found Cell",
    status: "ONLINE",
    recentIntake: "iPhone 15 Pro Max · Vault Locker 8",
  },
  {
    id: "desk-del-dmrc",
    name: "DMRC Kashmere Gate Custodial Hub",
    category: "METRO",
    city: "Delhi",
    state: "Delhi",
    terminalCode: "DMRC-KG-NET",
    activeItemsInCustody: 29,
    contactDesk: "Interchange Lost Property Kiosk",
    status: "ONLINE",
    recentIntake: "Samsonite Cabin Trolley · Kiosk Rack 3",
  },
  {
    id: "desk-iisc-blr",
    name: "Indian Institute of Science Central Custody",
    category: "CAMPUS",
    city: "Bengaluru",
    state: "Karnataka",
    terminalCode: "IISC-SEC-01",
    activeItemsInCustody: 18,
    contactDesk: "Main Gate Security & Property Vault",
    status: "SYNCHRONIZED",
    recentIntake: "Scientific Calculator & Key Ring · Locker 11",
  },
  {
    id: "desk-ccu-hwh",
    name: "Howrah Junction Division Custodial Desk",
    category: "RAILWAY",
    city: "Kolkata",
    state: "West Bengal",
    terminalCode: "ER-HWH-DIV",
    activeItemsInCustody: 41,
    contactDesk: "Platform 8 Station Master Reclaim Cell",
    status: "ONLINE",
    recentIntake: "Titan Edge Slim Watch · Secure Cabinet B",
  },
];

export default function FindnetPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchFilter, setSearchFilter] = useState("");
  const [selectedDesk, setSelectedDesk] = useState<InstitutionDesk | null>(INSTITUTION_DESKS[0]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Application form state
  const [orgName, setOrgName] = useState("");
  const [orgType, setOrgType] = useState("Airport");
  const [orgState, setOrgState] = useState("Delhi");
  const [orgCity, setOrgCity] = useState("");
  const [nodalEmail, setNodalEmail] = useState("");
  const [officerName, setOfficerName] = useState("");

  const filteredDesks = INSTITUTION_DESKS.filter((desk) => {
    const matchesCat = selectedCategory === "ALL" || desk.category === selectedCategory;
    const matchesQuery =
      desk.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      desk.city.toLowerCase().includes(searchFilter.toLowerCase()) ||
      desk.terminalCode.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setShowApplyModal(false);
      setOrgName("");
      setNodalEmail("");
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* ── 1. AMBIENT ENTERPRISE HERO (Matches First-Page Aesthetic) ── */}
      <section className="relative hero-surface ambient-glow pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-100 overflow-hidden bg-white">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                <Building2 className="h-3.5 w-3.5 text-indigo-600" />
                <span>FINDNET Institutional Desk System · Pan-India</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-tight">
                The Verified Custody Network for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                  Transit Hubs &amp; Campuses
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                A synchronized terminal lost-property desk architecture connecting airports, railway divisions, metro stations, universities, and hotels into one nationwide verified network.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link href="/findnet/desk">
                  <button
                    type="button"
                    className="rounded-full bg-slate-950 hover:bg-black text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Building2 className="h-4 w-4 text-emerald-400" />
                    <span>Launch Staff Terminal →</span>
                  </button>
                </Link>

                <Link href="/findnet/org">
                  <button
                    type="button"
                    className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 px-6 py-3 text-xs sm:text-sm font-bold shadow-2xs transition-all flex items-center gap-2"
                  >
                    <Building2 className="h-4 w-4 text-indigo-600" />
                    <span>Partner Hub &amp; Analytics →</span>
                  </button>
                </Link>

                <button
                  type="button"
                  onClick={() => setShowApplyModal(true)}
                  className="rounded-full border border-slate-200/80 bg-slate-50 hover:bg-slate-100 text-slate-700 px-5 py-3 text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4 text-indigo-600" />
                  <span>Onboard Authority Desk</span>
                </button>
              </div>

              {/* 4 Pillars Stats - Clean Light Aesthetic */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-4xl mx-auto pt-6 border-t border-slate-100 text-left">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                  <div className="text-2xl font-black text-indigo-600">142</div>
                  <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Verified Desks Live</div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                  <div className="text-2xl font-black text-purple-600">28 + 8</div>
                  <div className="text-[11px] text-slate-500 font-semibold mt-0.5">States &amp; UT Coverage</div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                  <div className="text-2xl font-black text-emerald-600">100%</div>
                  <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Chain-of-Custody Logged</div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                  <div className="text-2xl font-black text-slate-900">Zero-PII</div>
                  <div className="text-[11px] text-slate-500 font-semibold mt-0.5">DPDPA 2023 Compliant</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 2. LIVE DESK TERMINAL EXPLORER ───────────────────── */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 block">
                Official Directory
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 mt-1">
                Active Institutional Property Desks
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Explore verified desks operating on the FINDNET national custodial protocol.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Search airport, station, city..."
                  className="h-10 w-64 rounded-full border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: "ALL", label: "All Desks" },
              { id: "AIRPORT", label: "Airports & Aviation" },
              { id: "RAILWAY", label: "Railways" },
              { id: "METRO", label: "Metro Networks" },
              { id: "CAMPUS", label: "Universities" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedCategory(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 ${
                  selectedCategory === f.id
                    ? "bg-slate-950 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid of Desks + Live Custodial Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Desk Cards */}
            <div className="lg:col-span-7 space-y-3">
              {filteredDesks.map((desk) => {
                const isSelected = selectedDesk?.id === desk.id;
                return (
                  <div
                    key={desk.id}
                    onClick={() => setSelectedDesk(desk)}
                    className={`rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/30 shadow-md ring-1 ring-indigo-600"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-2xs"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-950">{desk.name}</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-700 border border-emerald-200 flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {desk.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span>{desk.city}, {desk.state}</span>
                          <span className="text-slate-300">·</span>
                          <span className="font-mono text-indigo-600 font-semibold">{desk.terminalCode}</span>
                        </p>
                      </div>

                      <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">
                        {desk.activeItemsInCustody} in custody
                      </span>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-100/80 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Latest Intake: <strong className="text-slate-700 font-semibold">{desk.recentIntake}</strong></span>
                      <span className="text-indigo-600 font-bold group-hover:underline flex items-center gap-0.5">
                        Inspect Desk →
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Terminal Custody Inspector */}
            <div className="lg:col-span-5">
              {selectedDesk && (
                <div className="sticky top-24 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-6">
                  <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                        {selectedDesk.terminalCode}
                      </span>
                      <h3 className="text-base font-black text-slate-950 mt-1">
                        {selectedDesk.name}
                      </h3>
                      <p className="text-xs text-slate-500">{selectedDesk.contactDesk}</p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
                      <QrCode className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Custody Metrics */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-2xl border border-slate-100 bg-slate-50/70">
                      <span className="text-slate-400 block text-[11px]">Physical Custody Safe</span>
                      <span className="font-bold text-slate-900 mt-0.5 block">Biometric Lockers</span>
                    </div>
                    <div className="p-3 rounded-2xl border border-slate-100 bg-slate-50/70">
                      <span className="text-slate-400 block text-[11px]">Statutory Holding</span>
                      <span className="font-bold text-slate-900 mt-0.5 block">90 Days Active</span>
                    </div>
                  </div>

                  {/* Zero-PII Audit Ledger Sample - Clean Light Theme */}
                  <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 space-y-3 font-mono text-[11px] text-slate-800">
                    <div className="flex items-center justify-between text-slate-500 border-b border-slate-200/80 pb-2">
                      <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        FINDNET Node Active
                      </span>
                      <span className="text-[10px] text-slate-400">TLS 1.3 · SHA-256</span>
                    </div>
                    <div className="space-y-1 text-slate-700">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">LATEST_CUSTODIAL_HASH:</div>
                      <div className="text-indigo-700 break-all text-[10px] bg-white p-2 rounded-lg border border-slate-200/70 font-mono">
                        a8f5b2c914d7e30129a6e19c3b88fd450b719482b5e7d6928e1
                      </div>
                      <div className="pt-1 text-slate-600 text-[10px]">
                        PHYSICAL_LOCKER: Vault Room 1 / Rack 4
                      </div>
                      <div className="text-emerald-700 font-semibold text-[10px]">
                        HANDOVER_STATUS: Awaiting Verified Claimant OTP
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <Link href="/findnet/desk">
                      <Button variant="obsidian" className="w-full rounded-full text-xs gap-1.5 font-bold">
                        <Building2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Launch Staff Terminal for {selectedDesk.terminalCode}</span>
                      </Button>
                    </Link>
                    <Link href={`/explore?q=${encodeURIComponent(selectedDesk.city)}`}>
                      <Button variant="outline" className="w-full rounded-full text-xs">
                        View Public Items in This City Feed
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FOUR-STAGE CHAIN-OF-CUSTODY ───────────────────── */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Institutional Protocol
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Standardized 4-Stage Chain-of-Custody
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              How airports and railway desks securely handle citizen property from intake to physical handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/50 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold text-sm">
                01
              </div>
              <h3 className="text-sm font-bold text-slate-950">Intake &amp; QR Tagging</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Custodial officer registers the item at the desk terminal, assigning a tamper-evident physical QR label and biometric locker number.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/50 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-600 text-white font-bold text-sm">
                02
              </div>
              <h3 className="text-sm font-bold text-slate-950">Zero-PII National Sync</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Serial numbers and IMEI records are SHA-256 hashed immediately. The item syncs across all 28 states without exposing personal identifying data.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/50 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 text-white font-bold text-sm">
                03
              </div>
              <h3 className="text-sm font-bold text-slate-950">Double-Blind Verification</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                When a claimant steps forward, the system issues secret ownership challenge questions. The desk staff verifies proof without seeing sensitive passwords.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/50 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white font-bold text-sm">
                04
              </div>
              <h3 className="text-sm font-bold text-slate-950">Audited Physical Release</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                A digital OTP and cryptographic signature seal the handover. Both claimant and institution receive a permanent, tamper-proof recovery certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. INSTITUTIONAL ONBOARDING MODAL ────────────────── */}
      <AnimatePresence>
        {showApplyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-lg rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xl relative space-y-6"
            >
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-950">
                    Apply for FINDNET Institutional Desk
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    For airport authorities, railway divisions, campuses, and municipal kiosks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="text-slate-400 hover:text-slate-700 p-1"
                >
                  ✕
                </button>
              </div>

              {formSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-950">
                    Application Logged with VASTUU Secretariat
                  </h4>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Our Institutional Verification Cell will review your credentials within 24 working hours and provision your secure Desk Terminal ID.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Organization / Authority Name
                    </label>
                    <input
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. Hyderabad Metro Rail Ltd (HMRL)"
                      required
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Institution Type
                      </label>
                      <select
                        value={orgType}
                        onChange={(e) => setOrgType(e.target.value)}
                        className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      >
                        <option value="Airport">Airport / Aviation</option>
                        <option value="Railway">Indian Railways Division</option>
                        <option value="Metro">Metro Rail Corporation</option>
                        <option value="University">University / Campus</option>
                        <option value="Hotel">Hospitality / Hotel</option>
                        <option value="Venue">Convention / Mall</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        State / UT
                      </label>
                      <select
                        value={orgState}
                        onChange={(e) => setOrgState(e.target.value)}
                        className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      >
                        {ALL_INDIAN_REGIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        City / Hub Location
                      </label>
                      <input
                        type="text"
                        value={orgCity}
                        onChange={(e) => setOrgCity(e.target.value)}
                        placeholder="e.g. Hyderabad"
                        required
                        className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Nodal Officer Email (.gov.in / corporate)
                      </label>
                      <input
                        type="email"
                        value={nodalEmail}
                        onChange={(e) => setNodalEmail(e.target.value)}
                        placeholder="officer@hmrl.co.in"
                        required
                        className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowApplyModal(false)}
                      className="rounded-full text-xs"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="obsidian" className="rounded-full text-xs px-5">
                      Submit Desk Application
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
