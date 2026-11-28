import React from "react";
import Link from "next/link";
import { Logo } from "@/components/common/logo";
import { ShieldCheck, Globe, Heart, PhoneCall } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-white">
              <Logo size="sm" />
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform & Discovery
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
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
                  LOSTPATH Transit Corridors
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Trust & Safety
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Verification Standards
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Safe Handover Guidelines
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy (Zero-PII)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Reach */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Connect
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <PhoneCall className="h-3 w-3 text-indigo-400" />
                  <span>Support & Partnerships</span>
                </Link>
              </li>
              <li className="text-slate-400 text-[11px] leading-relaxed pt-1">
                Serving all 28 Indian States & 8 Union Territories across airports, railways, and metro hubs.
              </li>
            </ul>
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
