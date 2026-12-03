"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Train,
  Plane,
  Car,
  Compass,
  MapPin,
  CheckCircle2,
  Clock,
  Building2,
  ShieldCheck,
  Search,
  ArrowRight,
  Sparkles,
  Sliders,
  ChevronRight,
} from "lucide-react";
import { POPULAR_CORRIDORS } from "@/lib/geo-corridor";

interface Checkpoint {
  id: string;
  name: string;
  code: string;
  type: "STATION" | "AIRPORT" | "METRO" | "TOLL";
  kmFromOrigin: number;
  city: string;
  state: string;
  findnetDeskName: string;
  itemsInCustody: number;
  contactDesk: string;
  status: "ACTIVE_SCAN" | "CLEAR" | "PEAK_HOLD";
}

interface CorridorDetailed {
  id: string;
  name: string;
  mode: "RAIL" | "AIR" | "HIGHWAY" | "METRO";
  totalKm: number;
  avgTravelTime: string;
  checkpoints: Checkpoint[];
  description: string;
}

const CORRIDORS_DATA: CorridorDetailed[] = [
  {
    id: "corridor-del-bom",
    name: "Delhi — Mumbai Golden Trunk (Western Rail & Flight Route)",
    mode: "RAIL",
    totalKm: 1386,
    avgTravelTime: "15 hrs 40 mins (Rajdhani) / 2 hrs 10 mins (Flight)",
    description: "Connects the national capital to India's financial hub through Haryana, Rajasthan, Madhya Pradesh, Gujarat, and Maharashtra.",
    checkpoints: [
      {
        id: "cp-del",
        name: "New Delhi Railway Station / IGI T3",
        code: "NDLS / DEL-T3",
        type: "STATION",
        kmFromOrigin: 0,
        city: "New Delhi",
        state: "Delhi",
        findnetDeskName: "Northern Railway Master Lost Property Office",
        itemsInCustody: 24,
        contactDesk: "lpo.ndls@vastuu.in",
        status: "ACTIVE_SCAN",
      },
      {
        id: "cp-kota",
        name: "Kota Junction",
        code: "KOTA",
        type: "STATION",
        kmFromOrigin: 465,
        city: "Kota",
        state: "Rajasthan",
        findnetDeskName: "Kota Railway Division Custodial Cell",
        itemsInCustody: 6,
        contactDesk: "lpo.kota@vastuu.in",
        status: "CLEAR",
      },
      {
        id: "cp-ratlam",
        name: "Ratlam Junction",
        code: "RTM",
        type: "STATION",
        kmFromOrigin: 731,
        city: "Ratlam",
        state: "Madhya Pradesh",
        findnetDeskName: "Ratlam Division Security Custody",
        itemsInCustody: 4,
        contactDesk: "lpo.rtm@vastuu.in",
        status: "CLEAR",
      },
      {
        id: "cp-vadodara",
        name: "Vadodara Junction",
        code: "BRC",
        type: "STATION",
        kmFromOrigin: 992,
        city: "Vadodara",
        state: "Gujarat",
        findnetDeskName: "Vadodara Central Parcel & Custody Counter",
        itemsInCustody: 9,
        contactDesk: "lpo.brc@vastuu.in",
        status: "PEAK_HOLD",
      },
      {
        id: "cp-surat",
        name: "Surat Railway Station",
        code: "ST",
        type: "STATION",
        kmFromOrigin: 1121,
        city: "Surat",
        state: "Gujarat",
        findnetDeskName: "Surat Junction Passenger Assistance Desk",
        itemsInCustody: 11,
        contactDesk: "lpo.st@vastuu.in",
        status: "ACTIVE_SCAN",
      },
      {
        id: "cp-bom",
        name: "Chhatrapati Shivaji Maharaj Terminus / CSMIA T2",
        code: "CSMT / BOM-T2",
        type: "STATION",
        kmFromOrigin: 1386,
        city: "Mumbai",
        state: "Maharashtra",
        findnetDeskName: "Central Railway & CSMIA Integrated Vault",
        itemsInCustody: 38,
        contactDesk: "lpo.csmt@vastuu.in",
        status: "ACTIVE_SCAN",
      },
    ],
  },
  {
    id: "corridor-hyd-blr",
    name: "Hyderabad — Bengaluru Deccan Corridor (NH 44 & Rail)",
    mode: "HIGHWAY",
    totalKm: 569,
    avgTravelTime: "8 hrs 30 mins (Highway) / 1 hr 15 mins (Air)",
    description: "High-density tech corridor linking HITEC City to Electronic City via Kurnool, Anantapur, and Kempegowda Airport.",
    checkpoints: [
      {
        id: "cp-hyd",
        name: "Secunderabad Station & RGIA Shamshabad",
        code: "SC / HYD-RGIA",
        type: "AIRPORT",
        kmFromOrigin: 0,
        city: "Hyderabad",
        state: "Telangana",
        findnetDeskName: "RGIA Airport Custodial Kiosk & SCR Helpdesk",
        itemsInCustody: 19,
        contactDesk: "lpo.hyd@vastuu.in",
        status: "ACTIVE_SCAN",
      },
      {
        id: "cp-kurnool",
        name: "Kurnool City Toll & Station",
        code: "KRNT",
        type: "TOLL",
        kmFromOrigin: 212,
        city: "Kurnool",
        state: "Andhra Pradesh",
        findnetDeskName: "Rayalaseema Highway Patrol Custody Center",
        itemsInCustody: 3,
        contactDesk: "lpo.krnt@vastuu.in",
        status: "CLEAR",
      },
      {
        id: "cp-anantapur",
        name: "Anantapur NH 44 Junction",
        code: "ATP",
        type: "STATION",
        kmFromOrigin: 355,
        city: "Anantapur",
        state: "Andhra Pradesh",
        findnetDeskName: "Anantapur Transit Police Liaison",
        itemsInCustody: 5,
        contactDesk: "lpo.atp@vastuu.in",
        status: "CLEAR",
      },
      {
        id: "cp-blr",
        name: "Kempegowda International T2 & KSR Bengaluru",
        code: "BLR-KIA / SBC",
        type: "AIRPORT",
        kmFromOrigin: 569,
        city: "Bengaluru",
        state: "Karnataka",
        findnetDeskName: "Kempegowda T2 Lost Property Master Counter",
        itemsInCustody: 32,
        contactDesk: "lpo.blr@vastuu.in",
        status: "ACTIVE_SCAN",
      },
    ],
  },
  {
    id: "corridor-bom-pune",
    name: "Mumbai — Pune Expressway & Deccan Queen Corridor",
    mode: "HIGHWAY",
    totalKm: 148,
    avgTravelTime: "3 hrs 15 mins (Expressway) / 3 hrs 10 mins (Deccan Queen)",
    description: "Heavily travelled intercity link crossing the Western Ghats (Khandala/Lonavala).",
    checkpoints: [
      {
        id: "cp-mum",
        name: "CSMT / Dadar Central Terminus",
        code: "CSMT / DR",
        type: "STATION",
        kmFromOrigin: 0,
        city: "Mumbai",
        state: "Maharashtra",
        findnetDeskName: "Dadar Railway Lost Property Kiosk",
        itemsInCustody: 15,
        contactDesk: "lpo.dadar@vastuu.in",
        status: "ACTIVE_SCAN",
      },
      {
        id: "cp-lonavala",
        name: "Lonavala Ghat Transit Point",
        code: "LNL",
        type: "STATION",
        kmFromOrigin: 82,
        city: "Lonavala",
        state: "Maharashtra",
        findnetDeskName: "MSRDC Expressway Toll & Ghat Desk",
        itemsInCustody: 4,
        contactDesk: "lpo.lnl@vastuu.in",
        status: "CLEAR",
      },
      {
        id: "cp-pune",
        name: "Pune Junction & Lohegaon Airport",
        code: "PUNE-JN / PNQ",
        type: "STATION",
        kmFromOrigin: 148,
        city: "Pune",
        state: "Maharashtra",
        findnetDeskName: "Pune Central Railway Safe Custody Vault",
        itemsInCustody: 21,
        contactDesk: "lpo.pune@vastuu.in",
        status: "ACTIVE_SCAN",
      },
    ],
  },
];

