"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import {
  ShieldCheck,
  Lock,
  EyeOff,
  FileCheck,
  Building2,
  Users,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 py-16 sm:py-24">
      {/* Editorial Hero Header with Ambient Aura */}
      <section className="relative hero-surface ambient-glow pb-16 pt-8 border-b border-slate-200/80 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <Badge variant="panIndia" className="mx-auto">
            VASTUU Trust &amp; Safety Standard
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.1]">
            Privacy-First Verification &amp; Safe Recovery
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Security and privacy are foundational architectural rules in VASTUU—never optional add-ons. Designed to eliminate extortion, protect PII, and verify genuine ownership.
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-mono pt-2">
            <span>Zero-PII Public Policy</span>
            <span>·</span>
            <span>Double-Blind Verification</span>
            <span>·</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              FINDNET Custody Verified
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Core Pillars */}
        <div>
          <FadeIn className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              The 4 Safety Pillars
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Zero-Compromise Security Architecture
            </h2>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                Icon: EyeOff,
                title: "Zero-PII Public Policy",
                desc: "Phone numbers, residential addresses, government ID numbers, and exact sensitive coordinates are never displayed publicly.",
              },
              {
                Icon: Lock,
                title: "Double-Blind Claims",
                desc: "Claimants submit private identifying clues or serial numbers. One claimant's answers are never exposed to another.",
              },
              {
                Icon: FileCheck,
                title: "Private Evidence Vault",
                desc: "Purchase invoices and proof documents reside in private object storage using short-lived signed expiring URLs.",
              },
              {
                Icon: ShieldCheck,
                title: "Human Custody Oversight",
                desc: "AI ranks candidate similarity, but human custodians or authorized FINDNET staff always verify proof before release.",
              },
            ].map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <pillar.Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{pillar.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Handover Guidelines Card */}
        <FadeIn>
          <div id="handover" className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm space-y-8 scroll-mt-24">
            <div className="border-b border-slate-100 pb-5">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Official Protocols
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                Safe Handover Guidelines
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Standard safety protocols when coordinating the return of recovered belongings across India.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700 leading-relaxed">
              <div className="space-y-3.5 bg-slate-50/70 p-6 sm:p-8 rounded-2xl border border-slate-200/80">
                <h4 className="font-bold text-slate-950 text-sm flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-indigo-600" />
                  <span>Preferred: FINDNET Institutional Desks</span>
                </h4>
                <p className="text-slate-600">
                  Where items are found at transit hubs or campuses, exchanges should take place at official airport lost-property counters, railway station master rooms, or metro customer service points.
                </p>
                <div className="pt-1 flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Documented chain-of-custody handoff receipt provided</span>
                </div>
              </div>

              <div className="space-y-3.5 bg-slate-50/70 p-6 sm:p-8 rounded-2xl border border-slate-200/80">
                <h4 className="font-bold text-slate-950 text-sm flex items-center gap-2">
                  <Users className="h-4 w-4 text-indigo-600" />
                  <span>In-Person Exchange Safety Rules</span>
                </h4>
                <ul className="space-y-2 list-disc list-inside text-slate-600">
                  <li>Meet only in high-visibility public places with CCTV coverage.</li>
                  <li>Keep all communication inside VASTUU protected messaging.</li>
                  <li>Never share private residential addresses or OTPs.</li>
                  <li>Inspect item functionality before signing the recovery acknowledgment.</li>
                </ul>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Clean Architectural Closing Action Card (Matches Homepage Light Aesthetic) */}
        <FadeIn>
          <div className="rounded-3xl bg-white border border-slate-200/90 text-slate-950 p-8 sm:p-12 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950">
                Report a Safety Concern or Suspicious Activity
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our Trust &amp; Safety desk reviews reported anomalies, extortion attempts, or invalid claim patterns 24/7. Authorized officers can also access the national authority terminal.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/authority">
                <button
                  type="button"
                  className="rounded-full border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-800 px-5 py-2.5 text-xs font-bold tracking-wide shadow-2xs hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Authority Terminal →
                </button>
              </Link>
              <Link href="/contact">
                <button
                  type="button"
                  className="rounded-full bg-slate-950 text-white hover:bg-black px-6 py-2.5 text-xs font-bold tracking-wide shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Contact Safety Desk →
                </button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
