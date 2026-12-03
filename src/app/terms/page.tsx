"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import {
  Scale,
  ShieldAlert,
  Building2,
  CheckCircle2,
  Compass,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 py-16 sm:py-24">
      {/* Editorial Hero Header */}
      <section className="relative hero-surface ambient-glow pb-16 pt-8 border-b border-slate-200/80 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <Badge variant="panIndia" className="mx-auto">
            Platform Governance Standard
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.1]">
            Terms of Service &amp; Community Charter
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Governing the ethical use of VASTUU Technologies, verified FINDNET custody desks, and nationwide discovery workflows across India.
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-mono pt-2">
            <span>Effective: November 2026</span>
            <span>·</span>
            <span>Pan-India Jurisdiction</span>
            <span>·</span>
            <span className="text-indigo-600 font-semibold flex items-center gap-1">
              <Scale className="h-3.5 w-3.5" />
              Legally Binding
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Core Principles Grid */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Scale,
              title: "Honest Submissions",
              desc: "Citizens and finders agree to submit accurate, truthful reports. Fraudulent or predatory claims result in immediate banning and escalation.",
            },
            {
              icon: Compass,
              title: "AI Is Discovery, Not Proof",
              desc: "AI similarity rankings guide discovery. Handover requires authentic double-blind proof verified by the custodian.",
            },
            {
              icon: Building2,
              title: "FINDNET Institutional Trust",
              desc: "Airport, railway, and campus desks adhere to documented chain-of-custody logging and secure token handovers.",
            },
          ].map((item) => (
            <StaggerItem key={item.title}>
              <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all space-y-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-950">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Detailed Legal Sections */}
        <div className="space-y-6">
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  01
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Platform Nature &amp; Scope
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                VASTUU is an independent technological platform providing discovery, communication, and claim verification services across India. VASTUU is not a bailee, custodian, or law enforcement agency, and does not hold physical custody of items reported by independent users.
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  02
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Prohibited Activities &amp; Zero Tolerance
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Users agree to submit truthful, accurate lost and found reports. The following activities are strictly prohibited:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Submitting fraudulent reports or claiming items not owned",
                  "Listing hazardous, illegal, prohibited, or weapons-related items",
                  "Extortion or demanding unauthorized ransoms for returning items",
                  "Harassing finders, claimants, or institutional station staff",
                ].map((rule) => (
                  <div
                    key={rule}
                    className="flex items-center gap-2.5 p-3 rounded-xl border border-rose-200/70 bg-rose-50/50 text-xs text-rose-800"
                  >
                    <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  03
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Safe Handover Guidelines
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Users coordinating in-person handovers are strongly urged to meet in public, well-lit spaces such as metro customer service points or institutional desks. VASTUU disclaims liability for disputes arising from unauthorized off-platform arrangements.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Luminous Closing Banner */}
        <FadeIn>
          <div className="rounded-3xl bg-gradient-to-br from-indigo-50/80 via-white to-slate-50 border border-indigo-200/70 text-slate-950 p-8 sm:p-12 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100/80 px-3 py-1 text-[11px] font-bold text-indigo-700">
                Privacy Architecture
              </span>
              <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
                Review Our Zero-PII Privacy Policy
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Learn how we mathematically sanitize personal information and enforce double-blind verification across India.
              </p>
            </div>

            <Link href="/privacy">
              <button
                type="button"
                className="rounded-full bg-slate-950 text-white hover:bg-indigo-600 px-6 py-3 text-xs font-bold tracking-wide shadow-sm hover:scale-[1.02] active:scale-95 transition-all shrink-0"
              >
                Read Privacy Policy →
              </button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
