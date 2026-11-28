"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/common/motion-primitives";
import {
  ShieldCheck,
  Lock,
  EyeOff,
  FileCheck,
  AlertTriangle,
  Users,
  Building2,
} from "lucide-react";

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        <FadeIn className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="panIndia">VASTUU Trust & Safety</Badge>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Privacy-First Verification & Safe Recovery
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Security and privacy are foundational architectural rules in VASTUU—never optional add-ons.
          </p>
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
              title: "Double-Blind Verification",
              desc: "Claimants submit private identifying clues or serial numbers. One claimant's answers are never exposed to another.",
            },
            {
              Icon: FileCheck,
              title: "Private Evidence Vault",
              desc: "Purchase invoices and proof documents reside in private object storage using short-lived signed expiring URLs.",
            },
            {
              Icon: ShieldCheck,
              title: "Human Handover Authority",
              desc: "AI ranks candidate similarity, but human custodians or authorized FINDNET staff always make the final ownership decision.",
            },
          ].map((pillar) => (
            <StaggerItem key={pillar.title}>
              <Card className="card-shimmer h-full border-slate-200">
                <CardHeader>
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                    <pillar.Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base">{pillar.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed pt-1">
                    {pillar.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <FadeIn>
          <div id="handover" className="rounded-3xl border border-slate-200 bg-slate-50/80 p-8 sm:p-12 space-y-6 scroll-mt-24">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-bold text-slate-950">Safe Handover Guidelines</h2>
              <p className="text-sm text-slate-600 mt-1">
                Standard safety protocols when returning recovered belongings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700 leading-relaxed">
              <div className="space-y-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-indigo-600" />
                  <span>Preferred: FINDNET Institutional Desks</span>
                </h4>
                <p>
                  Where items are found at transit hubs or campuses, exchanges should take place at official airport lost-property desks, railway station master rooms, or university security offices.
                </p>
              </div>

              <div className="space-y-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Users className="h-4 w-4 text-indigo-600" />
                  <span>In-Person Exchange Safety Rules</span>
                </h4>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>Meet only in well-lit public places with CCTV coverage.</li>
                  <li>Keep all communication inside VASTUU protected messaging.</li>
                  <li>Never share private home addresses or financial OTPs.</li>
                </ul>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl border border-amber-200 bg-amber-50/70 gap-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0" />
              <div className="text-xs">
                <h4 className="font-bold text-amber-950 text-sm">Report Suspicious Activity or Abuse</h4>
                <p className="text-amber-800 mt-0.5">
                  Moderation escalation handles fraudulent claims, ransom extortion, or suspicious accounts.
                </p>
              </div>
            </div>
            <Link href="/contact">
              <Button
                size="sm"
                variant="outline"
                className="border-amber-300 text-amber-900 hover:bg-amber-100 rounded-xl shrink-0"
              >
                Contact Moderation Team
              </Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
