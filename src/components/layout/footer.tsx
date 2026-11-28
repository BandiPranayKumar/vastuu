import React from "react";
import Link from "next/link";
import { Logo } from "@/components/common/logo";
import { ShieldCheck, MapPin, Globe, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-white">
              <Logo showTagline={false} />
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              VASTUU is a Pan-India AI-powered lost and found discovery and recovery network.
              Connecting belongings lost across 28 states and 8 Union Territories with verified finders.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Private Evidence Protection & Zero-PII Public Policy</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/explore" className="hover:text-white transition-colors">
                  All-India Search
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  AI Discovery Engine
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  LOSTPATH Corridors
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  FINDNET Organizations
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Trust & Safety
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Verification Process
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Safe Handover Guidelines
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Regional Reach */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Geographic Scope
            </h4>
            <p className="mt-4 text-xs text-slate-400 leading-relaxed">
              Serving airports, metro systems, railway transit, bus terminals, educational campuses,
              and public spaces across India.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
              <Globe className="h-3.5 w-3.5" />
              <span>All 28 States & 8 Union Territories</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} VASTUU Technologies. All rights reserved.</p>
          <p className="text-center md:text-right">
            Independent lost-and-found discovery network. No claim of government affiliation without verified partnership.
          </p>
        </div>
      </div>
    </footer>
  );
}
