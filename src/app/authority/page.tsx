"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  ShieldAlert,
  ShieldCheck,
  FileText,
  AlertTriangle,
  Search,
  Lock,
  Eye,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronRight,
  Filter,
  RefreshCw,
  Scale,
  Building,
  UserCheck,
  FileCheck,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import {
  TrustFlag,
  StolenItemRecord,
  EvidenceEntry,
  AuditEntry,
  getTrustDashboardStats,
  getAllFlags,
  getAllStolenItems,
  getAllEvidence,
  getAuditTrail,
  getAllOfficers,
  AuthorityOfficer,
} from "@/lib/trust-safety";

export default function AuthorityDashboardPage() {
  const [activeTab, setActiveTab] = useState<"flags" | "stolen" | "evidence" | "audit">("flags");
  const [flags, setFlags] = useState<TrustFlag[]>(() => getAllFlags());
  const [stolenItems, setStolenItems] = useState<StolenItemRecord[]>(() => getAllStolenItems());
  const [evidenceList, setEvidenceList] = useState<EvidenceEntry[]>(() => getAllEvidence());
  const [auditList, setAuditList] = useState<AuditEntry[]>(() => getAuditTrail());
  const [officers, setOfficers] = useState<AuthorityOfficer[]>(() => getAllOfficers());
  const [stats, setStats] = useState(() => getTrustDashboardStats());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFlag, setSelectedFlag] = useState<TrustFlag | null>(null);
  const [selectedStolen, setSelectedStolen] = useState<StolenItemRecord | null>(null);

  useEffect(() => {
    setFlags(getAllFlags());
    setStolenItems(getAllStolenItems());
    setEvidenceList(getAllEvidence());
    setAuditList(getAuditTrail());
    setOfficers(getAllOfficers());
    setStats(getTrustDashboardStats());
  }, []);

  const handleResolveFlag = (flagId: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === flagId
          ? {
              ...f,
              status: "RESOLVED" as const,
              resolution: "Cleared by Authority Review. No malicious intent identified.",
              resolvedAt: new Date().toISOString(),
            }
          : f
      )
    );
    setSelectedFlag(null);
  };

  const handleEscalateFlag = (flagId: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === flagId
          ? {
              ...f,
              status: "ESCALATED_TO_POLICE" as const,
              policeRef: `FIR/GEN/${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 90000)}`,
            }
          : f
      )
    );
    setSelectedFlag(null);
  };

  const handleVerifyEvidence = (evId: string) => {
    setEvidenceList((prev) =>
      prev.map((e) =>
        e.id === evId
          ? { ...e, status: "VERIFIED" as const, reviewedBy: "Authority Staff" }
          : e
      )
    );
  };

  const handleRejectEvidence = (evId: string) => {
    setEvidenceList((prev) =>
      prev.map((e) =>
        e.id === evId
          ? { ...e, status: "REJECTED" as const, reviewedBy: "Authority Staff" }
          : e
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* ─── Ambient Light Hero ─────────────────────────────────────────────── */}
      <section className="relative hero-surface ambient-glow pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
              <Scale className="h-3.5 w-3.5 text-indigo-600" />
              <span>Law Enforcement &amp; Civic Authority Operations Terminal</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
              Trust, Safety &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                Fraud Prevention
              </span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Real-time cross-referencing against State Police FIR databases, double-blind evidence verification, and cryptographic chain-of-custody tracking across 28 States &amp; 8 UTs.
            </p>
          </FadeIn>

          {/* Metric Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-2">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs text-center space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Active Flags</span>
              <span className="text-2xl sm:text-3xl font-black text-rose-600 block">{stats.activeFlags}</span>
              <span className="text-[11px] text-slate-400">Under investigation</span>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs text-center space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Police Escalations</span>
              <span className="text-2xl sm:text-3xl font-black text-amber-600 block">{stats.escalatedToPolice}</span>
              <span className="text-[11px] text-slate-400">FIR linked cases</span>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs text-center space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Stolen Matches</span>
              <span className="text-2xl sm:text-3xl font-black text-indigo-600 block">{stats.stolenMatches}</span>
              <span className="text-[11px] text-slate-400">Cross-db hits</span>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs text-center space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Evidence Queue</span>
              <span className="text-2xl sm:text-3xl font-black text-emerald-600 block">{stats.pendingEvidence}</span>
              <span className="text-[11px] text-slate-400">Awaiting double-blind review</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Main Authority Workspace ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80 gap-1">
            <button
              onClick={() => setActiveTab("flags")}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === "flags"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <ShieldAlert className="h-4 w-4 text-rose-500" />
              <span>Flagged Reports ({flags.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("stolen")}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === "stolen"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span>Stolen Cross-Match ({stolenItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("evidence")}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === "evidence"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <FileCheck className="h-4 w-4 text-emerald-500" />
              <span>Evidence Vault ({evidenceList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("audit")}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === "audit"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Clock className="h-4 w-4 text-indigo-500" />
              <span>Audit Ledger ({auditList.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search cases, FIRs, items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 text-xs rounded-full border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48 sm:w-60"
              />
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFlags(getAllFlags());
                setStolenItems(getAllStolenItems());
                setEvidenceList(getAllEvidence());
                setAuditList(getAuditTrail());
              }}
              className="text-xs gap-1.5 rounded-full"
            >
              <RefreshCw className="h-3 w-3" />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </div>
        </div>

        {/* ─── TAB 1: FLAGGED ITEMS ───────────────────────────────────────────── */}
        {activeTab === "flags" && (
          <div className="space-y-4">
            <div className="grid gap-3">
              {flags
                .filter(
                  (f) =>
                    !searchQuery ||
                    f.itemTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    f.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    f.reason.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((flag) => (
                  <div
                    key={flag.id}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs hover:shadow-xs transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            flag.status === "OPEN"
                              ? "bg-rose-100 text-rose-800"
                              : flag.status === "UNDER_REVIEW"
                              ? "bg-amber-100 text-amber-800"
                              : flag.status === "ESCALATED_TO_POLICE"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {flag.status.replace(/_/g, " ")}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          {new Date(flag.raisedAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <Badge variant="outline" className="text-[10px] text-slate-600">
                          {flag.reason.replace(/_/g, " ")}
                        </Badge>
                      </div>

                      <h3 className="text-base font-bold text-slate-950">{flag.itemTitle}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">{flag.details}</p>

                      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                        <span>Reported by: <strong className="text-slate-600 font-medium">{flag.raisedByMasked}</strong></span>
                        {flag.assignedOfficer && (
                          <span>Assigned: <strong className="text-indigo-600 font-medium">{flag.assignedOfficer}</strong></span>
                        )}
                        {flag.policeRef && (
                          <span className="text-purple-600 font-semibold">{flag.policeRef}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                      {flag.status !== "RESOLVED" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleResolveFlag(flag.id)}
                            className="text-xs gap-1 border-emerald-200 text-emerald-700 hover:bg-emerald-50 rounded-full"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Resolve</span>
                          </Button>

                          {flag.status !== "ESCALATED_TO_POLICE" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEscalateFlag(flag.id)}
                              className="text-xs gap-1 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-full"
                            >
                              <ShieldAlert className="h-3.5 w-3.5" />
                              <span>Escalate FIR</span>
                            </Button>
                          )}
                        </>
                      )}

                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setSelectedFlag(flag)}
                        className="text-xs rounded-full"
                      >
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ─── TAB 2: STOLEN DATABASE CROSS-MATCH ────────────────────────────── */}
        {activeTab === "stolen" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-xs text-amber-900 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Automated Stolen-Property Cross Match:</strong> VASTUU continuously queries State Police FIR repositories using fuzzy serial hashing and visual token vectors. Items flagged with HIGH confidence have been frozen in FINDNET vaults pending judicial clearance.
              </div>
            </div>

            <div className="grid gap-3">
              {stolenItems
                .filter(
                  (s) =>
                    !searchQuery ||
                    s.firNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    s.itemDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    s.policeStation.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((record) => (
                  <div
                    key={record.id}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200/60">
                          {record.firNumber}
                        </span>
                        <span className="text-xs text-slate-500">
                          {record.policeStation}, {record.district} ({record.state})
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {record.matchLevel && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              record.matchLevel === "HIGH"
                                ? "bg-rose-100 text-rose-800"
                                : record.matchLevel === "MEDIUM"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {record.matchLevel} CONFIDENCE MATCH ({record.matchConfidence}%)
                          </span>
                        )}
                        <span className="text-xs font-bold text-slate-900">
                          ₹{record.estimatedValue.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Police FIR Description</span>
                        <p className="text-xs text-slate-800 leading-relaxed font-medium">{record.itemDescription}</p>
                        <div className="flex flex-wrap gap-2 text-[11px] text-slate-500 pt-1">
                          {record.brand && <span>Brand: <strong>{record.brand}</strong></span>}
                          {record.color && <span>Color: <strong>{record.color}</strong></span>}
                          {record.serialOrImei && <span>Serial/IMEI: <code className="bg-slate-100 px-1 py-0.5 rounded text-[10px]">{record.serialOrImei}</code></span>}
                        </div>
                      </div>

                      <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Case &amp; Judicial Status</span>
                        <div className="text-xs space-y-1 text-slate-700">
                          <p>Investigating Officer: <strong>{record.caseOfficer}</strong></p>
                          <p>Complainant: <span className="font-mono text-slate-500">{record.victimMasked}</span> (Zero-PII)</p>
                          <p>Status: <strong className="text-indigo-600">{record.status}</strong></p>
                          {record.crossMatchItemId && (
                            <p className="text-rose-600 font-semibold pt-1">
                              Locked in FINDNET Custody: Tag {record.crossMatchItemId}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ─── TAB 3: EVIDENCE VAULT ─────────────────────────────────────────── */}
        {activeTab === "evidence" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs text-emerald-900 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Zero-PII Double-Blind Evidence Vault:</strong> Ownership documents, invoices, and photos are encrypted client-side. Reviewers evaluate cryptographic hashes and extracted metadata without exposing claimant identity until official handover authorization.
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {evidenceList.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <FileText className="h-4 w-4 text-indigo-600" />
                      {ev.evidenceType.replace(/_/g, " ")}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        ev.status === "VERIFIED"
                          ? "bg-emerald-100 text-emerald-800"
                          : ev.status === "REJECTED"
                          ? "bg-rose-100 text-rose-800"
                          : ev.status === "ESCALATED"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {ev.status.replace(/_/g, " ")}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p>Uploader: <strong className="font-mono text-slate-800">{ev.maskedUploader}</strong></p>
                    <p>Item Ref: <code className="bg-slate-100 px-1 py-0.5 rounded text-[10px]">{ev.itemId}</code></p>
                    <p className="truncate">File Hash: <code className="text-[10px] text-slate-400">{ev.fileHash}</code></p>
                    {ev.reviewNote && (
                      <p className="bg-slate-50 p-2 rounded-lg border border-slate-200/80 text-[11px] text-slate-700 italic">
                        &quot;{ev.reviewNote}&quot;
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700">
                      Confidence: <strong className="text-indigo-600">{ev.confidenceScore}%</strong>
                    </span>

                    {ev.status === "PENDING_REVIEW" && (
                      <div className="flex gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectEvidence(ev.id)}
                          className="text-[11px] h-7 px-2 border-rose-200 text-rose-700 hover:bg-rose-50"
                        >
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleVerifyEvidence(ev.id)}
                          className="text-[11px] h-7 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white"
                        >
                          Verify
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 4: AUDIT LEDGER ────────────────────────────────────────────── */}
        {activeTab === "audit" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-950">Cryptographic Custody &amp; Event Ledger</h3>
                  <p className="text-xs text-slate-500">Every flag, evidence review, and police query generates an immutable audit record.</p>
                </div>
                <Badge variant="outline" className="text-xs font-mono">
                  SHA-256 Validated
                </Badge>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                      <th className="py-2.5 px-3">Timestamp</th>
                      <th className="py-2.5 px-3">Action</th>
                      <th className="py-2.5 px-3">Item ID</th>
                      <th className="py-2.5 px-3">Actor</th>
                      <th className="py-2.5 px-3">Details</th>
                      <th className="py-2.5 px-3">Signature</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {auditList.map((entry) => (
                      <tr key={entry.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                          {new Date(entry.timestamp).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-bold text-slate-800 text-[11px]">
                            {entry.action.replace(/_/g, " ")}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono text-[11px] text-indigo-600">
                          {entry.itemId}
                        </td>
                        <td className="py-3 px-3 text-slate-700">
                          <span className="font-medium">{entry.actorMasked}</span>{" "}
                          <span className="text-[10px] text-slate-400">({entry.actorRole})</span>
                        </td>
                        <td className="py-3 px-3 text-slate-600 max-w-xs truncate">
                          {entry.details}
                        </td>
                        <td className="py-3 px-3 font-mono text-[10px] text-slate-400">
                          {entry.signature.slice(0, 16)}...
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ─── Detail Modal (Flag) ─────────────────────────────────────────────── */}
      {selectedFlag && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-950">Case Dossier · {selectedFlag.id}</h3>
              <button
                onClick={() => setSelectedFlag(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Item</span>
                <span className="text-sm font-bold text-slate-900">{selectedFlag.itemTitle}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Violation Reason</span>
                <span className="font-semibold text-rose-600">{selectedFlag.reason.replace(/_/g, " ")}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Incident Narrative</span>
                <p className="text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  {selectedFlag.details}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Reporter</span>
                  <span>{selectedFlag.raisedByMasked}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Status</span>
                  <span className="font-bold text-slate-900">{selectedFlag.status.replace(/_/g, " ")}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Button variant="outline" size="sm" onClick={() => setSelectedFlag(null)}>
                Close
              </Button>
              {selectedFlag.status !== "RESOLVED" && (
                <Button
                  size="sm"
                  onClick={() => handleResolveFlag(selectedFlag.id)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Mark Resolved
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
