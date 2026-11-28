"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Calendar, 
  Tag, 
  ShieldCheck, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  Lock,
  Share2
} from "lucide-react";

export default function ReportDetailPage() {
  const params = useParams();
  const id = params?.id || "rep-001";

  return (
    <div className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <Link href="/explore" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Reports</span>
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="destructive">LOST REPORT</Badge>
                <span className="text-xs font-mono text-slate-400">ID: {id}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-2">
                Black Lenovo ThinkPad Laptop Bag
              </h1>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="gap-1 text-xs">
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </Button>
              <Link href="/auth/login">
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs">
                  This Is My Item (Claim)
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Item Description
                </h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Water-resistant dark backpack designed for 15.6 inch business laptops. Contains standard power adapter and a grey ruled notebook. Personal identifiers have been placed into confidential double-blind verification fields.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                  <span className="text-slate-400 font-medium">Category</span>
                  <p className="font-semibold text-slate-900">Electronics & Gadgets</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                  <span className="text-slate-400 font-medium">Brand</span>
                  <p className="font-semibold text-slate-900">Lenovo ThinkPad</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                  <span className="text-slate-400 font-medium">Color</span>
                  <p className="font-semibold text-slate-900">Black / Charcoal</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                  <span className="text-slate-400 font-medium">Event Date</span>
                  <p className="font-semibold text-slate-900">November 25, 2026</p>
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-indigo-950">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>VASTUU Trust Ownership Verification</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  To protect against false claims, claimants must answer double-blind verification questions (e.g. key fob attachment or notebook title) when submitting a claim in Phase 8.
                </p>
              </div>
            </div>

            {/* Approximate Public Location */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900">Reported Vicinity</h4>
                <div className="flex items-start gap-2 text-slate-700">
                  <MapPin className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold">Rajiv Gandhi International Airport (Terminal 1)</p>
                    <p className="text-slate-500">Hyderabad, Telangana</p>
                  </div>
                </div>
                <div className="rounded-lg bg-white p-2.5 text-[11px] text-slate-500 border border-slate-200">
                  Exact location details are masked to safeguard privacy.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
