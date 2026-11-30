"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  Building2,
  Plane,
  Train,
  School,
  Hotel,
  Hospital,
  ShoppingBag,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ExternalLink,
  Search,
  Sparkles,
  MapPin,
  ChevronRight,
  Clock,
  KeyRound,
  FileText,
  BarChart3,
  Users,
  Shield,
  Layers,
  Phone,
  Mail,
  AlertCircle,
  HelpCircle,
  PlusCircle,
  TrendingUp,
  Activity,
  Check,
} from "lucide-react";
import { ALL_INDIAN_REGIONS } from "@/lib/constants";
import {
  Institution,
  InstitutionType,
  DeskMetrics,
  OrgAnalytics,
  SEED_INSTITUTIONS,
  INSTITUTION_DESKS_METRICS,
  MOCK_ORG_ANALYTICS,
  getOrgDashboardStats,
} from "@/lib/findnet-org";

const TYPE_CONFIG: Record<
  InstitutionType,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string; badgeBg: string }
> = {
  AIRPORT: { label: "Airport", icon: Plane, color: "text-sky-600", badgeBg: "bg-sky-50 text-sky-700 border-sky-200" },
  RAILWAY: { label: "Railway", icon: Train, color: "text-amber-600", badgeBg: "bg-amber-50 text-amber-700 border-amber-200" },
  METRO: { label: "Metro Transit", icon: Train, color: "text-emerald-600", badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  CAMPUS: { label: "University", icon: School, color: "text-indigo-600", badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  HOTEL: { label: "Hospitality", icon: Hotel, color: "text-rose-600", badgeBg: "bg-rose-50 text-rose-700 border-rose-200" },
  HOSPITAL: { label: "Healthcare", icon: Hospital, color: "text-teal-600", badgeBg: "bg-teal-50 text-teal-700 border-teal-200" },
  MALL: { label: "Retail Mall", icon: ShoppingBag, color: "text-purple-600", badgeBg: "bg-purple-50 text-purple-700 border-purple-200" },
  GOVERNMENT: { label: "Public Authority", icon: Landmark, color: "text-blue-600", badgeBg: "bg-blue-50 text-blue-700 border-blue-200" },
};

export default function FindnetOrgPage() {
  const [activeTab, setActiveTab] = useState<"directory" | "analytics" | "onboard" | "network">("directory");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [institutions, setInstitutions] = useState<Institution[]>(SEED_INSTITUTIONS);
  const [selectedOrgId, setSelectedOrgId] = useState<string>("org-dial-delhi");
  const [inspectedOrg, setInspectedOrg] = useState<Institution | null>(null);

  // Onboarding Wizard State
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<Institution | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "AIRPORT" as InstitutionType,
    city: "New Delhi",
    state: "Delhi",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    estimatedDesks: 2,
    holdingCapacity: 100,
    statutoryRetentionDays: 90,
    nodalOfficerDesignation: "Chief Security Officer / LPO In-Charge",
    documentType: "GOVT_REGISTRATION" as const,
    documentNumber: "",
    notes: "",
    complianceAcknowledged: false,
  });

  const stats = useMemo(() => {
    const totalPartners = institutions.length;
    const activeDesks = institutions.reduce((acc, curr) => acc + curr.activeDesks, 0);
    const totalLogged = institutions.reduce((acc, curr) => acc + curr.totalItemsLogged, 0);
    const avgRecoveryRate =
      totalPartners > 0
        ? Number((institutions.reduce((acc, curr) => acc + curr.recoveryRate, 0) / totalPartners).toFixed(1))
        : 88.5;
    const citiesCovered = Array.from(new Set(institutions.map((i) => i.city))).length;

    return { totalPartners, activeDesks, totalItemsLogged: totalLogged, avgRecoveryRate, citiesCovered };
  }, [institutions]);

  const filteredInstitutions = useMemo(() => {
    return institutions.filter((org) => {
      const matchSearch =
        org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org.verificationCode.toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = typeFilter === "ALL" || org.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [institutions, searchQuery, typeFilter]);

  const selectedAnalytics: OrgAnalytics = useMemo(() => {
    if (MOCK_ORG_ANALYTICS[selectedOrgId]) {
      return MOCK_ORG_ANALYTICS[selectedOrgId];
    }
    const current = institutions.find((i) => i.id === selectedOrgId);
    return {
      orgId: selectedOrgId,
      orgName: current?.name || "Partner Hub",
      totalItemsAllTime: current?.totalItemsLogged || 140,
      totalRecovered: Math.round((current?.totalItemsLogged || 140) * 0.86),
      recoveryRate: current?.recoveryRate || 86.0,
      avgResponseTimeHours: 5.2,
      flaggedItems: 1,
      activeStaff: 6,
      peakIntakeHour: "11:00 - 15:00",
      auditScore: 97.4,
      monthlyIntakeTrend: [
        { month: "Jun", intake: 22, recovered: 19 },
        { month: "Jul", intake: 28, recovered: 24 },
        { month: "Aug", intake: 31, recovered: 27 },
        { month: "Sep", intake: 26, recovered: 22 },
        { month: "Oct", intake: 34, recovered: 29 },
        { month: "Nov", intake: 20, recovered: 17 },
      ],
      categoryDistribution: [
        { category: "Electronics & Phones", count: 52, percentage: 41 },
        { category: "Bags & Wallets", count: 38, percentage: 30 },
        { category: "IDs & Cards", count: 24, percentage: 19 },
        { category: "Miscellaneous", count: 12, percentage: 10 },
      ],
    };
  }, [selectedOrgId, institutions]);

  const selectedDesks: DeskMetrics[] = useMemo(() => {
    return (
      INSTITUTION_DESKS_METRICS[selectedOrgId] || [
        {
          deskId: `${selectedOrgId}-d1`,
          deskName: "Main Facility Custodial Desk #1",
          category: institutions.find((i) => i.id === selectedOrgId)?.type || "AIRPORT",
          itemsIn30Days: 45,
          pendingClaims: 3,
          recoveredItems: 42,
          avgHandoverDays: 1.8,
          statutoryDays: 90,
          occupancyPercent: 52,
          status: "ONLINE",
        },
      ]
    );
  }, [selectedOrgId, institutions]);

  async function handleOnboardSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.contactEmail || !formData.contactPhone) {
      alert("Please fill in all mandatory institutional details.");
      return;
    }
    if (!formData.complianceAcknowledged) {
      alert("Please accept the Custodial & DPDPA 2023 Compliance Declaration.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/findnet/org", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success && data.organization) {
        setInstitutions((prev) => [data.organization, ...prev]);
        setSubmitSuccess(data.organization);
        setSelectedOrgId(data.organization.id);
      } else {
        alert(data.error || "Failed to complete onboarding.");
      }
    } catch (err) {
      console.error(err);
      // Fallback local update
      const fallbackOrg: Institution = {
        id: `org-${Date.now()}`,
        name: formData.name,
        type: formData.type,
        city: formData.city,
        state: formData.state,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        website: formData.website,
        totalDesks: Number(formData.estimatedDesks) || 1,
        activeDesks: Number(formData.estimatedDesks) || 1,
        totalItemsLogged: 0,
        recoveryRate: 100.0,
        joinedDate: new Date().toISOString().split("T")[0],
        status: "ONBOARDING",
        verificationCode: `VASTUU-VER-${formData.type.slice(0, 4)}-${Math.floor(100 + Math.random() * 900)}`,
        logoText: formData.name.slice(0, 4).toUpperCase(),
        complianceBadge: `${formData.documentType.replace(/_/g, " ")} Verified`,
        holdingCapacityTotal: Number(formData.holdingCapacity) || 50,
        holdingCapacityUsed: 0,
        description: formData.notes || `Institutional recovery desk for ${formData.name}.`,
      };
      setInstitutions((prev) => [fallbackOrg, ...prev]);
      setSubmitSuccess(fallbackOrg);
      setSelectedOrgId(fallbackOrg.id);
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetWizard() {
    setWizardStep(1);
    setSubmitSuccess(null);
    setFormData({
      name: "",
      type: "AIRPORT",
      city: "New Delhi",
      state: "Delhi",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      website: "",
      estimatedDesks: 2,
      holdingCapacity: 100,
      statutoryRetentionDays: 90,
      nodalOfficerDesignation: "Chief Security Officer / LPO In-Charge",
      documentType: "GOVT_REGISTRATION",
      documentNumber: "",
      notes: "",
      complianceAcknowledged: false,
    });
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header Section */}
      <section className="relative overflow-hidden border-b border-slate-200/90 hero-surface ambient-glow">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.08),rgba(255,255,255,0))]" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12">
          <FadeIn>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs mb-3">
                  <Building2 className="h-3.5 w-3.5 text-indigo-600" />
                  FINDNET Institutional Partner Network
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  Institutional Hub & Partner Portal
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  Onboard verified transit authorities, airports, universities, and commercial hubs to India&apos;s
                  unified lost-property custodial grid. Monitor recovery velocity, audit digital chain-of-custody,
                  and streamline public handovers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  onClick={() => {
                    setActiveTab("onboard");
                    setSubmitSuccess(null);
                  }}
                  className="rounded-full bg-slate-950 hover:bg-black text-white px-5 py-2.5 text-xs font-bold shadow-sm inline-flex items-center gap-2"
                >
                  <PlusCircle className="h-4 w-4" />
                  Onboard New Hub
                </Button>
                <Link href="/findnet/desk">
                  <Button
                    variant="outline"
                    className="rounded-full border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-800 px-4 py-2.5 text-xs font-semibold shadow-2xs inline-flex items-center gap-1.5"
                  >
                    <KeyRound className="h-3.5 w-3.5 text-indigo-600" />
                    Staff Custody Terminal
                  </Button>
                </Link>
                <Link href="/findnet">
                  <Button
                    variant="ghost"
                    className="rounded-full text-slate-600 hover:text-slate-900 text-xs font-semibold px-3 py-2.5"
                  >
                    Network Overview
                  </Button>
                </Link>
              </div>
            </div>

            {/* Platform Metrics Bar */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-xs p-4 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <Building2 className="h-4 w-4 text-indigo-600" />
                  Verified Partners
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-950">{stats.totalPartners}</div>
                <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Tier-1 Institutional</div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-xs p-4 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <Layers className="h-4 w-4 text-sky-600" />
                  Active LPO Desks
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-950">{stats.activeDesks}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Across terminals & gates</div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-xs p-4 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <Lock className="h-4 w-4 text-amber-600" />
                  Logged in Custody
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-950">{stats.totalItemsLogged.toLocaleString()}</div>
                <div className="text-[11px] text-indigo-600 font-medium mt-0.5">Biometric Safe Lockers</div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-xs p-4 shadow-2xs">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  Avg Recovery Rate
                </div>
                <div className="mt-2 text-2xl font-bold text-emerald-600">{stats.avgRecoveryRate}%</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Validated physical return</div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-xs p-4 shadow-2xs col-span-2 sm:col-span-1">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <MapPin className="h-4 w-4 text-rose-500" />
                  Metropolitan Hubs
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-950">{stats.citiesCovered} Hubs</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Delhi · Mumbai · Bengaluru</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main Container & Tab Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-6">
          <div className="inline-flex rounded-xl bg-slate-100/90 p-1 border border-slate-200/80 gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab("directory")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === "directory"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              Partner Directory ({institutions.length})
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === "analytics"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Hub Analytics & Reports
            </button>
            <button
              onClick={() => setActiveTab("onboard")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === "onboard"
                  ? "bg-white text-indigo-700 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <PlusCircle className="h-3.5 w-3.5 text-indigo-600" />
              Onboard Institution
            </button>
            <button
              onClick={() => setActiveTab("network")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === "network"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Coverage & Standards
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            FINDNET Protocol Live · DPDPA 2023 Compliant
          </div>
        </div>

        {/* ============================================================== */}
        {/* TAB 1: PARTNER DIRECTORY */}
        {/* ============================================================== */}
        {activeTab === "directory" && (
          <div>
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search partner by name, city, or verification code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 shadow-2xs"
                />
              </div>

              {/* Type Category Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {["ALL", "AIRPORT", "RAILWAY", "METRO", "CAMPUS", "HOSPITAL", "MALL"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-all ${
                      typeFilter === type
                        ? "bg-slate-900 text-white border-slate-900 shadow-2xs"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {type === "ALL" ? "All Types" : TYPE_CONFIG[type as InstitutionType]?.label || type}
                  </button>
                ))}
              </div>
            </div>

            {/* Institution Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredInstitutions.map((org) => {
                const conf = TYPE_CONFIG[org.type] || TYPE_CONFIG.AIRPORT;
                const IconComponent = conf.icon;
                const occupancyRate = Math.round((org.holdingCapacityUsed / org.holdingCapacityTotal) * 100);

                return (
                  <div
                    key={org.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs hover:shadow-md transition-shadow relative overflow-hidden"
                  >
                    <div className="relative">
                      {/* Top Bar: Icon, Name & Type */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2.5 rounded-xl bg-slate-50 border border-slate-100 ${conf.color}`}>
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <div>
                            <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold border ${conf.badgeBg}`}>
                              {conf.label}
                            </span>
                            <h3 className="text-sm font-bold text-slate-950 mt-1 line-clamp-1">{org.name}</h3>
                          </div>
                        </div>

                        <Badge
                          variant="outline"
                          className={
                            org.status === "ACTIVE"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] font-bold"
                              : "bg-amber-50 text-amber-700 border-amber-200 text-[10px] font-bold"
                          }
                        >
                          {org.status}
                        </Badge>
                      </div>

                      <p className="mt-3 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {org.description}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span className="font-medium text-slate-700">{org.city}, {org.state}</span>
                      </div>

                      {/* Performance Metric Badges */}
                      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 rounded-xl bg-slate-50">
                          <div className="text-[10px] text-slate-500">Desks</div>
                          <div className="text-xs font-bold text-slate-900 mt-0.5">{org.activeDesks} active</div>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-50">
                          <div className="text-[10px] text-slate-500">Logged</div>
                          <div className="text-xs font-bold text-indigo-700 mt-0.5">{org.totalItemsLogged}</div>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-50">
                          <div className="text-[10px] text-slate-500">Recovery</div>
                          <div className="text-xs font-bold text-emerald-600 mt-0.5">{org.recoveryRate}%</div>
                        </div>
                      </div>

                      {/* Custody Capacity Bar */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                          <span>Lockers Occupied ({org.holdingCapacityUsed}/{org.holdingCapacityTotal})</span>
                          <span className="font-semibold text-slate-700">{occupancyRate}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              occupancyRate > 75 ? "bg-amber-500" : "bg-indigo-600"
                            }`}
                            style={{ width: `${Math.min(100, occupancyRate)}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-3 text-[10px] text-slate-400 flex items-center justify-between">
                        <span className="font-mono bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">
                          {org.verificationCode}
                        </span>
                        <span>Joined {org.joinedDate}</span>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedOrgId(org.id);
                          setActiveTab("analytics");
                        }}
                        className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 text-xs font-semibold px-2.5 h-8 inline-flex items-center gap-1"
                      >
                        <BarChart3 className="h-3.5 w-3.5" />
                        Analytics
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setInspectedOrg(org)}
                        className="rounded-lg text-slate-700 hover:bg-slate-50 text-xs font-semibold border-slate-200 px-3 h-8 inline-flex items-center gap-1"
                      >
                        Inspect Desks
                        <ChevronRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredInstitutions.length === 0 && (
              <div className="text-center py-16 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50">
                <Building2 className="mx-auto h-8 w-8 text-slate-400" />
                <h4 className="mt-2 text-sm font-bold text-slate-900">No partner institutions match criteria</h4>
                <p className="mt-1 text-xs text-slate-500">Try clearing filters or search terms.</p>
                <Button
                  onClick={() => {
                    setSearchQuery("");
                    setTypeFilter("ALL");
                  }}
                  className="mt-3 rounded-full text-xs"
                  size="sm"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: HUB ANALYTICS & REPORTS */}
        {/* ============================================================== */}
        {activeTab === "analytics" && (
          <div>
            {/* Top Selector Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200/90 bg-white mb-6 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">Institutional Performance Intelligence</h3>
                  <p className="text-xs text-slate-500">Real-time custody metrics, return times, and audit compliance.</p>
                </div>
              </div>

              {/* Org Selector */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <label className="text-xs font-semibold text-slate-600 whitespace-nowrap">Institution:</label>
                <select
                  value={selectedOrgId}
                  onChange={(e) => setSelectedOrgId(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                >
                  {institutions.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name} ({i.city})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Analytics KPI Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">All-Time Intake</span>
                  <Layers className="h-4 w-4 text-indigo-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-950">
                  {selectedAnalytics.totalItemsAllTime}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Logged into secure registry</div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Handed Over / Returned</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-emerald-600">
                  {selectedAnalytics.totalRecovered}
                </div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-1">
                  {selectedAnalytics.recoveryRate}% recovery velocity
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Avg Claim Verification</span>
                  <Clock className="h-4 w-4 text-sky-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-950">
                  {selectedAnalytics.avgResponseTimeHours} hrs
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Double-blind claim resolution</div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Custodial Audit Score</span>
                  <ShieldCheck className="h-4 w-4 text-indigo-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-indigo-600">
                  {selectedAnalytics.auditScore}%
                </div>
                <div className="text-[11px] text-slate-500 mt-1">DPDPA 2023 tamper audit</div>
              </div>
            </div>

            {/* Middle Section: Trends & Category Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Intake vs Recovery Trend Chart */}
              <div className="lg:col-span-2 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-950">6-Month Intake vs Recovery Trajectory</h4>
                    <p className="text-xs text-slate-500">Monthly volume of items registered vs physically returned</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <span className="flex items-center gap-1.5 text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" /> Intake
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-700">
                      <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" /> Handed Over
                    </span>
                  </div>
                </div>

                {/* Visual Bar representation */}
                <div className="mt-6 flex items-end justify-between gap-4 h-44 pt-4 border-b border-slate-100">
                  {selectedAnalytics.monthlyIntakeTrend.map((m) => {
                    const maxVal = Math.max(...selectedAnalytics.monthlyIntakeTrend.map((i) => i.intake)) || 100;
                    const intakeHeight = Math.round((m.intake / maxVal) * 120);
                    const recoveredHeight = Math.round((m.recovered / maxVal) * 120);

                    return (
                      <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                        <div className="flex items-end gap-1.5 h-32">
                          <div
                            style={{ height: `${intakeHeight}px` }}
                            className="w-4 sm:w-6 bg-indigo-500 rounded-t-sm transition-all hover:bg-indigo-600 relative group cursor-pointer"
                          >
                            <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded whitespace-nowrap pointer-events-none transition-opacity">
                              {m.intake} in
                            </span>
                          </div>
                          <div
                            style={{ height: `${recoveredHeight}px` }}
                            className="w-4 sm:w-6 bg-emerald-500 rounded-t-sm transition-all hover:bg-emerald-600 relative group cursor-pointer"
                          >
                            <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded whitespace-nowrap pointer-events-none transition-opacity">
                              {m.recovered} ret
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-slate-600">{m.month}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>Peak Intake Hours: <strong className="text-slate-800">{selectedAnalytics.peakIntakeHour}</strong></span>
                  <span>Active Custody Officers: <strong className="text-slate-800">{selectedAnalytics.activeStaff}</strong></span>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                <h4 className="text-sm font-bold text-slate-950 mb-1">Asset Category Distribution</h4>
                <p className="text-xs text-slate-500 mb-4">Breakdown of items registered in vaults</p>

                <div className="space-y-3">
                  {selectedAnalytics.categoryDistribution.map((cat) => (
                    <div key={cat.category}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-700">{cat.category}</span>
                        <span className="font-bold text-slate-900">{cat.percentage}% ({cat.count})</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-0.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" />
                    Statutory Holding Notice
                  </div>
                  Items are safeguarded under CCTV & biometric control. High-value assets undergo double-blind serial verification before release.
                </div>
              </div>
            </div>

            {/* Active Desks Breakdown Table */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-950">Configured Operational Desks</h4>
                  <p className="text-xs text-slate-500">Individual physical kiosk terminals under this institution</p>
                </div>
                <Link href="/findnet/desk">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs font-semibold rounded-lg border-slate-200 text-indigo-600 hover:bg-indigo-50"
                  >
                    Open Staff Terminal
                  </Button>
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Desk Name</th>
                      <th className="py-2.5 px-3">30-Day Intake</th>
                      <th className="py-2.5 px-3">Pending Claims</th>
                      <th className="py-2.5 px-3">Recovered</th>
                      <th className="py-2.5 px-3">Avg Handover</th>
                      <th className="py-2.5 px-3">Occupancy</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedDesks.map((d) => (
                      <tr key={d.deskId} className="hover:bg-slate-50/60">
                        <td className="py-3 px-3 font-medium text-slate-900">{d.deskName}</td>
                        <td className="py-3 px-3 text-slate-700">{d.itemsIn30Days} items</td>
                        <td className="py-3 px-3 font-semibold text-amber-600">{d.pendingClaims} pending</td>
                        <td className="py-3 px-3 font-semibold text-emerald-600">{d.recoveredItems} returned</td>
                        <td className="py-3 px-3 text-slate-600">{d.avgHandoverDays} days</td>
                        <td className="py-3 px-3">
                          <span className="font-semibold text-slate-800">{d.occupancyPercent}%</span>
                        </td>
                        <td className="py-3 px-3">
                          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px]">
                            {d.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: ONBOARD NEW INSTITUTION (3-STEP GUIDED WIZARD) */}
        {/* ============================================================== */}
        {activeTab === "onboard" && (
          <div className="max-w-3xl mx-auto">
            {submitSuccess ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center shadow-xs">
                <div className="mx-auto w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                  <Check className="h-6 w-6 stroke-[3]" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">Institutional Onboarding Submitted</h3>
                <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto">
                  <strong>{submitSuccess.name}</strong> has been enrolled into the FINDNET network.
                  A custody coordinator has been provisioned.
                </p>

                <div className="mt-6 p-4 rounded-xl bg-white border border-emerald-200/80 inline-block text-left max-w-md w-full">
                  <div className="text-xs text-slate-500 font-medium">Assigned Hub Verification Key:</div>
                  <div className="text-base font-mono font-bold text-indigo-700 mt-0.5">{submitSuccess.verificationCode}</div>
                  <div className="mt-3 text-xs text-slate-600 flex justify-between border-t border-slate-100 pt-2">
                    <span>Initial Desks: <strong>{submitSuccess.totalDesks}</strong></span>
                    <span>Status: <strong className="text-emerald-700">{submitSuccess.status}</strong></span>
                  </div>
                </div>

                <div className="mt-8 flex justify-center gap-3">
                  <Button
                    onClick={() => {
                      setActiveTab("directory");
                      setSubmitSuccess(null);
                    }}
                    className="rounded-full bg-slate-950 hover:bg-black text-white text-xs font-bold px-6 py-2"
                  >
                    View in Partner Directory
                  </Button>
                  <Button
                    variant="outline"
                    onClick={resetWizard}
                    className="rounded-full text-xs font-semibold px-4 py-2"
                  >
                    Onboard Another Facility
                  </Button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs">
                {/* Wizard Header & Stepper */}
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 mb-2">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Institutional Integration Wizard
                  </div>
                  <h2 className="text-2xl font-bold text-slate-950">Register New Institutional Partner</h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Connect an airport, railway hub, college campus, or municipal facility to VASTUU FINDNET.
                  </p>

                  {/* 3 Steps indicator */}
                  <div className="mt-6 flex items-center justify-between relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 bg-slate-100 -z-10" />
                    
                    {[
                      { step: 1, label: "Organization Info" },
                      { step: 2, label: "Desk & Custody" },
                      { step: 3, label: "Authority & Legal" },
                    ].map((s) => {
                      const isDone = wizardStep > s.step;
                      const isCurrent = wizardStep === s.step;
                      return (
                        <div key={s.step} className="flex flex-col items-center bg-white px-2">
                          <button
                            type="button"
                            onClick={() => setWizardStep(s.step as 1 | 2 | 3)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                              isDone
                                ? "bg-emerald-600 text-white"
                                : isCurrent
                                ? "bg-indigo-600 text-white ring-4 ring-indigo-50"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {isDone ? <Check className="h-4 w-4 stroke-[3]" /> : s.step}
                          </button>
                          <span className={`text-[11px] font-semibold mt-1.5 ${isCurrent ? "text-indigo-600" : "text-slate-500"}`}>
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={handleOnboardSubmit}>
                  {/* STEP 1: ORGANIZATION INFO */}
                  {wizardStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Official Institution / Authority Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rajiv Gandhi International Airport (RGIA) or IIT Madras"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Institution Category <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as InstitutionType })}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          >
                            <option value="AIRPORT">Airport Terminal</option>
                            <option value="RAILWAY">Railway Station Bureau</option>
                            <option value="METRO">Metro Transit Network</option>
                            <option value="CAMPUS">University / Academic Campus</option>
                            <option value="HOSPITAL">Hospital / Healthcare Facility</option>
                            <option value="HOTEL">Hotel / Hospitality Resort</option>
                            <option value="MALL">Shopping Mall / Retail Center</option>
                            <option value="GOVERNMENT">Government / Municipal Office</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Official Website / Portal
                          </label>
                          <input
                            type="url"
                            placeholder="https://authority.gov.in"
                            value={formData.website}
                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            City / District <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Hyderabad"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            State / Union Territory <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          >
                            {ALL_INDIAN_REGIONS.map((region) => (
                              <option key={region} value={region}>
                                {region}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Nodal Authority Email <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="lpo.officer@domain.in"
                            value={formData.contactEmail}
                            onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Direct Desk Contact Phone <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 40 6660 1234"
                            value={formData.contactPhone}
                            onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                        </div>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <Button
                          type="button"
                          onClick={() => {
                            if (!formData.name || !formData.contactEmail || !formData.city) {
                              alert("Please fill in required fields first.");
                              return;
                            }
                            setWizardStep(2);
                          }}
                          className="rounded-full bg-slate-950 text-white text-xs font-bold px-6 py-2"
                        >
                          Next: Custody Configuration →
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: CUSTODY & DESK CONFIGURATION */}
                  {wizardStep === 2 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Estimated Physical Desks / Kiosks
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="50"
                            value={formData.estimatedDesks}
                            onChange={(e) => setFormData({ ...formData, estimatedDesks: Number(e.target.value) })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                          <p className="text-[11px] text-slate-500 mt-1">Number of physical counters receiving lost items.</p>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Total Holding Vault Lockers
                          </label>
                          <input
                            type="number"
                            min="10"
                            max="1000"
                            value={formData.holdingCapacity}
                            onChange={(e) => setFormData({ ...formData, holdingCapacity: Number(e.target.value) })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                          <p className="text-[11px] text-slate-500 mt-1">Biometric or secure locker bays available.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Statutory Holding Window
                          </label>
                          <select
                            value={formData.statutoryRetentionDays}
                            onChange={(e) => setFormData({ ...formData, statutoryRetentionDays: Number(e.target.value) })}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          >
                            <option value={15}>15 Days (Rapid Transit / Metro)</option>
                            <option value={30}>30 Days (Standard Transit / Malls)</option>
                            <option value={60}>60 Days (Hospitals / Commercial)</option>
                            <option value={90}>90 Days (Aviation Standard / Airports)</option>
                            <option value={180}>180 Days (Colleges / Government)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Nodal Officer Title / Role
                          </label>
                          <input
                            type="text"
                            value={formData.nodalOfficerDesignation}
                            onChange={(e) => setFormData({ ...formData, nodalOfficerDesignation: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Operational Facility Notes / Specific Vault Locations
                        </label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Terminal 1 Arrival Security Kiosk, Baggage Reclaim Bay 4..."
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div className="pt-4 flex justify-between">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setWizardStep(1)}
                          className="rounded-full text-xs font-semibold px-4 py-2"
                        >
                          ← Back
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setWizardStep(3)}
                          className="rounded-full bg-slate-950 text-white text-xs font-bold px-6 py-2"
                        >
                          Next: Authority Verification →
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: STATUTORY VERIFICATION & SUBMIT */}
                  {wizardStep === 3 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Institutional Verification Proof Type
                          </label>
                          <select
                            value={formData.documentType}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                documentType: e.target.value as typeof formData.documentType,
                              })
                            }
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          >
                            <option value="GOVT_REGISTRATION">Government Department Registration</option>
                            <option value="AIRPORT_OPERATOR_AOC">Airport Operator AOC / BCAS Certificate</option>
                            <option value="UNIVERSITY_CHARTER">University Charter / UGC Recognition</option>
                            <option value="CORPORATE_CIN">Corporate CIN / MCA Incorporation</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Registration / License Number <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. BCAS/DEL/AOC/2021-99"
                            value={formData.documentNumber}
                            onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                          />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 text-xs text-slate-600">
                        <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                          <Lock className="h-4 w-4 text-indigo-600" />
                          DPDPA 2023 & Indian Custody Governance Standard
                        </div>
                        By integrating with VASTUU FINDNET, your institution agrees to adhere to zero-PII claimant protection, double-blind verification before physical custody handover, and statutory audit logging.
                      </div>

                      <div className="flex items-start gap-3 pt-2">
                        <input
                          type="checkbox"
                          id="complianceCheck"
                          required
                          checked={formData.complianceAcknowledged}
                          onChange={(e) => setFormData({ ...formData, complianceAcknowledged: e.target.checked })}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="complianceCheck" className="text-xs text-slate-700 leading-relaxed">
                          I declare that I am an authorized representative of <strong>{formData.name || "this institution"}</strong>.
                          I agree to standard chain-of-custody protocols and safe public recovery procedures.
                        </label>
                      </div>

                      <div className="pt-4 flex justify-between">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setWizardStep(2)}
                          className="rounded-full text-xs font-semibold px-4 py-2"
                        >
                          ← Back
                        </Button>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="rounded-full bg-slate-950 hover:bg-black text-white text-xs font-bold px-7 py-2.5 shadow-sm inline-flex items-center gap-2"
                        >
                          {isSubmitting ? "Enrolling Institution..." : "Submit Onboarding Application"}
                        </Button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: COVERAGE & STANDARDS */}
        {/* ============================================================== */}
        {activeTab === "network" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
              <h3 className="text-base font-bold text-slate-950">Pan-India Transit & Institutional Coverage Grid</h3>
              <p className="text-xs text-slate-600 mt-1">
                VASTUU FINDNET links municipal transport, inter-city railways, civil aviation, and higher education into a single synchronized recovery network.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>Northern Zone (NCR)</span>
                    <Badge variant="outline" className="bg-sky-50 text-sky-700 border-sky-200 text-[10px]">
                      Operational
                    </Badge>
                  </div>
                  <ul className="mt-3 text-xs text-slate-600 space-y-1.5">
                    <li>• IGI Airport (T1, T2, T3)</li>
                    <li>• New Delhi Railway Station</li>
                    <li>• DMRC Kashmere Gate</li>
                    <li>• AIIMS New Delhi Central</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>Western Zone (MMR)</span>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px]">
                      Operational
                    </Badge>
                  </div>
                  <ul className="mt-3 text-xs text-slate-600 space-y-1.5">
                    <li>• CSMT Mumbai Central LPO</li>
                    <li>• Mumbai Metro Line 1 & 2A</li>
                    <li>• IIT Bombay Security Office</li>
                    <li>• Phoenix Palladium Lower Parel</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>Southern Zone (BLR / MAA)</span>
                    <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200 text-[10px]">
                      Operational
                    </Badge>
                  </div>
                  <ul className="mt-3 text-xs text-slate-600 space-y-1.5">
                    <li>• Kempegowda Airport (KIA)</li>
                    <li>• Namma Metro Majestic & MG Road</li>
                    <li>• Phoenix Marketcity Whitefield</li>
                    <li>• Chennai Central Puratchi Thalaivar</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>Eastern Zone (KOL / BBI)</span>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-[10px]">
                      Onboarding
                    </Badge>
                  </div>
                  <ul className="mt-3 text-xs text-slate-600 space-y-1.5">
                    <li>• NSCBI Airport Kolkata</li>
                    <li>• Howrah Railway Junction</li>
                    <li>• Kolkata Metro Central Kiosk</li>
                    <li>• IIT Kharagpur Main Campus</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Custody Governance Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 w-fit mb-3">
                  <Lock className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-950">Zero-PII Double Blind Verification</h4>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Claimants describe secret markers (internal engraving, lock screen wallpaper, hidden contents) before staff verify physical assets. Neither party sees raw personal data.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 w-fit mb-3">
                  <KeyRound className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-950">Cryptographic Handover OTP</h4>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Upon verified ownership, a time-limited 6-digit OTP and digital recovery certificate are generated with SHA-256 ledger proof for legal indemnity.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 w-fit mb-3">
                  <Clock className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-950">Statutory Retention Enforcement</h4>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Automated notifications warn custody teams when an item approaches statutory retention limits (15–90 days) before municipal escheatment or auction.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Inspect Desks Modal Drawer */}
      <AnimatePresence>
        {inspectedOrg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-xl w-full p-6 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                <div>
                  <Badge variant="outline" className="text-[10px] font-bold mb-1">
                    {inspectedOrg.type} · {inspectedOrg.city}
                  </Badge>
                  <h3 className="text-base font-bold text-slate-950">{inspectedOrg.name}</h3>
                </div>
                <button
                  onClick={() => setInspectedOrg(null)}
                  className="text-slate-400 hover:text-slate-700 text-sm font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <div className="py-4 space-y-4 overflow-y-auto">
                <p className="text-xs text-slate-600">{inspectedOrg.description}</p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 text-[10px] block">Nodal Email</span>
                    <span className="font-semibold text-slate-900 break-all">{inspectedOrg.contactEmail}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 text-[10px] block">Nodal Phone</span>
                    <span className="font-semibold text-slate-900">{inspectedOrg.contactPhone}</span>
                  </div>
                </div>

                <div className="border border-slate-100 rounded-xl p-3 bg-slate-50/50">
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="font-semibold text-slate-700">Holding Vault Capacity</span>
                    <span className="text-slate-900 font-bold">
                      {inspectedOrg.holdingCapacityUsed} / {inspectedOrg.holdingCapacityTotal} bays
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{
                        width: `${Math.round((inspectedOrg.holdingCapacityUsed / inspectedOrg.holdingCapacityTotal) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-2">Desks Managed:</h4>
                  <div className="space-y-2">
                    {(INSTITUTION_DESKS_METRICS[inspectedOrg.id] || []).length > 0 ? (
                      INSTITUTION_DESKS_METRICS[inspectedOrg.id].map((desk) => (
                        <div
                          key={desk.deskId}
                          className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-white text-xs"
                        >
                          <div>
                            <div className="font-medium text-slate-900">{desk.deskName}</div>
                            <div className="text-[10px] text-slate-500">{desk.itemsIn30Days} items logged · {desk.avgHandoverDays}d avg turnaround</div>
                          </div>
                          <Link href={`/findnet/desk?deskId=${desk.deskId}`}>
                            <Button size="sm" variant="outline" className="h-7 text-[11px] rounded-lg">
                              Terminal →
                            </Button>
                          </Link>
                        </div>
                      ))
                    ) : (
                      <div className="p-3 text-xs text-slate-500 text-center bg-slate-50 rounded-lg">
                        Standard Custody Kiosk provisioned with {inspectedOrg.totalDesks} physical counters.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <Button
                  onClick={() => {
                    setSelectedOrgId(inspectedOrg.id);
                    setActiveTab("analytics");
                    setInspectedOrg(null);
                  }}
                  className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2"
                >
                  View Full Analytics
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setInspectedOrg(null)}
                  className="rounded-full text-xs font-semibold px-4 py-2"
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