export function LostpathCorridorExplorer() {
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>("corridor-del-bom");
  const [bufferKm, setBufferKm] = useState<number>(25);
  const [journeyScanning, setJourneyScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [selectedCheckpointId, setSelectedCheckpointId] = useState<string | null>(null);

  const activeCorridor =
    CORRIDORS_DATA.find((c) => c.id === selectedCorridorId) || CORRIDORS_DATA[0];

  const activeCheckpoint =
    activeCorridor.checkpoints.find((cp) => cp.id === selectedCheckpointId) || null;

  const totalVaultItems = activeCorridor.checkpoints.reduce(
    (acc, cp) => acc + cp.itemsInCustody,
    0
  );

  const handleSimulateScan = () => {
    setJourneyScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setJourneyScanning(false);
      setScanComplete(true);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* ── Corridors Switcher Bar ────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap gap-2">
          {CORRIDORS_DATA.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCorridorId(c.id);
                setSelectedCheckpointId(null);
                setScanComplete(false);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                selectedCorridorId === c.id
                  ? "bg-slate-950 text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              {c.mode === "RAIL" && <Train className="h-3.5 w-3.5 text-indigo-400" />}
              {c.mode === "HIGHWAY" && <Car className="h-3.5 w-3.5 text-emerald-400" />}
              {c.mode === "AIR" && <Plane className="h-3.5 w-3.5 text-purple-400" />}
              <span>{c.name.split("(")[0]}</span>
            </button>
          ))}
        </div>

        {/* Geofence Buffer Slider Control */}
        <div className="flex items-center gap-3 bg-white px-3.5 py-1.5 rounded-full border border-slate-200/90 shadow-2xs">
          <Sliders className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-xs font-semibold text-slate-600">Geo Buffer:</span>
          <div className="inline-flex gap-1 text-xs font-bold">
            {[10, 25, 50].map((km) => (
              <button
                key={km}
                type="button"
                onClick={() => setBufferKm(km)}
                className={`px-2 py-0.5 rounded-md transition-all ${
                  bufferKm === km
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                ±{km}km
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Corridor Header Card ───────────────────────────────────────────── */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="panIndia" className="text-xs">
                LOSTPATH Transit Trajectory
              </Badge>
              <span className="text-xs font-bold text-slate-400">
                {activeCorridor.totalKm} Total Kilometers
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950">
              {activeCorridor.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              {activeCorridor.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-2xl text-center min-w-[120px]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Active Desks</span>
              <span className="text-xl font-black text-slate-950 block">{activeCorridor.checkpoints.length}</span>
              <span className="text-[10px] text-emerald-600 font-semibold">{totalVaultItems} Items in Vaults</span>
            </div>

            <Button
              onClick={handleSimulateScan}
              disabled={journeyScanning}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-bold gap-2 px-5 py-2.5 h-auto shadow-sm"
            >
              {journeyScanning ? (
                <>
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  <span>Scanning Corridor...</span>
                </>
              ) : (
                <>
                  <Compass className="h-3.5 w-3.5" />
                  <span>Scan My Journey Path</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Scan Result Alert */}
        {scanComplete && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs text-emerald-950 flex items-start gap-3 animate-fadeIn">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold">LOSTPATH Trajectory Sweep Complete:</strong> Scanned all {activeCorridor.checkpoints.length} institutional lost-and-found desks within a ±{bufferKm}km buffer along your travel route. Found <span className="font-bold text-indigo-700">{totalVaultItems} registered belongings</span> currently secured in official station vaults.
            </div>
          </div>
        )}

        {/* ── Interactive Visual Corridor Trajectory SVG Map ─────────────────── */}
        <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50/90 via-white to-indigo-50/50 p-4 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
              <span className="font-bold text-slate-900">
                Interactive Geospatial Buffer Ribbon (±{bufferKm}km envelope)
              </span>
            </div>
            <span className="text-[11px] text-slate-500">
              Click any station node to inspect custody count · Avg travel:{" "}
              <strong className="text-slate-700">{activeCorridor.avgTravelTime}</strong>
            </span>
          </div>

          <div className="w-full overflow-x-auto pb-1">
            <svg
              viewBox="0 0 880 144"
              className="w-full min-w-[640px] h-auto select-none"
              role="img"
              aria-label={`Interactive route diagram for ${activeCorridor.name}`}
            >
              <defs>
                <linearGradient id="vastuu-corridor-line" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="50%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>

              {/* Soft Buffer Envelope Strip */}
              <rect
                x={46}
                y={72 - (bufferKm === 10 ? 12 : bufferKm === 25 ? 19 : 27)}
                width={788}
                height={bufferKm === 10 ? 24 : bufferKm === 25 ? 38 : 54}
                rx={bufferKm === 10 ? 12 : bufferKm === 25 ? 19 : 27}
                fill="#4f46e5"
                fillOpacity={0.07}
                stroke="#6366f1"
                strokeOpacity={0.2}
                strokeWidth={1}
                strokeDasharray="4 4"
              />

              {/* Subtle Baseline Track */}
              <line
                x1={64}
                y1={72}
                x2={816}
                y2={72}
                stroke="url(#vastuu-corridor-line)"
                strokeWidth={3.5}
                strokeLinecap="round"
              />

              {/* Station / Terminal Nodes */}
              {activeCorridor.checkpoints.map((cp, idx) => {
                const ratio =
                  activeCorridor.totalKm > 0 ? cp.kmFromOrigin / activeCorridor.totalKm : 0;
                const cx = 64 + ratio * 752;
                const isEndpoint = idx === 0 || idx === activeCorridor.checkpoints.length - 1;
                const isSelected = selectedCheckpointId === cp.id;
                const isActiveScan = cp.status === "ACTIVE_SCAN";
                const shortCode = cp.code.split("/")[0].trim();

                return (
                  <g
                    key={cp.id}
                    onClick={() =>
                      setSelectedCheckpointId(isSelected ? null : cp.id)
                    }
                    className="cursor-pointer group"
                  >
                    {/* Hover / Active Ring */}
                    {(isSelected || isActiveScan) && (
                      <circle
                        cx={cx}
                        cy={72}
                        r={isSelected ? 17 : 13}
                        fill={isSelected ? "#4f46e5" : "#10b981"}
                        fillOpacity={isSelected ? 0.18 : 0.12}
                      />
                    )}

                    {/* Node Marker */}
                    <circle
                      cx={cx}
                      cy={72}
                      r={isSelected ? 9 : isEndpoint ? 8 : 6.5}
                      fill={
                        isSelected
                          ? "#4f46e5"
                          : isEndpoint
                          ? "#0f172a"
                          : isActiveScan
                          ? "#059669"
                          : "#ffffff"
                      }
                      stroke={isSelected ? "#ffffff" : isEndpoint ? "#ffffff" : "#4f46e5"}
                      strokeWidth={2.5}
                    />

                    {/* Station Code Pill Above */}
                    <text
                      x={cx}
                      y={32}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fill={isSelected ? "#4338ca" : "#0f172a"}
                    >
                      {shortCode}
                    </text>

                    {/* City Label Below */}
                    <text
                      x={cx}
                      y={106}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isSelected || isEndpoint ? "700" : "600"}
                      fill={isSelected ? "#4338ca" : "#334155"}
                    >
                      {cp.city}
                    </text>

                    {/* Distance + Vault Count */}
                    <text
                      x={cx}
                      y={123}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fill="#64748b"
                    >
                      {cp.kmFromOrigin === 0 ? "Origin" : `+${cp.kmFromOrigin}km`} · {cp.itemsInCustody} items
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {activeCheckpoint && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200/80 bg-white px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  {activeCheckpoint.code}
                </span>
                <span className="font-semibold text-slate-900">{activeCheckpoint.name}</span>
                <span className="text-slate-500 hidden sm:inline">
                  — {activeCheckpoint.findnetDeskName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/explore?q=${encodeURIComponent(activeCheckpoint.city)}`}>
                  <span className="font-bold text-indigo-600 hover:text-indigo-800">
                    Search {activeCheckpoint.city} Feed →
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedCheckpointId(null)}
                  className="text-slate-400 hover:text-slate-700 font-semibold pl-2 border-l border-slate-200"
                >
                  Show All
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Checkpoints Stepper / Timeline ───────────────────────────────── */}
        <div className="pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Checkpoint Stations &amp; Verified Institutional Desks
            </h3>
            <span className="text-xs text-slate-500">
              Progress: <strong className="text-slate-800">Origin ➔ Destination</strong>
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-100 space-y-6">
            {activeCorridor.checkpoints.map((cp, idx) => (
              <div key={cp.id} className="relative group">
                {/* Stepper Dot */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 h-5 w-5 rounded-full border-4 border-white shadow-xs flex items-center justify-center transition-all ${
                    selectedCheckpointId === cp.id
                      ? "bg-indigo-600 scale-110"
                      : idx === 0 || idx === activeCorridor.checkpoints.length - 1
                      ? "bg-slate-950"
                      : "bg-indigo-600"
                  }`}
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                </div>

                <div
                  className={`rounded-2xl border p-4 sm:p-5 transition-all ${
                    selectedCheckpointId === cp.id
                      ? "border-indigo-400 bg-indigo-50/25 shadow-sm ring-2 ring-indigo-500/10"
                      : "border-slate-200/90 bg-white shadow-2xs hover:shadow-xs"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-950 text-sm sm:text-base">
                        {cp.name}
                      </span>
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {cp.code}
                      </span>
                      <span className="text-xs text-slate-400">
                        {cp.city}, {cp.state}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        {cp.kmFromOrigin === 0 ? "Origin Hub" : `+${cp.kmFromOrigin} km`}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          cp.status === "ACTIVE_SCAN"
                            ? "bg-emerald-100 text-emerald-800"
                            : cp.status === "PEAK_HOLD"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {cp.status.replace(/_/g, " ")}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-slate-800 font-semibold">
                        <Building2 className="h-3.5 w-3.5 text-indigo-600" />
                        <span>{cp.findnetDeskName}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Official contact desk: <strong className="text-slate-600">{cp.contactDesk}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="bg-indigo-50 border border-indigo-200/60 px-3 py-1 rounded-full text-indigo-700 font-bold text-xs">
                        {cp.itemsInCustody} items logged in vault
                      </span>
                      <Link href={`/explore?q=${encodeURIComponent(cp.city)}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs rounded-full h-8 px-3 gap-1"
                        >
                          <span>Explore Desk</span>
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
