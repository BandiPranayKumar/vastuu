"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  ShieldCheck,
  PackageSearch,
  HandHeart,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  Settings,
  LogOut,
  Building2,
  FileCheck2,
  Lock,
  Plus,
  Compass,
} from "lucide-react";
import { ROLES, Role, isInstitutional } from "@/lib/roles";
import { SHOWCASE_MATCH_PAIRS } from "@/lib/ai-matcher";
import { PublicReportItem } from "@/lib/registry";
import { StoredClaim } from "@/lib/claim-store";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<"reports" | "matches" | "claims" | "roles">("reports");
  const [myReports, setMyReports] = useState<PublicReportItem[]>([]);
  const [myClaims, setMyClaims] = useState<StoredClaim[]>([]);
  const [loadingReports, setLoadingReports] = useState(true);

  useEffect(() => {
    if (!session?.user) {
      setLoadingReports(false);
      return;
    }
    setLoadingReports(true);
    Promise.all([
      fetch("/api/reports?mine=true").then((res) => (res.ok ? res.json() : null)),
      fetch("/api/claims?mine=true").then((res) => (res.ok ? res.json() : null)),
    ])
      .then(([repData, claimData]) => {
        if (repData?.success && Array.isArray(repData.reports)) {
          setMyReports(repData.reports);
        }
        if (claimData?.success && Array.isArray(claimData.claims)) {
          setMyClaims(claimData.claims);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingReports(false));
  }, [session?.user]);

  if (status === "loading") {
    return (
      <div className="min-h-[75vh] flex items-center justify-center text-sm text-slate-500">
        Loading VASTUU dashboard...
      </div>
    );
  }

  // Fallback guest state if unauthenticated
  if (!session?.user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-14 px-4 sm:px-6 lg:px-8">
        <FadeIn className="w-full max-w-md text-center space-y-6 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Lock className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Authentication Required
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Please sign in to access your Pan-India reports, verification claims, and AI match alerts.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <Link href="/auth/login">
              <Button size="lg" className="w-full rounded-full">
                <span>Sign In to VASTUU</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="outline" size="lg" className="w-full rounded-full">
                <span>Create New Account</span>
              </Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    );
  }

  const userRole = (session.user as unknown as { role?: Role }).role || "USER";
  const roleDef = ROLES[userRole] || ROLES.USER;
  const userName = session.user.name || "VASTUU Citizen";
  const userEmail = session.user.email || "";
  const userPhone = (session.user as unknown as { phone?: string }).phone || "+91 98*** ***10";
  const userCity = (session.user as unknown as { city?: string }).city || "Hyderabad";
  const userState = (session.user as unknown as { state?: string }).state || "Telangana";

  const myLostCount = myReports.filter((r) => r.type === "LOST").length;
  const myFoundCount = myReports.filter((r) => r.type === "FOUND").length;

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* User Identity Banner */}
        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-extrabold text-2xl shadow-md shadow-indigo-500/20 shrink-0">
                  {userName.charAt(0).toUpperCase()}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950">
                      {userName}
                    </h1>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-bold tracking-wide uppercase ${roleDef.badgeColor}`}
                    >
                      {roleDef.label}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 flex flex-wrap items-center gap-3">
                    <span>{userEmail}</span>
                    <span>·</span>
                    <span>{userPhone}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1 font-medium text-slate-700">
                      <MapPin className="h-3 w-3 text-indigo-500" />
                      {userCity}, {userState}
                    </span>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                {userRole === "PLATFORM_ADMIN" && (
                  <Link href="/admin">
                    <Button size="sm" className="rounded-full gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Admin Command Centre</span>
                    </Button>
                  </Link>
                )}

                <Link href="/reports/lost">
                  <Button size="sm" variant="obsidian" className="rounded-full gap-1.5">
                    <Plus className="h-3.5 w-3.5" />
                    <span>Report Lost</span>
                  </Button>
                </Link>

                <Link href="/reports/found">
                  <Button size="sm" variant="outline" className="rounded-full gap-1.5">
                    <HandHeart className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Found Item</span>
                  </Button>
                </Link>

                <Link href="/profile/settings">
                  <Button size="sm" variant="outline" className="rounded-full gap-1.5">
                    <Settings className="h-3.5 w-3.5" />
                    <span>Settings</span>
                  </Button>
                </Link>

                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Metrics Ticker */}
            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                  My Lost Reports
                </span>
                <span className="text-xl font-extrabold text-slate-950 mt-0.5 block">
                  {myLostCount}
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                  My Found Reports
                </span>
                <span className="text-xl font-extrabold text-slate-950 mt-0.5 block">
                  {myFoundCount}
                </span>
              </div>
              <div className="rounded-xl bg-indigo-50/50 p-3.5 border border-indigo-100/60">
                <span className="text-[11px] font-semibold text-indigo-700 block uppercase">
                  AI Match Candidates
                </span>
                <span className="text-xl font-extrabold text-indigo-900 mt-0.5 block">
                  {SHOWCASE_MATCH_PAIRS.length} Active
                </span>
              </div>
              <div className="rounded-xl bg-emerald-50/50 p-3.5 border border-emerald-100/60">
                <span className="text-[11px] font-semibold text-emerald-700 block uppercase">
                  Security Status
                </span>
                <span className="text-xs font-bold text-emerald-800 mt-1 block flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Zero-PII Active
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Dashboard Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
          {[
            { id: "reports", label: `My Reports (${myReports.length})`, icon: PackageSearch },
            { id: "matches", label: `AI Matches (${SHOWCASE_MATCH_PAIRS.length})`, icon: Sparkles },
            { id: "claims", label: `Verification Claims (${myClaims.length})`, icon: FileCheck2 },
            { id: "roles", label: "Role Privileges", icon: Building2 },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-slate-950 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: My Reports */}
        {activeTab === "reports" && (
          <FadeIn className="space-y-4">
            {loadingReports ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                Loading your submitted reports...
              </div>
            ) : myReports.length > 0 ? (
              myReports.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase border ${
                          rep.type === "LOST"
                            ? "bg-rose-50 text-rose-700 border-rose-200/60"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                        }`}
                      >
                        {rep.type}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        REF #{rep.id.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-950">{rep.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                        {rep.city}, {rep.state} · {rep.approxLocation}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {new Date(rep.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-amber-50 text-amber-700 border border-amber-200/60 px-3 py-1 text-xs font-semibold flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Scanning Pan-India
                    </span>

                    <Link href={`/explore/${rep.id}`}>
                      <Button variant="outline" size="sm">
                        <span>Inspect</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-4">
                <PackageSearch className="mx-auto h-8 w-8 text-slate-400" />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    No Reports Filed Under Your Account Yet
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Any lost or found item you submit while signed in will appear right here and on the Pan-India discovery feed.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <Link href="/reports/lost">
                    <Button size="sm" variant="obsidian" className="rounded-full gap-1.5">
                      <Plus className="h-3.5 w-3.5" />
                      <span>Report Lost Item</span>
                    </Button>
                  </Link>
                  <Link href="/reports/found">
                    <Button size="sm" variant="outline" className="rounded-full gap-1.5">
                      <HandHeart className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Report Found Item</span>
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </FadeIn>
        )}

        {/* Tab 2: AI Matches */}
        {activeTab === "matches" && (
          <FadeIn className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-950">
                  Multimodal Candidate Alerts ({SHOWCASE_MATCH_PAIRS.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Calculated using BGE-M3 text vectors, OpenCLIP visual vectors, and LOSTPATH transit geometry.
                </p>
              </div>
              <Link href="/matches">
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-bold gap-1.5 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Open Full AI Match Center</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {SHOWCASE_MATCH_PAIRS.map((pair) => (
                <div
                  key={pair.candidateId}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 space-y-5 shadow-[0_8px_30px_-10px_rgba(15,23,42,0.06)] hover:border-indigo-200 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-1 text-xs font-semibold text-indigo-700">
                      <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                      Multimodal Match Alert
                    </span>
                    <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-0.5 text-xs font-bold">
                      {pair.overallScore}% Match Confidence
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-rose-200/70 bg-rose-50/50 p-4 space-y-1">
                      <span className="text-[10px] font-mono text-rose-700 font-bold uppercase tracking-wider">
                        Lost Item
                      </span>
                      <p className="text-sm font-bold text-slate-950">{pair.lostReport.title}</p>
                      <p className="text-xs text-slate-500">
                        {pair.lostReport.city} · {pair.lostReport.approxLocation}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-4 space-y-1">
                      <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider">
                        Found Candidate in Custody
                      </span>
                      <p className="text-sm font-bold text-slate-950">{pair.foundReport.title}</p>
                      <p className="text-xs text-slate-500">
                        {pair.foundReport.city} · {pair.foundReport.approxLocation}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-slate-100 gap-3 text-xs text-slate-500">
                    <span className="text-[11px] text-slate-500 inline-flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                      Zero-PII verification requires double-blind proof of ownership.
                    </span>
                    <Link href="/matches">
                      <button
                        type="button"
                        className="rounded-full bg-slate-950 hover:bg-black text-white font-semibold px-4 py-2 text-xs transition-all hover:scale-[1.02] shadow-sm"
                      >
                        Verify Candidate Challenge →
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Tab 3: Claims */}
        {activeTab === "claims" && (
          <FadeIn className="space-y-4">
            {myClaims.length > 0 ? (
              myClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                        {claim.status}
                      </span>
                      <span className="text-xs font-mono text-slate-500">#{claim.auditId}</span>
                      <span className="text-[11px] text-slate-400">
                        · {claim.reportType === "FOUND" ? "Ownership Claim" : "Found Sighting"}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-950">
                      {claim.reportTitle}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{claim.proofDetails}</p>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1 pt-0.5">
                      <Clock className="h-3 w-3" />
                      <span>
                        Submitted{" "}
                        {new Date(claim.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <Link href={`/explore/${claim.reportId}`}>
                    <Button variant="outline" size="sm" className="rounded-xl text-xs gap-1.5 shrink-0">
                      <span>Inspect Item</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
                <FileCheck2 className="mx-auto h-8 w-8 text-slate-400" />
                <h3 className="text-sm font-bold text-slate-950">No Pending Claims</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  When you initiate a double-blind ownership verification claim on a found item, its status and custody audit trail will appear here.
                </p>
              </div>
            )}
          </FadeIn>
        )}

        {/* Tab 4: Role Privileges */}
        {activeTab === "roles" && (
          <FadeIn className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    Active Permissions for {roleDef.label}
                  </h3>
                  <p className="text-xs text-slate-500">{roleDef.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {roleDef.permissions.map((perm) => (
                  <div
                    key={perm}
                    className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/80 bg-slate-50/70"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="font-mono font-medium text-slate-800">{perm}</span>
                  </div>
                ))}
              </div>

              {isInstitutional(userRole) && (
                <div className="mt-4 rounded-xl bg-indigo-50 border border-indigo-200/70 p-4 text-xs text-indigo-900 flex items-start gap-2.5">
                  <Building2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>FINDNET Institutional Custody Granted:</strong> You hold authorization to register custody handovers, inspect double-blind claim proofs, and issue verified collection tokens.
                  </span>
                </div>
              )}
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
