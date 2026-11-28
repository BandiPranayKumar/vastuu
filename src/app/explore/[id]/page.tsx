"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  MapPin,
  ShieldCheck,
  ArrowLeft,
  Share2,
  Check,
  AlertCircle,
  Lock,
} from "lucide-react";
import { SAMPLE_REPORTS } from "@/lib/sample-reports";

export default function ReportDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const report = SAMPLE_REPORTS.find((r) => r.id === id);

  const [copied, setCopied] = useState(false);
  const [claimNotice, setClaimNotice] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!report) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <AlertCircle className="h-10 w-10 text-slate-400" />
        <h1 className="text-2xl font-bold text-slate-900">Report Not Found</h1>
        <p className="text-sm text-slate-500 max-w-md">
          The requested preview record ({id || "unknown"}) could not be located.
        </p>
        <Link href="/explore">
          <Button className="bg-indigo-600 text-white rounded-xl">Back to Explore</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Reports</span>
        </Link>

        <FadeIn>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-6 border-b border-slate-100 gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={report.type === "LOST" ? "destructive" : "success"}>
                    {report.type} REPORT
                  </Badge>
                  <span className="text-xs font-mono text-slate-400">ID: {report.id}</span>
                  <Badge variant="outline" className="text-[10px]">
                    Sample Preview
                  </Badge>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 pt-1">
                  {report.title}
                </h1>
              </div>

              <div className="flex gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleShare}
                  className="gap-1.5 text-xs rounded-xl"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Share</span>
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  onClick={() => setClaimNotice(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl"
                >
                  {report.type === "FOUND" ? "Claim Ownership" : "I Found This Item"}
                </Button>
              </div>
            </div>

            {claimNotice && (
              <Alert variant="info">
                <Lock className="h-4 w-4" />
                <AlertTitle>Interactive Claim Workflow Opens in Phase 8</AlertTitle>
                <AlertDescription className="text-xs mt-1">
                  Authenticated double-blind verification and protected messaging activate once Phase 3 (Auth) and Phase 8 (VASTUU Trust) are enabled. Verification criterion for this item: <strong>{report.verificationHint}</strong>.
                </AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Public Description
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {report.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-1">
                    <span className="text-slate-400 font-medium">Category</span>
                    <p className="font-semibold text-slate-900">{report.categoryLabel}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-1">
                    <span className="text-slate-400 font-medium">Brand</span>
                    <p className="font-semibold text-slate-900">{report.brand}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-1">
                    <span className="text-slate-400 font-medium">Color</span>
                    <p className="font-semibold text-slate-900">{report.color}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-1">
                    <span className="text-slate-400 font-medium">Reported Date</span>
                    <p className="font-semibold text-slate-900">{report.eventDate}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-950">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>VASTUU Trust Verification Standard</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Private identifying details and serial numbers are withheld publicly. Claimants
                    must pass double-blind review before any handover coordination is unlocked.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
                  <h4 className="font-bold text-slate-900">Approximate Vicinity</h4>
                  <div className="flex items-start gap-2 text-slate-700">
                    <MapPin className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold">{report.approxLocation}</p>
                      <p className="text-slate-500 mt-0.5">
                        {report.city}, {report.state}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 text-[11px] text-slate-500 border border-slate-200/80">
                    Exact sensitive coordinates and personal contact details are masked per Zero-PII policy.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
