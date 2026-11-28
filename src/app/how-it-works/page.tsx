"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  Building2, 
  Search, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  Train,
  Plane,
  Bus,
  FileCheck,
  Lock,
  Layers
} from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="panIndia">Complete Architecture Guide</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            How VASTUU Operates
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            A transparent breakdown of our nationwide discovery engine, multimodal AI matching, LOSTPATH travel corridor tracking, and double-blind ownership verification.
          </p>
        </div>

        {/* 1. Nationwide Discovery Loop */}
        <div className="space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-bold text-slate-900">1. Pan-India Discovery Principle</h2>
            <p className="text-sm text-slate-600 mt-1">
              Why VASTUU covers all 28 states and 8 union territories without municipal borders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <Card className="border-slate-200">
              <CardHeader>
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-2">
                  01
                </div>
                <CardTitle className="text-base">All-India Scope by Default</CardTitle>
                <CardDescription className="text-xs">
                  We never force users to pick a local city. People travel between states with laptops, phones, IDs, and bags every day.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-2">
                  02
                </div>
                <CardTitle className="text-base">Distance Influences, Never Eliminates</CardTitle>
                <CardDescription className="text-xs">
                  Geographic distance serves as a scoring signal in the candidate reranker, not a hard filter that discards valid cross-city matches.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-2">
                  03
                </div>
                <CardTitle className="text-base">Approximate Public Locations</CardTitle>
                <CardDescription className="text-xs">
                  Public listings display approximate areas (e.g. &quot;Terminal 2, Mumbai Airport&quot;). Precise sensitive locations are safeguarded.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* 2. AI Multimodal Matching Engine */}
        <div className="space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h2 className="text-2xl font-bold text-slate-900">2. Multimodal AI Matching Architecture</h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Semantic embeddings + visual computer vision + explainable weighted ranking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                When a lost or found report is submitted, a background job dispatches the data to our dedicated AI service.
              </p>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong>Multilingual Embeddings (BGE-M3):</strong> Analyzes Hindi, Telugu, Tamil, and English descriptions semantically.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong>Visual Vectors (OpenCLIP):</strong> Encodes uploaded item photographs to find visual feature matches independent of wording.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong>Composite Reranker:</strong> Evaluates text similarity, visual similarity, category compatibility, brand, color, date, and transit geography.</span>
                </li>
              </ul>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
                <strong>Important Principle:</strong> An AI score is a ranking and candidate indicator—NOT proof of ownership. Final claim verification requires human custodian approval.
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-6 space-y-4 font-mono text-xs shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-400">
                <span>AI_CANDIDATE_SCORING_WEIGHTS</span>
                <span>v1.0</span>
              </div>
              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between">
                  <span>Text Semantic Similarity (BGE-M3):</span>
                  <span className="text-indigo-400">30%</span>
                </div>
                <div className="flex justify-between">
                  <span>Visual Feature Similarity (OpenCLIP):</span>
                  <span className="text-indigo-400">25%</span>
                </div>
                <div className="flex justify-between">
                  <span>Category & Brand Compatibility:</span>
                  <span className="text-indigo-400">20%</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Timeline Compatibility:</span>
                  <span className="text-indigo-400">15%</span>
                </div>
                <div className="flex justify-between">
                  <span>Geographic & Transit Compatibility:</span>
                  <span className="text-indigo-400">10%</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                Missing signals trigger automatic weight renormalization without penalizing the report.
              </p>
            </div>
          </div>
        </div>

        {/* 3. LOSTPATH Transit Corridors */}
        <div className="space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-indigo-600" />
              <h2 className="text-2xl font-bold text-slate-900">3. LOSTPATH Journey & Corridor Discovery</h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Search along flight corridors, railway routes, national highways, and intercity buses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <Plane className="h-5 w-5 text-indigo-600" />
              <h4 className="font-bold text-slate-900">Flight Routes</h4>
              <p className="text-slate-600">Origin, transit, and destination terminal matching for checked and carry-on luggage.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <Train className="h-5 w-5 text-indigo-600" />
              <h4 className="font-bold text-slate-900">Railway Journeys</h4>
              <p className="text-slate-600">Tracks train corridors and intermediate junctions across all Indian Railways zones.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <Bus className="h-5 w-5 text-indigo-600" />
              <h4 className="font-bold text-slate-900">Intercity Bus</h4>
              <p className="text-slate-600">State transport and private carrier travel route corridors between district hubs.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <MapPin className="h-5 w-5 text-indigo-600" />
              <h4 className="font-bold text-slate-900">National Highways</h4>
              <p className="text-slate-600">Road trip journey buffers along primary national expressway corridors.</p>
            </div>
          </div>
        </div>

        {/* 4. VASTUU Trust & Verification */}
        <div className="space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <h2 className="text-2xl font-bold text-slate-900">4. VASTUU Trust & Handover Verification</h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              How genuine owners prove ownership safely without leaking sensitive personal identifiers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-base">Double-Blind Questions</CardTitle>
                <CardDescription className="text-xs">
                  The finder or custodian asks specific private questions (e.g. &quot;What engraving is on the back?&quot; or &quot;What wallpaper is set?&quot;). Answers are private.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-base">Encrypted Private Evidence</CardTitle>
                <CardDescription className="text-xs">
                  Purchase invoices, warranty cards, or IMEI numbers are uploaded to private S3 storage with temporary signed expiring URLs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-base">Documented Safe Recovery</CardTitle>
                <CardDescription className="text-xs">
                  Handover records are logged with immutable audit trails. The report is marked RECOVERED once confirmed by both parties.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-slate-200 space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">Begin Exploring VASTUU Today</h3>
          <div className="flex justify-center gap-4">
            <Link href="/explore">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
                Search Items
              </Button>
            </Link>
            <Link href="/safety">
              <Button size="lg" variant="outline">
                Review Safety Policies
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
