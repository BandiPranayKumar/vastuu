"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  ShieldCheck,
  ArrowLeft,
  Sparkles,
  Clock,
} from "lucide-react";

export default function ReportLostPage() {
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
            <Badge variant="destructive">Lost Report</Badge>
            <Badge variant="outline">Coming in Phase 4</Badge>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Report a Lost Belonging
          </h1>
          <p className="text-sm text-slate-600">
            Register lost items across all 28 Indian States & 8 Union Territories with privacy protection.
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Card className="border-slate-200 bg-white shadow-sm space-y-6 p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                5-Step Guided Workflow Architecture
              </span>
              <Badge variant="panIndia">All India Scope</Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
              {[
                "1. Event Type",
                "2. Item Details",
                "3. Location & Date",
                "4. Photos",
                "5. Review",
              ].map((step, idx) => (
                <div
                  key={step}
                  className={
                    idx === 0
                      ? "rounded-xl bg-indigo-50 border border-indigo-200 p-2.5 font-semibold text-indigo-700"
                      : "rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-slate-600"
                  }
                >
                  {step}
                </div>
              ))}
            </div>

            <Alert variant="info">
              <Clock className="h-4 w-4" />
              <AlertTitle>Interactive Form Activates in Phase 4</AlertTitle>
              <AlertDescription className="text-xs mt-1">
                Per our phased engineering rollout, authenticated accounts launch in Phase 3 and the full database-backed 5-step Lost & Found reporting engine with S3 image uploads launches in Phase 4.
              </AlertDescription>
            </Alert>

            <div className="space-y-3 text-xs">
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-1.5">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Zero-PII Privacy Guarantee</span>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Public listings display approximate locations only. Serial numbers, phone contacts, and secret identifying clues stay confidential in your verification vault.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span>Automatic Cross-State AI Matching</span>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Every new report triggers background multimodal embedding comparison across Indian airports, railway stations, and public reports.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-100 gap-3">
              <Link href="/explore">
                <Button variant="outline" className="text-xs rounded-xl">
                  Search Existing Sample Reports →
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button className="bg-slate-950 hover:bg-slate-800 text-white text-xs px-6 rounded-xl">
                  See How Verification Works
                </Button>
              </Link>
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
