"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  MapPin, 
  Camera, 
  ShieldCheck, 
  Lock, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  Clock
} from "lucide-react";
import { INDIAN_STATES, UNION_TERRITORIES, ITEM_CATEGORIES } from "@/lib/constants";

export default function ReportLostPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>

        {/* Heading */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="destructive">Lost Report</Badge>
            <Badge variant="outline">Multi-Step Form</Badge>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Report a Lost Belonging
          </h1>
          <p className="text-sm text-slate-600">
            Submit a lost item to VASTUU&apos;s nationwide discovery index covering all 28 states & 8 Union Territories.
          </p>
        </div>

        {/* Phase 4 Guided Form Preview */}
        <Card className="border-slate-200 bg-white shadow-sm space-y-6 p-6 sm:p-8">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
              Guided 5-Step Reporting Workflow
            </span>
            <Badge variant="panIndia">Phase 4 Backend Ready</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-xs">
            <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-2 font-semibold text-indigo-700">
              1. Event Type
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2 text-slate-600">
              2. Item Details
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2 text-slate-600">
              3. Location & Time
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2 text-slate-600">
              4. Photos & Proof
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2 text-slate-600">
              5. Review & Submit
            </div>
          </div>

          <div className="space-y-4 pt-2 text-xs">
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Zero-PII Privacy Protection</span>
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Your report will be indexed using an approximate public location. Sensitive identifiers (such as serial numbers, engraved notes, or wallet contents) remain strictly confidential in your private claim verification vault.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                <span>Automatic AI Matching Preview</span>
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Once submitted, VASTUU&apos;s multimodal engine will cross-check your report against found items registered across Indian airports, railway networks, metro systems, and public institutions.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-100 gap-3">
            <Link href="/explore">
              <Button variant="outline" className="text-xs">
                Search Existing Found Reports First →
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button className="bg-slate-900 text-white text-xs px-6">
                Proceed to Report
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
