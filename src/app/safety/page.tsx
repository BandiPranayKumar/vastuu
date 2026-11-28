"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  FileCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Users,
  Building2,
  HelpCircle
} from "lucide-react";

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="panIndia">VASTUU Trust & Safety</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Privacy-First Verification & Safe Recovery
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Security and privacy are not cosmetic afterthoughts—they are the core architectural foundations of VASTUU. Learn how we safeguard your personal data while enabling reliable item discovery.
          </p>
        </div>

        {/* 4 Pillars of VASTUU Trust */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-slate-200">
            <CardHeader>
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                <EyeOff className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">Zero-PII Public Policy</CardTitle>
              <CardDescription className="text-xs">
                Phone numbers, home addresses, government identification numbers, and exact sensitive coordinates are never exposed in public search results.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                <Lock className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">Double-Blind Verification</CardTitle>
              <CardDescription className="text-xs">
                Claimants provide secret identifying marks, engraved initials, or serial numbers. Neither party can view the other&apos;s raw private evidence without authorization.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                <FileCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">Encrypted Evidence Storage</CardTitle>
              <CardDescription className="text-xs">
                Purchase invoices, warranties, and proof of ownership are stored in private S3 buckets, accessed only via short-lived signed URLs.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">Human Handover Authority</CardTitle>
              <CardDescription className="text-xs">
                AI algorithms rank candidates and calculate match signals—but AI never authorizes ownership. Human custodians approve handovers.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Guidelines for Safe In-Person & Institutional Handovers */}
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-12 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Safe Handover Protocol
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Recommended standards for returning recovered belongings safely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700 leading-relaxed">
            <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Building2 className="h-4 w-4 text-indigo-600" />
                <span>Preferred: FINDNET Institutional Desks</span>
              </h4>
              <p>
                Whenever possible, exchange items at a verified institution desk—such as airport lost-property offices, railway station superintendent rooms, university security posts, or shopping mall customer care kiosks.
              </p>
            </div>

            <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-indigo-600" />
                <span>In-Person Exchange Safety Rules</span>
              </h4>
              <ul className="space-y-1.5 list-disc list-inside">
                <li>Meet in public, well-lit areas with active CCTV coverage (e.g. metro stations or police helpdesks).</li>
                <li>Never share private residential addresses or OTPs.</li>
                <li>Verify item condition and mark the recovery confirmed inside the VASTUU portal.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Abuse Reporting */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl border border-amber-200 bg-amber-50/60 gap-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0" />
            <div className="text-xs">
              <h4 className="font-bold text-amber-950 text-sm">Suspicious Activity or False Claims?</h4>
              <p className="text-amber-800 mt-0.5">
                Our moderation team promptly investigates suspicious claims, fraudulent serial numbers, and platform abuse.
              </p>
            </div>
          </div>
          <Link href="/contact">
            <Button size="sm" variant="outline" className="border-amber-300 text-amber-900 hover:bg-amber-100 shrink-0">
              Contact Moderation Team
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
