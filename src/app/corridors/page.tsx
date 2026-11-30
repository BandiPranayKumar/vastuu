"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/common/motion-primitives";
import { LostpathCorridorExplorer } from "@/components/corridors/lostpath-corridor-explorer";
import {
  Compass,
  Train,
  Plane,
  ShieldCheck,
  MapPin,
  ArrowRight,
  PackageSearch,
  HandHeart,
  Navigation,
} from "lucide-react";

export default function CorridorsPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* ─── Ambient Light Hero (Matches Homepage Aesthetic) ────────────────── */}
      <section className="relative hero-surface ambient-glow pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
              <Compass className="h-3.5 w-3.5 text-indigo-600" />
              <span>LOSTPATH Geospatial Trajectory Matching Engine</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-tight">
              Pan-India Transit Corridors &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                Checkpoints
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Lost an item on a 16-hour train, an intercity flight, or highway commute? LOSTPATH scans all intermediate railway stations, airport terminals, and toll plazas within a configurable buffer.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/reports/lost">
                <Button className="rounded-full bg-slate-950 text-white hover:bg-black text-xs font-bold px-6 py-2.5 shadow-sm gap-2">
                  <PackageSearch className="h-3.5 w-3.5" />
                  <span>Report Lost on Route</span>
                </Button>
              </Link>
              <Link href="/reports/found">
                <Button variant="outline" className="rounded-full text-xs font-bold px-6 py-2.5 border-slate-200 hover:bg-slate-50 gap-2">
                  <HandHeart className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Register Found Item</span>
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── Main Interactive Explorer ───────────────────────────────────────── */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <LostpathCorridorExplorer />

        {/* Informative Guidance Section */}
        <section className="mt-16 pt-12 border-t border-slate-200 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-2">
            <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              1
            </div>
            <h3 className="text-base font-bold text-slate-950">Spherical Geometry (Haversine)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We calculate cross-track distance along your exact train route, flight path, or expressway to discover belongings handed over downstream.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-2">
            <div className="h-9 w-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              2
            </div>
            <h3 className="text-base font-bold text-slate-950">Synchronized Station Desks</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cleaners, RPF officers, and co-passengers who deposit items at intermediate stops log them instantly into the corridor registry.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-2">
            <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              3
            </div>
            <h3 className="text-base font-bold text-slate-950">Safe Verified Custody Handover</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Once verified with double-blind evidence, claim your item with a cryptographic OTP at the nearest station or request custodial parcel transfer.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
