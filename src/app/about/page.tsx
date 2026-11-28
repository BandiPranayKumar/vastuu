"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Globe, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Plane,
  Train,
  School,
  Hotel,
  Compass,
  Users
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="panIndia">About VASTUU</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            One India. One Network.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            VASTUU is an independent technology platform created to solve the fragmented lost and found problem across India. Every lost item deserves a transparent, secure way back to its owner.
          </p>
        </div>

        {/* Mission & Brand Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">National Unity</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Belongings lost in transit don&apos;t respect municipal boundaries. We unite all 28 states and 8 union territories into one searchable discovery grid.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Engineering Discipline</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Built on production-grade standards: React.js, PostgreSQL, PostGIS, BGE-M3 multilingual embeddings, and end-to-end audit logging.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Truth & Integrity</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We never fabricate user numbers, recoveries, or false partnerships. Features are introduced transparently phase by phase.
            </p>
          </div>
        </div>

        {/* FINDNET Organization Platform Section */}
        <div className="rounded-3xl border border-slate-200 bg-slate-900 text-white p-8 sm:p-12 space-y-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <Badge variant="panIndia" className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30">
                Institutional Network
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-white mt-2">
                FINDNET for Organizations & Authorities
              </h2>
              <p className="text-slate-400 text-sm mt-1 max-w-xl">
                Connecting transit authorities, educational campuses, airports, and hospitality hubs to the national registry.
              </p>
            </div>
            <Link href="/contact">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
                Partner with FINDNET
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-slate-300">
            <div className="rounded-xl bg-slate-800/60 p-4 space-y-2 border border-slate-700">
              <Plane className="h-5 w-5 text-indigo-400" />
              <h4 className="font-bold text-white text-sm">Airports & Aviation</h4>
              <p className="text-slate-400">Streamline baggage reclaim desks and security lost-and-found across terminals.</p>
            </div>

            <div className="rounded-xl bg-slate-800/60 p-4 space-y-2 border border-slate-700">
              <Train className="h-5 w-5 text-indigo-400" />
              <h4 className="font-bold text-white text-sm">Railways & Metro Lines</h4>
              <p className="text-slate-400">Index property deposited at station master offices and metro customer service kiosks.</p>
            </div>

            <div className="rounded-xl bg-slate-800/60 p-4 space-y-2 border border-slate-700">
              <School className="h-5 w-5 text-indigo-400" />
              <h4 className="font-bold text-white text-sm">Universities & Institutes</h4>
              <p className="text-slate-400">Campus lost property registries for student IDs, laptops, books, and sports gear.</p>
            </div>

            <div className="rounded-xl bg-slate-800/60 p-4 space-y-2 border border-slate-700">
              <Hotel className="h-5 w-5 text-indigo-400" />
              <h4 className="font-bold text-white text-sm">Hotels, Malls & Venues</h4>
              <p className="text-slate-400">Hospitality housekeeping desk integration with verified return receipts.</p>
            </div>
          </div>
        </div>

        {/* Transparent Roadmap */}
        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-2xl font-bold text-slate-900">Phase-by-Phase Execution Standard</h3>
            <p className="text-sm text-slate-600">
              Every phase is built to completion and verified before proceeding to the next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                <span>Phase 1: Foundation</span>
              </div>
              <p className="text-slate-600">Audit, React.js architecture & Prisma models.</p>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-indigo-800">
                <CheckCircle2 className="h-4 w-4" />
                <span>Phase 2: Public Experience</span>
              </div>
              <p className="text-slate-600">Company-quality website, exploration & brand identity.</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
              <div className="font-bold text-slate-700">Phase 3: Auth & RBAC</div>
              <p className="text-slate-500">6 user roles, secure sessions, verified accounts.</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
              <div className="font-bold text-slate-700">Phase 4: Reporting System</div>
              <p className="text-slate-500">Lost and Found multi-step guided forms & S3 storage.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
