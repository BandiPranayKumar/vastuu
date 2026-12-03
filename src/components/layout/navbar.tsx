"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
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
  User,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";
import { Role, ROLES } from "@/lib/roles";
import { NotificationBell } from "@/components/common/notification-bell";
import { LanguageSwitcher } from "@/components/common/language-switcher";

const navLinks = [
  { href: "/explore", label: "Explore", icon: Search },
  { href: "/matches", label: "AI Matches", icon: Sparkles },
  { href: "/corridors", label: "Corridors", icon: Compass },
  { href: "/findnet", label: "FINDNET", icon: Building2 },
  { href: "/safety", label: "Safety", icon: ShieldCheck },
  { href: "/contact", label: "Contact", icon: PhoneCall },
];

export function Navbar() {
  const { data: session } = useSession();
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

  const userRole = (session?.user as unknown as { role?: Role })?.role || "USER";
  const roleLabel = ROLES[userRole]?.label || "Citizen";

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
            <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3 py-1.5 text-xs lg:text-[13px] font-semibold rounded-full whitespace-nowrap transition-colors duration-150",
                      active
                        ? "text-indigo-700"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/70"
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span>{link.label}</span>
                    </span>
                    {active && (
                      <motion.div
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-indigo-50/90 border border-indigo-200/60 -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </Link>
                );
              })}
              {userRole === "PLATFORM_ADMIN" && (
                <Link
                  href="/admin"
                  className={cn(
                    "relative px-3 py-1.5 text-xs lg:text-[13px] font-bold rounded-full whitespace-nowrap transition-colors duration-150",
                    pathname?.startsWith("/admin")
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200/60"
                      : "text-indigo-700 hover:bg-indigo-50/80"
                  )}
                >
                  Admin
                </Link>
              )}
              {(userRole === "FINDNET_STAFF" || userRole === "FINDNET_ADMIN") && (
                <Link
                  href="/findnet/desk"
                  className={cn(
                    "relative px-3 py-1.5 text-xs lg:text-[13px] font-bold rounded-full whitespace-nowrap transition-colors duration-150",
                    pathname?.startsWith("/findnet/desk")
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200/60"
                      : "text-indigo-700 hover:bg-indigo-50/80"
                  )}
                >
                  Desk
                </Link>
              )}
            </nav>

            {/* Desktop Mid Nav (Compact view for md/lg screens) */}
            <nav className="hidden md:flex xl:hidden items-center gap-0.5" aria-label="Compact navigation">
              {navLinks.slice(0, 4).map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-2.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-colors duration-150",
                      active
                        ? "text-indigo-700"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/70"
                    )}
                  >
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <span>{link.label}</span>
                    </span>
                    {active && (
                      <div className="absolute inset-0 rounded-full bg-indigo-50/90 border border-indigo-200/60 -z-10" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Tactile Actions - Sleek & Uncluttered */}
            <div className="hidden md:flex items-center gap-2">
              <Link href="/reports/found" className="whitespace-nowrap">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 active:scale-95 whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Found</span>
                </button>
              </Link>

              <Link href="/reports/lost" className="whitespace-nowrap">
                <button
                  type="button"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-sm transition-all duration-150 hover:bg-black hover:scale-[1.02] active:scale-95 whitespace-nowrap"
                >
                  <span>Report Lost</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </Link>

              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* Notification Bell */}
              <NotificationBell />

              {/* User Profile Avatar */}
              {session?.user ? (
                <Link href="/profile" title={`${session.user.name || "User"} (${roleLabel})`} className="ml-0.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-[11px] font-bold text-white ring-2 ring-slate-100 hover:ring-indigo-300 transition-all shadow-2xs">
                    {session.user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                </Link>
              ) : (
                <Link href="/auth/login" className="ml-0.5">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/70 hover:bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-all active:scale-95 whitespace-nowrap"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span>Sign In</span>
                  </button>
                </Link>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-1.5">
              <LanguageSwitcher />
              <NotificationBell />
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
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
            {session?.user && (
              <div className="mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-xs">
                    {session.user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{session.user.name}</div>
                    <div className="text-[11px] text-slate-400">{roleLabel}</div>
                  </div>
                </div>
                <Link href="/profile">
                  <span className="text-xs font-bold text-indigo-600">Dashboard →</span>
                </Link>
              </div>
            )}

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
                    <span className="flex items-center gap-1.5">
                      <span>{link.label}</span>
                    </span>
                  </Link>
                );
              })}
              <Link
                href="/findnet/org"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  pathname === "/findnet/org"
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <Building2 className="h-4 w-4 text-indigo-600" />
                <span>Partner Hub Portal</span>
              </Link>
              <Link
                href="/admin"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  pathname === "/admin"
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <ShieldCheck className="h-4 w-4 text-indigo-600" />
                <span>Command Centre</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
              <Link href="/reports/found">
                <Button variant="outline" className="w-full text-xs">
                  I Found Item
                </Button>
              </Link>
              <Link href="/reports/lost">
                <Button variant="obsidian" className="w-full text-xs">
                  Report Lost
                </Button>
              </Link>
            </div>

            {!session?.user && (
              <div className="pt-3">
                <Link href="/auth/login">
                  <Button variant="secondary" className="w-full text-xs">
                    Sign In to Account
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Header Spacer */}
      <div className="h-[68px]" />
    </>
  );
}
