"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  ArrowLeft,
  CheckCircle2,
  Building2,
  Clock,
} from "lucide-react";

export default function ReportFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>

        <FadeIn className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">Found Report</Badge>
            <Badge variant="outline">Coming in Phase 4</Badge>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Report a Found Belonging
          </h1>
          <p className="text-sm text-slate-600">
            Help reunite a found item with its rightful owner safely across India.
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Card className="border-slate-200 bg-white shadow-sm space-y-6 p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Finder & Institutional Intake Flow
              </span>
              <Badge variant="panIndia">All India Scope</Badge>
            </div>

            <Alert variant="info">
              <Clock className="h-4 w-4" />
              <AlertTitle>Interactive Form Activates in Phase 4</AlertTitle>
              <AlertDescription className="text-xs mt-1">
                Found-item reporting with private ownership questions and S3 photo upload activates in Phase 4 once Phase 3 authentication is approved.
              </AlertDescription>
            </Alert>

            <div className="space-y-3 text-xs">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 space-y-1.5">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Protect Ownership Verification</span>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Finders list general traits publicly while withholding one or two distinctive marks as private verification questions so only the true owner can claim the item.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-indigo-600" />
                  <span>FINDNET Custodians</span>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Verified airport, railway, university, and hotel staff manage lost-property queues directly through the FINDNET organization portal in Phase 10.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-100 gap-3">
              <Link href="/about">
                <Button variant="outline" className="text-xs rounded-xl">
                  Learn About FINDNET →
                </Button>
              </Link>
              <Link href="/explore">
                <Button className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs px-6 rounded-xl">
                  Browse Existing Reports
                </Button>
              </Link>
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
