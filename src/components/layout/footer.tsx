import React from "react";
import Link from "next/link";
import { Logo } from "@/components/common/logo";
import { ShieldCheck, Mail, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-[#070B19] text-slate-400 border-t border-slate-800/80 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Lockup on Dark Background */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="md" variant="horizontal" darkBg showTagline />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed pt-1">
              One India. One Network. Every Lost Item Deserves a Way Back. Connecting belongings
              across all 28 states and 8 Union Territories.
            </p>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Zero-PII Public Policy · Human-Approved Recoveries</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Globe className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Pan-India Default Scope · Cross-City Discovery</span>
              </div>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/explore" className="hover:text-white transition-colors">
                  All-India Search
                </Link>
              </li>
              <li>
                <Link href="/matches" className="hover:text-white transition-colors">
                  AI Match Center
                </Link>
              </li>
              <li>
                <Link href="/findnet" className="hover:text-white transition-colors">
                  FINDNET Desks
                </Link>
              </li>
              <li>
                <Link href="/findnet/org" className="hover:text-white transition-colors">
                  Partner Hub Portal
                </Link>
              </li>
              <li>
                <Link href="/findnet/desk" className="hover:text-white transition-colors">
                  Staff Terminal
                </Link>
              </li>
              <li>
                <Link href="/corridors" className="hover:text-white transition-colors">
                  LOSTPATH Corridors
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-4">
              Trust & Safety
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Verification Process
                </Link>
              </li>
              <li>
                <Link href="/authority" className="hover:text-white transition-colors">
                  Authority Terminal
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Command Centre
                </Link>
              </li>
              <li>
                <Link href="/safety#handover" className="hover:text-white transition-colors">
                  Safe Handovers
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
              <li>
                <Link href="/status" className="hover:text-white transition-colors">
                  System Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Support Desk
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Partner with FINDNET
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@vastuu.in"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5 text-indigo-400" />
                  <span>support@vastuu.in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} VASTUU Technologies. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Independent lost-and-found platform. No unverified partnerships or recovery metrics claimed.
          </p>
        </div>
      </div>
    </footer>
  );
}
