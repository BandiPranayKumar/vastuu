"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Sparkles, 
  Compass, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Layers,
  Terminal,
  Server,
  User,
  ShieldAlert,
  SlidersHorizontal,
  Activity,
  FileText,
  Clock,
  Eye,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight
} from "lucide-react";
import { CORE_MODULES, INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

export default function HomePage() {
  // React state for portal view switching
  const [activePortal, setActivePortal] = useState<"user" | "admin" | "findnet">("user");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  return (
    <div className="relative min-h-screen">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 subtle-grid pointer-events-none -z-10" />

      {/* Portal Switcher Bar */}
      <div className="border-b border-slate-200 bg-white/90 sticky top-16 z-40 backdrop-blur px-4 py-2.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Portal Mode:
            </span>
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setActivePortal("user")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                  activePortal === "user"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>User Portal</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePortal("admin")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                  activePortal === "admin"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Admin Command Centre</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePortal("findnet")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                  activePortal === "findnet"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>FINDNET Institutions</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span>React.js Frontend Engine Active</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          PORTAL VIEW 1: USER PORTAL
          ========================================================================= */}
      {activePortal === "user" && (
        <>
          {/* Hero Section */}
          <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto space-y-6">
                
                {/* National Coverage Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-4 py-1.5 text-xs font-medium text-indigo-800 shadow-sm">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Pan-India Coverage across 28 States & 8 Union Territories</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl font-sans">
                  Lost something? <br />
                  <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-900 bg-clip-text text-transparent">
                    Let&apos;s help you find it.
                  </span>
                </h1>

                {/* Tagline */}
                <p className="text-lg text-slate-600 sm:text-xl leading-relaxed">
                  One India. One Network. Every Lost Item Deserves a Way Back. <br className="hidden sm:inline" />
                  An AI-assisted platform discovering lost belongings across cities, transit hubs, and institutions.
                </p>

                {/* Universal Search Input */}
                <div className="mx-auto max-w-2xl pt-4">
                  <div className="relative flex items-center rounded-2xl border-2 border-slate-200 bg-white p-2 shadow-lg shadow-indigo-100/50 transition-all focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-100">
                    <Search className="ml-3 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g. Black laptop backpack at Hyderabad airport, or Titan watch in Mumbai"
                      className="w-full border-none bg-transparent px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      aria-label="Universal search input"
                    />
                    <Button className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm font-medium">
                      Search Items
                    </Button>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Default search scope: <strong>All India</strong>. Distance influences ranking without eliminating cross-city matches.
                  </p>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <Link href="/reports/lost">
                    <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white shadow-md font-medium">
                      I Lost Something
                    </Button>
                  </Link>
                  <Link href="/reports/found">
                    <Button size="lg" variant="outline" className="border-slate-300 hover:bg-slate-100 font-medium">
                      I Found Something
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Item Categories */}
          <section className="py-12 border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <h3 className="text-xl font-bold text-slate-900">Explore by Category</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Filter lost and found items categorized by verified item types
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {ITEM_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all ${
                      selectedCategory === cat.id
                        ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
                        : "border-slate-200 bg-slate-50/40 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800 mt-1">{cat.label}</span>
                    <span className="text-[11px] text-slate-500 mt-0.5">Explore reports</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* =========================================================================
          PORTAL VIEW 2: ADMIN COMMAND CENTRE PORTAL
          ========================================================================= */}
      {activePortal === "admin" && (
        <section className="py-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="destructive">Restricted Admin Role</Badge>
                <span className="text-xs font-mono text-slate-500">VASTUU Command Centre v1.0</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Platform Operations & Moderation Console
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Centralized oversight for reports, ownership claim reviews, suspicious activity, and audit logs.
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="gap-1.5">
                <Activity className="h-4 w-4" />
                <span>Health Metrics</span>
              </Button>
              <Button size="sm" className="bg-slate-900 text-white gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                <span>Moderation Queue</span>
              </Button>
            </div>
          </div>

          {/* Quick Metrics (Database Connected in Later Phases) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">Active Reports (Pan-India)</CardDescription>
                <CardTitle className="text-2xl font-bold text-slate-900">0</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-500">
                Awaiting reports in Phase 4
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">Pending Claims</CardDescription>
                <CardTitle className="text-2xl font-bold text-amber-600">0</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-500">
                Double-blind verification queue
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">FINDNET Verified Partners</CardDescription>
                <CardTitle className="text-2xl font-bold text-indigo-600">0</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-500">
                Airports, Metros, Railways, Campuses
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">AI Match Candidates</CardDescription>
                <CardTitle className="text-2xl font-bold text-emerald-600">0</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-500">
                BGE-M3 & OpenCLIP embeddings
              </CardContent>
            </Card>
          </div>

          {/* Admin Navigation Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900">Claim Moderation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Review private evidence questions, serial number hashes, and authorize ownership handovers without exposing claimant PII.
              </p>
              <Badge variant="outline">Phase 8 / 11</Badge>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900">Suspicious Activity Review</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated detection of duplicate reports, anomalous claim frequency, abusive messages, or unverified organization claims.
              </p>
              <Badge variant="outline">Phase 11</Badge>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900">Audit Logs & Governance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Immutable system audit trail tracking all state transitions, user access, evidence views, and verified item recoveries.
              </p>
              <Badge variant="outline">Phase 11</Badge>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          PORTAL VIEW 3: FINDNET INSTITUTIONS PORTAL
          ========================================================================= */}
      {activePortal === "findnet" && (
        <section className="py-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="panIndia">FINDNET Network</Badge>
                <span className="text-xs font-mono text-slate-500">Institutional Integration</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                FINDNET Verified Organization Network
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Connecting airports, railway hubs, metro lines, colleges, hotels, and malls into one unified discovery grid.
              </p>
            </div>
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
              Register Organization
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Airports & Transit Hubs</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </CardTitle>
                <CardDescription className="text-xs">
                  Direct baggage and lost-item sync with airport security and lost-property desks.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Universities & Colleges</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </CardTitle>
                <CardDescription className="text-xs">
                  Campus-wide lost property management for students, libraries, and hostels.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Hotels, Malls & Venues</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </CardTitle>
                <CardDescription className="text-xs">
                  Hospitality and retail lost-and-found recovery with verified custodian tracking.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      )}

      {/* Phase 1 Technical Foundation Verification Section */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="success">Phase 1 Complete</Badge>
                <span className="text-xs font-mono text-slate-500">v0.1.0-foundation</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-2">
                Technical Foundation & Architectural Audit
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-2 md:mt-0">
              Verified React.js components, TypeScript strictness, Prisma ORM schema & Tailwind tokens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Server className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px]">React.js</Badge>
                </div>
                <CardTitle className="text-base mt-3">React.js Frontend Engine</CardTitle>
                <CardDescription className="text-xs">
                  Modern React 18 with reactive state management, portal switching & strict typing.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>React.js Engine Verified</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Database className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px]">PostgreSQL</Badge>
                </div>
                <CardTitle className="text-base mt-3">Prisma Relational Model</CardTitle>
                <CardDescription className="text-xs">
                  All 32 core relational entities modelled with PostGIS & pgvector considerations.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Schema & Client Configured</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Layers className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px]">shadcn/ui</Badge>
                </div>
                <CardTitle className="text-base mt-3">Design Token System</CardTitle>
                <CardDescription className="text-xs">
                  Color palette, typography tokens, reusable buttons, cards, inputs and alerts.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Design Tokens Ready</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px]">Pan-India</Badge>
                </div>
                <CardTitle className="text-base mt-3">Administrative Dataset</CardTitle>
                <CardDescription className="text-xs">
                  Full 28 states & 8 Union Territories normalized in application constants.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Pan-India Scope Active</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
