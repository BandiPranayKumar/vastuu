"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/common/logo";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import {
  CheckCircle2,
  Plane,
  Train,
  School,
  Hotel,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto space-y-5">
          <div className="flex justify-center pb-2">
            <Logo variant="stacked" size="md" />
          </div>
          <Badge variant="panIndia">About VASTUU</Badge>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            One India. One Network.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            VASTUU is an independent technology platform building a unified Pan-India lost and found
            discovery and recovery network—connecting citizens, travelers, and verified institutions.
          </p>
        </FadeIn>

        {/* Principles */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Pan-India Reach",
              desc: "Belongings lost during interstate travel should never fall through municipal silos. All 28 states and 8 UTs share one discovery layer.",
            },
            {
              title: "Engineering Rigor",
              desc: "Built on React.js, strict TypeScript, PostgreSQL, PostGIS route geometry, and multimodal embeddings with complete auditability.",
            },
            {
              title: "Radical Honesty",
              desc: "We never invent user numbers, recovery counts, or unverified partnerships. Every phase is shipped and verified step by step.",
            },
          ].map((p) => (
            <StaggerItem key={p.title}>
              <div className="card-shimmer h-full rounded-3xl border border-slate-200 bg-slate-50/70 p-7 space-y-2.5">
                <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* FINDNET */}
        <FadeIn>
          <div className="rounded-[2.25rem] bg-slate-950 text-white p-8 sm:p-12 space-y-8 shadow-2xl relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30">
                  FINDNET Institutional Platform
                </Badge>
                <h2 className="text-3xl font-black tracking-tight text-white mt-3">
                  FINDNET for Verified Organizations
                </h2>
                <p className="text-slate-400 text-sm mt-1 max-w-xl">
                  Designed for transit authorities, airports, campuses, and hospitality venues.
                  Unverified organizations are never displayed as verified.
                </p>
              </div>
              <Link href="/contact">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-6">
                  Inquire for FINDNET
                </Button>
              </Link>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
              {[
                { Icon: Plane, title: "Airports & Aviation", desc: "Terminal lost-property and baggage reclaim desk workflows." },
                { Icon: Train, title: "Railways & Metros", desc: "Station superintendent and metro kiosk lost property sync." },
                { Icon: School, title: "Universities & Campuses", desc: "Centralized student ID, laptop, and hostel recovery desks." },
                { Icon: Hotel, title: "Hotels, Malls & Venues", desc: "Hospitality housekeeping logs with verified custodian handovers." },
              ].map((org) => (
                <div
                  key={org.title}
                  className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-2.5"
                >
                  <org.Icon className="h-5 w-5 text-indigo-400" />
                  <h4 className="font-bold text-white text-sm">{org.title}</h4>
                  <p className="text-slate-400 leading-relaxed">{org.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Execution Roadmap */}
        <div className="space-y-6">
          <FadeIn className="border-b border-slate-200 pb-3">
            <h3 className="text-2xl font-bold text-slate-950">Phased Rollout Status</h3>
            <p className="text-sm text-slate-600">
              Built cleanly phase by phase with user verification at every milestone.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <StaggerItem>
              <div className="h-full rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Phase 1: Foundation</span>
                </div>
                <p className="text-slate-600">Architecture audit, React.js setup & Prisma schema.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-indigo-800">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Phase 2: Public Product</span>
                </div>
                <p className="text-slate-600">Brand identity, animated UX & All-India explore.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <div className="font-bold text-slate-800">Phase 3: Auth & RBAC</div>
                <p className="text-slate-500">6 roles, secure sessions, email verification.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <div className="font-bold text-slate-800">Phases 4–12</div>
                <p className="text-slate-500">Reporting, AI matching, Trust, LOSTPATH, FINDNET & Admin.</p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </div>
  );
}
