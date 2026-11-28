"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Search,
  Menu,
  X,
  ShieldCheck,
  Compass,
  Building2,
  PhoneCall,
} from "lucide-react";

const navLinks = [
  { href: "/explore", label: "Search", icon: Search },
  { href: "/how-it-works", label: "How It Works", icon: Compass },
  { href: "/about", label: "FINDNET", icon: Building2 },
  { href: "/safety", label: "Safety", icon: ShieldCheck },
  { href: "/contact", label: "Contact", icon: PhoneCall },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(15,23,42,0.06)] border-b border-slate-200/70"
            : "bg-white/60 backdrop-blur-md border-b border-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[68px] items-center justify-between gap-4">
            {/* Official Transparent Brand Lockup */}
            <Logo size="md" variant="horizontal" />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3.5 py-2 text-sm font-medium rounded-xl transition-colors duration-150",
                      active
                        ? "text-indigo-700 font-semibold"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/70"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.div
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-xl bg-indigo-50/90 border border-indigo-200/60 -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-2.5">
              <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50/80 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                <span className="pulse-ring h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                <span>All India</span>
              </div>

              <Link href="/reports/found">
                <Button
                  variant="ghost"
                  size="sm"
                  className="font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-xl"
                >
                  I Found Item
                </Button>
              </Link>

              <Link href="/reports/lost">
                <Button
                  size="sm"
                  className="btn-glow bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm shadow-indigo-600/25 rounded-xl px-4"
                >
                  Report Lost
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[68px] inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl px-4 py-5 md:hidden"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Pan-India Network
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                28 States & 8 UTs
              </span>
            </div>

            <div className="space-y-1 mb-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                      active
                        ? "bg-indigo-50 text-indigo-700 font-semibold"
                        : "text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    <Icon className="h-4 w-4 text-indigo-600" />
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
              <Link href="/reports/found">
                <Button variant="outline" className="w-full text-xs font-semibold rounded-xl">
                  I Found Something
                </Button>
              </Link>
              <Link href="/reports/lost">
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl">
                  I Lost Something
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Header Spacer */}
      <div className="h-[68px]" />
    </>
  );
}
