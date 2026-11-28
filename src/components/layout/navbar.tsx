"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  Compass, 
  Building2,
  HelpCircle,
  PhoneCall,
  PlusCircle,
  FileText,
  UserCheck
} from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/explore", label: "Search Items", icon: Search },
    { href: "/how-it-works", label: "How It Works", icon: Compass },
    { href: "/about", label: "About & FINDNET", icon: Building2 },
    { href: "/safety", label: "Safety & Trust", icon: ShieldCheck },
    { href: "/contact", label: "Contact", icon: PhoneCall },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo with Modular Slot */}
        <Logo size="md" />

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 transition-colors py-1 ${
                  isActive
                    ? "text-indigo-600 font-semibold"
                    : "hover:text-indigo-600 text-slate-600"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Pan-India Scope Indicator & Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Badge variant="panIndia" className="gap-1 py-1 px-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>28 States & 8 UTs</span>
          </Badge>

          <Link href="/explore">
            <Button variant="outline" size="sm" className="font-medium gap-1.5 border-slate-200 text-slate-700 hover:bg-slate-50">
              <Search className="h-3.5 w-3.5 text-slate-500" />
              <span>Explore</span>
            </Button>
          </Link>

          <Link href="/reports/lost">
            <Button size="sm" className="bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs">
              Report Lost
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <Badge variant="panIndia" className="gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>All-India Coverage Active</span>
            </Badge>
          </div>
          <div className="flex flex-col space-y-2.5 text-sm font-medium text-slate-700">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 py-2 px-2.5 rounded-lg transition-colors ${
                    isActive ? "bg-indigo-50 text-indigo-700 font-semibold" : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Icon className="h-4 w-4 text-indigo-600" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <Link href="/reports/lost" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-slate-900 text-white font-medium">
                I Lost Something
              </Button>
            </Link>
            <Link href="/reports/found" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full font-medium">
                I Found Something
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
