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
  ArrowRight,
  Plus,
} from "lucide-react";

const navLinks = [
  { href: "/explore", label: "Explore", icon: Search },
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
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(15,23,42,0.06)] border-b border-slate-200/80"
            : "bg-white/80 backdrop-blur-md border-b border-slate-100"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[68px] items-center justify-between gap-4">
            {/* Official Logo */}
            <Logo size="md" variant="horizontal" />

            {/* Desktop Nav */}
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

            {/* Right Tactile Actions - Clay Agency Capsule Style */}
            <div className="hidden md:flex items-center gap-2.5">
              <Link href="/reports/found">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Found Item</span>
                </button>
              </Link>

              <Link href="/reports/lost">
                <button
                  type="button"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2 text-xs font-semibold tracking-wide text-white shadow-md shadow-slate-950/10 transition-all duration-150 hover:bg-black hover:scale-[1.03] active:scale-95"
                >
                  <span>Report Lost</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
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
                <Button variant="outline" className="w-full text-xs">
                  I Found Something
                </Button>
              </Link>
              <Link href="/reports/lost">
                <Button variant="obsidian" className="w-full text-xs">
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
