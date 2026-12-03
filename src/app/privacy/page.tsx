"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import {
  ShieldCheck,
  Lock,
  MapPin,
  Cpu,
  FileCheck2,
  Trash2,
  AlertCircle,
  ArrowRight,
  EyeOff,
  Building2,
  CheckCircle2,
} from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 py-16 sm:py-24">
      {/* Editorial Hero Header with Ambient Aura */}
      <section className="relative hero-surface ambient-glow pb-16 pt-8 border-b border-slate-200/80 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <Badge variant="panIndia" className="mx-auto">
            Architectural Data Protection Standard
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.1]">
            Privacy Policy &amp; Zero-PII Commitment
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            VASTUU is engineered from the ground up on data minimization. Personal phone numbers, government IDs, and exact addresses are programmatically masked from public registries.
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-mono pt-2">
            <span>Version 2.4</span>
            <span>·</span>
            <span>Governed under Indian IT Regulations</span>
            <span>·</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              Zero-PII Active
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* 4 Architectural Zero-PII Pillars */}
        <div>
          <FadeIn className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              The 4 Pillars of Zero-PII
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-950">
              How Your Privacy is Guaranteed
            </h2>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: EyeOff,
                title: "Zero Public PII",
                desc: "Phone numbers, email addresses, and names are never displayed on public listings or search queries.",
              },
              {
                icon: MapPin,
                title: "Approximate Zones",
                desc: "Public listings show broad transit areas only (e.g. Terminal 1 Concourse), never private addresses.",
              },
              {
                icon: Lock,
                title: "Double-Blind Claims",
                desc: "Claimants verify ownership by providing private serials or identifying details evaluated securely.",
              },
              {
                icon: Cpu,
                title: "Vector Embeddings",
                desc: "AI comparisons use mathematical vector coordinates, never storing or profiling personal biometric identities.",
              },
            ].map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-950">{pillar.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Detailed Sections in Clean Editorial Cards */}
        <div className="space-y-6">
          {/* Section 1 */}
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  01
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Architectural Zero-PII Policy
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                VASTUU fundamentally rejects the practice of publishing personal phone numbers on public lost-and-found boards. In public search listings across all 28 states and 8 Union Territories, we strictly prohibit and programmatically sanitize:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Personal mobile and residential telephone numbers",
                  "Unverified private or business email addresses",
                  "Government ID numbers (Aadhaar, PAN, Voter ID, Passport)",
                  "Exact residential house, flat, or private postal addresses",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Section 2 */}
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  02
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Public vs. Private Location Data
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                When an item is reported, users provide an approximate public location (e.g., &quot;Terminal 1 Concourse, Hyderabad Airport&quot;) which is indexed for discovery. Any exact sensitive location (such as specific locker numbers, private residential sectors, or exact seat numbers) is stored separately in restricted encrypted fields accessible solely during authorized double-blind verification.
              </p>
            </div>
          </FadeIn>

          {/* Section 3 */}
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  03
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Claim Evidence &amp; Double-Blind Verification
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Photographs of purchase invoices, warranty receipts, or personal identity clues uploaded to verify ownership are stored in access-controlled object storage. Evidence is never indexed by search engines and is only viewable by authorized FINDNET custodians through temporary signed expiring URLs.
              </p>
            </div>
          </FadeIn>

          {/* Section 4 */}
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  04
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  AI Embeddings &amp; Vector Math Integrity
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Item descriptions and uploaded public photographs processed by our multimodal AI models (BGE-M3 and OpenCLIP) generate mathematical vector embeddings for similarity calculation. These embeddings represent semantic concepts and visual shapes, not personal biometric or private identity records.
              </p>
            </div>
          </FadeIn>

          {/* Section 5 */}
          <FadeIn>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  05
                </span>
                <h3 className="text-xl font-bold text-slate-950">
                  Data Retention, Reconnection Confirmation &amp; Deletion
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Once a report is marked RECOVERED and confirmed by both parties, sensitive claim evidence is scheduled for automated archival and deletion in compliance with data hygiene standards.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Luminous Closing Reassurance Card */}
        <FadeIn>
          <div className="rounded-3xl bg-gradient-to-br from-indigo-50/80 via-white to-slate-50 border border-indigo-200/70 text-slate-950 p-8 sm:p-12 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100/80 px-3 py-1 text-[11px] font-bold text-indigo-700">
                Data Protection Officer
              </span>
              <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
                Questions about our Zero-PII Policy?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our dedicated Data Protection Officer oversees compliance with Indian Information Technology and Data Protection frameworks.
              </p>
            </div>

            <Link href="/contact">
              <button
                type="button"
                className="rounded-full bg-slate-950 text-white hover:bg-indigo-600 px-6 py-3 text-xs font-bold tracking-wide shadow-sm hover:scale-[1.02] active:scale-95 transition-all shrink-0"
              >
                Contact Privacy Officer →
              </button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
