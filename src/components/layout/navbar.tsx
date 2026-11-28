"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Menu, 
  X, 
  ShieldCheck, 
  Compass, 
  Building2,
  PlusCircle,
  HelpCircle
} from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Logo showTagline={false} />

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link
            href="/explore"
            className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
          >
            <Search className="h-4 w-4" />
            <span>Search Items</span>
          </Link>
          <Link
            href="/how-it-works"
            className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
          >
            <Compass className="h-4 w-4" />
            <span>LOSTPATH</span>
          </Link>
          <Link
            href="/about"
            className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
          >
            <Building2 className="h-4 w-4" />
            <span>FINDNET</span>
          </Link>
          <Link
            href="/safety"
            className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Safety & Trust</span>
          </Link>
        </nav>

        {/* Pan-India Scope Indicator & Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Badge variant="panIndia" className="gap-1 py-1 px-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>All-India Coverage</span>
          </Badge>

          <Link href="/explore">
            <Button variant="outline" size="sm" className="font-medium gap-1.5">
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
            </Button>
          </Link>

          <Link href="/auth/login">
            <Button variant="default" size="sm" className="bg-slate-900 hover:bg-slate-800 text-white font-medium">
              Sign In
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
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <Badge variant="panIndia" className="gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>28 States & 8 UTs Active</span>
            </Badge>
          </div>
          <div className="flex flex-col space-y-3 text-sm font-medium text-slate-700">
            <Link
              href="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 py-1.5 hover:text-indigo-600"
            >
              <Search className="h-4 w-4 text-indigo-600" />
              <span>Search All-India Items</span>
            </Link>
            <Link
              href="/how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 py-1.5 hover:text-indigo-600"
            >
              <Compass className="h-4 w-4 text-indigo-600" />
              <span>LOSTPATH Journey Search</span>
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 py-1.5 hover:text-indigo-600"
            >
              <Building2 className="h-4 w-4 text-indigo-600" />
              <span>FINDNET Organizations</span>
            </Link>
            <Link
              href="/safety"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 py-1.5 hover:text-indigo-600"
            >
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              <span>Safety, Claims & Trust</span>
            </Link>
          </div>
          <div className="pt-3 flex flex-col gap-2">
            <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-slate-900 text-white">Sign In</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
