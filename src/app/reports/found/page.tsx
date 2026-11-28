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
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  Building2
} from "lucide-react";

export default function ReportFoundPage() {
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
            <Badge variant="success">Found Report</Badge>
            <Badge variant="outline">Finder & Institutional Desk</Badge>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Report a Found Belonging
          </h1>
          <p className="text-sm text-slate-600">
            Help an item find its rightful owner. Report an item found anywhere in India or deposit it at a verified FINDNET desk.
          </p>
        </div>

        {/* Guided Form Card */}
        <Card className="border-slate-200 bg-white shadow-sm space-y-6 p-6 sm:p-8">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Finder Contribution Loop
            </span>
            <Badge variant="panIndia">Phase 4 Backend Ready</Badge>
          </div>

          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Thank You for Being a Good Samaritan</span>
              </h4>
              <p className="text-slate-600 leading-relaxed">
                By indexing a found item, you give someone their lost belonging back. You can keep the item in safe custody until a verified claim is authorized or turn it over to a partner FINDNET lost property desk.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Building2 className="h-4 w-4 text-indigo-600" />
                <span>Are You an Airport, Metro, Railway, or Campus Custodian?</span>
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Organizations can manage institutional batches, generate recovery tokens, and review claimant credentials directly via FINDNET.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-100 gap-3">
            <Link href="/about">
              <Button variant="outline" className="text-xs">
                Learn About FINDNET Organizations →
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs px-6">
                Proceed to Submit Found Item
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
