"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Plane,
  Train,
  School,
  Hotel,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  Lock,
  ArrowRight,
  ArrowLeft,
  Search,
  Plus,
  Clock,
  KeyRound,
  FileCheck2,
  Check,
  AlertCircle,
  Fingerprint,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Printer,
  Shield,
  Send,
} from "lucide-react";
import {
  VerifiedDesk,
  CustodialItem,
  CustodialClaim,
  RecoveryCertificate,
  VERIFIED_DESKS,
} from "@/lib/findnet";

export default function FindnetDeskPage() {
  const [desks, setDesks] = useState<VerifiedDesk[]>(VERIFIED_DESKS);
  const [selectedDeskId, setSelectedDeskId] = useState<string>("desk-del-t3");
  const [currentDesk, setCurrentDesk] = useState<VerifiedDesk>(VERIFIED_DESKS[0]);

  const [activeTab, setActiveTab] = useState<"inventory" | "claims" | "handover" | "archive">("inventory");

  // Ledger state
  const [items, setItems] = useState<CustodialItem[]>([]);
  const [claims, setClaims] = useState<CustodialClaim[]>([]);
  const [records, setRecords] = useState<RecoveryCertificate[]>([]);
  const [loading, setLoading] = useState(false);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Modals
  const [intakeModalOpen, setIntakeModalOpen] = useState(false);
  const [activeCert, setActiveCert] = useState<RecoveryCertificate | null>(null);

  // Quick intake form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("electronics");
  const [newBrand, setNewBrand] = useState("");
  const [newColor, setNewColor] = useState("Black");
  const [newLocker, setNewLocker] = useState("");
  const [newSecretQuestion, setNewSecretQuestion] = useState("");
  const [newSerial, setNewSerial] = useState("");
  const [submittingIntake, setSubmittingIntake] = useState(false);

  // Physical Handover OTP state
  const [handoverClaimId, setHandoverClaimId] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [handoverError, setHandoverError] = useState<string | null>(null);
  const [verifyingHandover, setVerifyingHandover] = useState(false);

  // Toast / notification
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Load custody ledger for selected desk
  const loadLedger = async (deskId: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/findnet/custody?deskId=${deskId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (data.desk) setCurrentDesk(data.desk);
          setItems(data.items || []);
          setClaims(data.claims || []);
          setRecords(data.records || []);
        }
      }
    } catch (err) {
      console.error("Failed to load custody ledger:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLedger(selectedDeskId);
  }, [selectedDeskId]);

  const handleDeskChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    setSelectedDeskId(id);
    const found = desks.find((d) => d.id === id);
    if (found) setCurrentDesk(found);
  };

  // Submit new custodial intake
  const handleIntakeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSecretQuestion.trim()) return;

    try {
      setSubmittingIntake(true);
      const res = await fetch("/api/findnet/custody", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deskId: selectedDeskId,
          title: newTitle.trim(),
          category: newCategory,
          brand: newBrand.trim(),
          color: newColor,
          lockerId: newLocker.trim() || `Biometric Locker #A-${Math.floor(10 + Math.random() * 50)}`,
          secretQuestion: newSecretQuestion.trim(),
          serialNumber: newSerial.trim(),
          intakeStaff: "Officer R. K. Verma (CISF #4182)",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setItems((prev) => [data.item, ...prev]);
          setIntakeModalOpen(false);
          setNewTitle("");
          setNewSecretQuestion("");
          setNewBrand("");
          setNewSerial("");
          setStatusNotice(`New item logged: ${data.item.tagId} assigned to ${data.item.lockerId}`);
          setTimeout(() => setStatusNotice(null), 4000);
        }
      }
    } catch (err) {
      console.error("Failed to submit intake:", err);
    } finally {
      setSubmittingIntake(false);
    }
  };

  // Approve claimant proof & issue 6-digit OTP
  const handleApproveClaim = async (claimId: string) => {
    try {
      const res = await fetch("/api/findnet/handover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "APPROVE_PROOF",
          claimId,
          staffName: "Officer R. K. Verma (CISF #4182)",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setClaims((prev) =>
            prev.map((c) => (c.id === claimId ? { ...c, status: "APPROVED_OTP_ISSUED" } : c))
          );
          setItems((prev) =>
            prev.map((i) =>
              i.id === data.claim.itemId ? { ...i, status: "HANDOVER_SCHEDULED" } : i
            )
          );
          setStatusNotice(`Claimant proof approved! Handover OTP: ${data.claim.otpCode}`);
          setTimeout(() => setStatusNotice(null), 5000);
        }
      }
    } catch (err) {
      console.error("Failed to approve claim:", err);
    }
  };

  // Verify OTP and complete handover
  const handleVerifyOtpHandover = async (e: React.FormEvent) => {
    e.preventDefault();
    setHandoverError(null);

    if (!handoverClaimId || !enteredOtp.trim()) {
      setHandoverError("Please select a claim and enter the claimant's 6-digit OTP.");
      return;
    }

    try {
      setVerifyingHandover(true);
      const res = await fetch("/api/findnet/handover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "VERIFY_OTP_RELEASE",
          claimId: handoverClaimId,
          otp: enteredOtp.trim(),
          staffName: "Officer R. K. Verma (CISF #4182)",
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setHandoverError(data.error || "Handover verification failed.");
        setVerifyingHandover(false);
        return;
      }

      // Success
      setClaims((prev) =>
        prev.map((c) => (c.id === handoverClaimId ? { ...c, status: "RECOVERED" } : c))
      );
      setItems((prev) =>
        prev.map((i) => (i.claimId === handoverClaimId ? { ...i, status: "RECOVERED" } : i))
      );
      if (data.certificate) {
        setRecords((prev) => [data.certificate, ...prev]);
        setActiveCert(data.certificate);
      }
      setEnteredOtp("");
      setHandoverClaimId("");
      setStatusNotice("Physical custody transfer complete! Recovery Certificate issued.");
      setTimeout(() => setStatusNotice(null), 4000);
    } catch (err) {
      setHandoverError("Network error during handover verification.");
    } finally {
      setVerifyingHandover(false);
    }
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.tagId.toLowerCase().includes(q) ||
      item.lockerId.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* ── TOP OPERATIONAL APP BAR ─────────────────────────── */}
      <div className="border-b border-slate-200/90 bg-white sticky top-[68px] z-30 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/findnet"
              className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              title="Back to FINDNET Overview"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-slate-950 tracking-tight">
                  FINDNET Staff Terminal
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Terminal Online
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Official Custodial Management System · Zero-PII Encrypted
              </p>
            </div>
          </div>

          {/* Desk Switcher & Action */}
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <select
                id="findnet-desk-selector"
                name="selectedDeskId"
                aria-label="Select FINDNET custodial desk"
                value={selectedDeskId}
                onChange={handleDeskChange}
                className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 shadow-2xs cursor-pointer"
              >
                {desks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.code} — {d.name}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="button"
              onClick={() => setIntakeModalOpen(true)}
              variant="obsidian"
              className="h-10 rounded-xl px-4 text-xs font-bold gap-1.5 shadow-sm"
            >
              <Plus className="h-3.5 w-3.5 text-emerald-400" />
              <span>Log Custodial Intake</span>
            </Button>
          </div>
        </div>
      </div>

      {/* ── NOTIFICATION ALERT BANNER ────────────────────────── */}
      <AnimatePresence>
        {statusNotice && (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-3.5 flex items-center justify-between text-xs text-emerald-800 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">{statusNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setStatusNotice(null)}
                className="text-emerald-700 hover:text-emerald-950 font-bold"
              >
                ✕
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* ── METRIC TILES (Matches First-Page Aesthetic) ────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              In Biometric Lockers
            </span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-2xl font-black text-slate-950">{items.length}</span>
              <span className="text-xs font-semibold text-emerald-600">
                {currentDesk.biometricLockersOccupied}/{currentDesk.biometricLockersTotal} Safe
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Claimant Challenges
            </span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-2xl font-black text-indigo-600">
                {claims.filter((c) => c.status === "PENDING_REVIEW").length}
              </span>
              <span className="text-xs font-semibold text-indigo-600">Pending Review</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Handovers Completed
            </span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-2xl font-black text-emerald-600">{records.length}</span>
              <span className="text-xs font-semibold text-slate-500">Audited Handovers</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Holding Term
            </span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-2xl font-black text-slate-950">
                {currentDesk.statutoryHoldingDays} Days
              </span>
              <span className="text-xs font-semibold text-slate-400">Statutory Custody</span>
            </div>
          </div>
        </div>

        {/* ── OPERATIONAL SEGMENT TABS ───────────────────────── */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100 gap-4">
            {/* Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-2xl overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveTab("inventory")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "inventory"
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Safe Custody Vault ({items.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("claims")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "claims"
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Proof Verification Queue ({claims.filter((c) => c.status === "PENDING_REVIEW").length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("handover")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "handover"
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Physical Handover &amp; OTP Release
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("archive")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === "archive"
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Recovery Ledger ({records.length})
              </button>
            </div>

            {/* Quick search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
              <input
                id="findnet-desk-search"
                name="searchQuery"
                type="text"
                aria-label="Filter desk inventory by tag, item, or locker"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by tag, item, locker..."
                className="h-9 w-60 rounded-xl border border-slate-200 pl-8 pr-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          {/* ── TAB 1: SAFE CUSTODY VAULT INVENTORY ───────────── */}
          {activeTab === "inventory" && (
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-bold text-[10px]">
                      <th className="pb-3 pl-2">Tag ID</th>
                      <th className="pb-3">Item Name</th>
                      <th className="pb-3">Physical Locker Location</th>
                      <th className="pb-3">Intake Date</th>
                      <th className="pb-3">Custody Status</th>
                      <th className="pb-3 text-right pr-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredItems.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-slate-400">
                          No custodial items found matching your query.
                        </td>
                      </tr>
                    ) : (
                      filteredItems.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 pl-2 font-mono font-bold text-indigo-700">
                            {item.tagId}
                          </td>
                          <td className="py-3.5">
                            <div className="font-bold text-slate-950">{item.title}</div>
                            <div className="text-[11px] text-slate-400">
                              {item.brand} · {item.color}
                            </div>
                          </td>
                          <td className="py-3.5">
                            <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-semibold text-[11px] border border-slate-200/60">
                              {item.lockerId}
                            </span>
                          </td>
                          <td className="py-3.5 text-slate-500 font-mono text-[11px]">
                            {new Date(item.intakeDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td className="py-3.5">
                            {item.status === "CLAIM_PENDING" ? (
                              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[10px]">
                                Claim Pending
                              </span>
                            ) : item.status === "HANDOVER_SCHEDULED" ? (
                              <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold text-[10px]">
                                Handover OTP Ready
                              </span>
                            ) : item.status === "RECOVERED" ? (
                              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-[10px]">
                                Recovered
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-bold text-[10px]">
                                Safe Custody
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 text-right pr-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (item.status === "CLAIM_PENDING") {
                                  setActiveTab("claims");
                                } else {
                                  setStatusNotice(`Viewing audit logs for ${item.tagId}`);
                                }
                              }}
                              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                            >
                              Inspect Details →
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── TAB 2: CLAIMANT PROOF VERIFICATION QUEUE ───────── */}
          {activeTab === "claims" && (
            <div className="space-y-4">
              {claims.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                  <p className="font-bold text-slate-700">No pending claimant challenges</p>
                  <p className="text-xs text-slate-400 mt-1">
                    When citizens claim an item online, their secret answers appear here for staff verification.
                  </p>
                </div>
              ) : (
                claims.map((claim) => (
                  <div
                    key={claim.id}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-4 shadow-2xs hover:border-slate-300 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-950">{claim.itemTitle}</span>
                          <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">
                            {claim.matchScore}% Match Confidence
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Claimant Pseudonym: <strong>{claim.claimantMaskedName}</strong> (Zero-PII Masked)
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {claim.status === "APPROVED_OTP_ISSUED" ? (
                          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
                            <Check className="h-3.5 w-3.5" />
                            <span>Approved (OTP: {claim.otpCode})</span>
                          </span>
                        ) : claim.status === "RECOVERED" ? (
                          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                            Handover Complete
                          </span>
                        ) : (
                          <Button
                            type="button"
                            onClick={() => handleApproveClaim(claim.id)}
                            variant="obsidian"
                            className="rounded-full text-xs font-bold px-4 h-9"
                          >
                            Approve Proof &amp; Issue OTP
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        Claimant Secret Answer Proof
                      </span>
                      <p className="text-xs text-slate-800 font-medium leading-relaxed">
                        &quot;{claim.claimantAnswer}&quot;
                      </p>
                    </div>

                    {claim.staffNotes && (
                      <div className="text-[11px] text-slate-500 flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{claim.staffNotes}</span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* ── TAB 3: PHYSICAL HANDOVER OTP RELEASE CONSOLE ───── */}
          {activeTab === "handover" && (
            <div className="max-w-xl mx-auto py-6 space-y-6">
              <div className="text-center space-y-1.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mx-auto border border-indigo-200">
                  <KeyRound className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-black text-slate-950">
                  Physical Desk Handover &amp; Release
                </h3>
                <p className="text-xs text-slate-500">
                  Enter the claimant&apos;s 6-digit release OTP shown on their mobile device at the physical desk.
                </p>
              </div>

              {handoverError && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-700 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{handoverError}</span>
                </div>
              )}

              <form onSubmit={handleVerifyOtpHandover} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="handover-claim-select" className="text-xs font-bold text-slate-800 block">
                    Select Approved Claimant Claim
                  </label>
                  <select
                    id="handover-claim-select"
                    name="handoverClaimId"
                    value={handoverClaimId}
                    onChange={(e) => setHandoverClaimId(e.target.value)}
                    required
                    className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                  >
                    <option value="">-- Choose item waiting for release --</option>
                    {claims
                      .filter((c) => c.status === "APPROVED_OTP_ISSUED")
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.itemTitle} (Claimant: {c.claimantMaskedName})
                        </option>
                      ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="handover-otp-input" className="text-xs font-bold text-slate-800 block">
                    Claimant 6-Digit Release OTP
                  </label>
                  <input
                    id="handover-otp-input"
                    name="enteredOtp"
                    type="text"
                    maxLength={6}
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value)}
                    placeholder="e.g. 553218"
                    required
                    className="w-full h-12 rounded-xl border border-slate-200 bg-white px-4 text-center font-mono text-xl font-black tracking-widest text-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={verifyingHandover || !handoverClaimId || !enteredOtp.trim()}
                  variant="obsidian"
                  className="w-full h-11 rounded-xl text-xs font-bold gap-2"
                >
                  {verifyingHandover ? (
                    <span>Verifying Cryptographic Ledger...</span>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      <span>Authorize Handover &amp; Issue Certificate</span>
                    </>
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* ── TAB 4: COMPLETED RECOVERY RECORDS LEDGER ───────── */}
          {activeTab === "archive" && (
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-bold text-[10px]">
                      <th className="pb-3 pl-2">Certificate #</th>
                      <th className="pb-3">Recovered Item</th>
                      <th className="pb-3">Claimant Name</th>
                      <th className="pb-3">Handover Officer</th>
                      <th className="pb-3">Date &amp; Time</th>
                      <th className="pb-3 text-right pr-2">Certificate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {records.map((rec) => (
                      <tr key={rec.certificateNumber} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 pl-2 font-mono font-bold text-emerald-700">
                          {rec.certificateNumber}
                        </td>
                        <td className="py-3.5 font-bold text-slate-950">{rec.itemTitle}</td>
                        <td className="py-3.5 text-slate-600 font-medium">{rec.claimantMaskedName}</td>
                        <td className="py-3.5 text-slate-600">{rec.handoverOfficer}</td>
                        <td className="py-3.5 text-slate-400 font-mono text-[11px]">
                          {new Date(rec.handoverTimestamp).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="py-3.5 text-right pr-2">
                          <button
                            type="button"
                            onClick={() => setActiveCert(rec)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
                          >
                            <FileCheck2 className="h-3.5 w-3.5" />
                            <span>View Certificate</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── INTAKE MODAL ─────────────────────────────────────── */}
      <AnimatePresence>
        {intakeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl space-y-5 relative"
            >
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-950">
                    Log New Custodial Intake
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Terminal Desk: {currentDesk.code} ({currentDesk.name})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIntakeModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleIntakeSubmit} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label htmlFor="intake-item-title" className="font-bold text-slate-800 block">Item Name / Title *</label>
                  <input
                    id="intake-item-title"
                    name="newTitle"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Dell XPS 15 9520, Wildcraft Rucksack"
                    className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="intake-category" className="font-bold text-slate-800 block">Category</label>
                    <select
                      id="intake-category"
                      name="newCategory"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      <option value="electronics">Electronics / Laptop</option>
                      <option value="mobiles">Mobile / Tablet</option>
                      <option value="bags">Bags &amp; Luggage</option>
                      <option value="wallets">Wallet &amp; Cards</option>
                      <option value="watches">Watch &amp; Jewelry</option>
                      <option value="other">Other Belonging</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="intake-brand" className="font-bold text-slate-800 block">Brand</label>
                    <input
                      id="intake-brand"
                      name="newBrand"
                      type="text"
                      value={newBrand}
                      onChange={(e) => setNewBrand(e.target.value)}
                      placeholder="e.g. Dell, Apple, Wildcraft"
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="intake-locker" className="font-bold text-slate-800 block">Biometric Locker ID</label>
                    <input
                      id="intake-locker"
                      name="newLocker"
                      type="text"
                      value={newLocker}
                      onChange={(e) => setNewLocker(e.target.value)}
                      placeholder="Vault Room 1 / Locker #A-14"
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="intake-serial" className="font-bold text-slate-800 block">Serial / IMEI (Hashed)</label>
                    <input
                      id="intake-serial"
                      name="newSerial"
                      type="text"
                      value={newSerial}
                      onChange={(e) => setNewSerial(e.target.value)}
                      placeholder="e.g. C02G90X0MD6R"
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="intake-secret-question" className="font-bold text-slate-800 block">
                    Secret Verification Question (Double-Blind Challenge) *
                  </label>
                  <input
                    id="intake-secret-question"
                    name="newSecretQuestion"
                    type="text"
                    required
                    value={newSecretQuestion}
                    onChange={(e) => setNewSecretQuestion(e.target.value)}
                    placeholder="e.g. What specific sticker is on the lid? What is inside pouch 2?"
                    className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIntakeModalOpen(false)}
                    className="rounded-full text-xs"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={submittingIntake}
                    variant="obsidian"
                    className="rounded-full text-xs px-5"
                  >
                    {submittingIntake ? "Tagging..." : "Assign Tag & Lock"}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── OFFICIAL RECOVERY CERTIFICATE MODAL ──────────────── */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl space-y-6 relative"
            >
              {/* Certificate Border Header */}
              <div className="text-center space-y-1 border-b-2 border-slate-950 pb-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-[10px] font-mono font-bold tracking-wider uppercase mb-1">
                  National Handover Certificate
                </div>
                <h3 className="text-xl font-black text-slate-950 tracking-tight">
                  Certificate of Custody Transfer &amp; Release
                </h3>
                <p className="font-mono text-xs font-bold text-emerald-700">
                  #{activeCert.certificateNumber}
                </p>
              </div>

              {/* Certificate Fields */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Recovered Item:</span>
                  <span className="font-bold text-slate-950">{activeCert.itemTitle}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Physical Custodial Node:</span>
                  <span className="font-bold text-slate-950">{activeCert.deskName} ({activeCert.deskCode})</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Claimant Verified:</span>
                  <span className="font-bold text-indigo-700">{activeCert.claimantMaskedName} (Zero-PII)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Authorizing Officer:</span>
                  <span className="font-bold text-slate-950">{activeCert.handoverOfficer}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Timestamp of Release:</span>
                  <span className="font-mono text-slate-700">
                    {new Date(activeCert.handoverTimestamp).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* SHA-256 Ledger Stamp */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-1 font-mono text-[10px]">
                <div className="text-slate-400 font-bold uppercase tracking-wider">
                  Cryptographic Signature:
                </div>
                <div className="text-slate-700 break-all">{activeCert.sha256LedgerHash}</div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => window.print()}
                  className="rounded-full text-xs gap-1.5"
                >
                  <Printer className="h-3.5 w-3.5 text-slate-600" />
                  <span>Print Certificate</span>
                </Button>

                <Button
                  type="button"
                  variant="obsidian"
                  onClick={() => setActiveCert(null)}
                  className="rounded-full text-xs px-6"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
