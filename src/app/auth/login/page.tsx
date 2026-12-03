"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Logo } from "@/components/common/logo";
import { FadeIn, EASE_PREMIUM } from "@/components/common/motion-primitives";
import {
  ArrowRight,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/profile";
  const justRegistered = searchParams.get("registered") === "true";
  const initialEmail = searchParams.get("email") || "";

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
        callbackUrl,
      });

      if (res?.error) {
        setError(res.error);
        setLoading(false);
      } else {
        let targetUrl = callbackUrl;
        if (!searchParams.get("callbackUrl")) {
          try {
            const sessRes = await fetch("/api/auth/session");
            const sessData = await sessRes.json();
            const role = sessData?.user?.role;
            if (role === "PLATFORM_ADMIN") targetUrl = "/admin";
            else if (role === "FINDNET_STAFF" || role === "FINDNET_ADMIN") targetUrl = "/findnet/desk";
          } catch {
            // Keep default /profile
          }
        }
        router.push(targetUrl);
        router.refresh();
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[88vh] flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8 hero-surface ambient-glow overflow-hidden">
      {/* Decorative ambient blurred orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 7 Cols: Clean Sign-In Card */}
          <FadeIn className="lg:col-span-7 flex flex-col justify-center">
            <div className="rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-xl p-7 sm:p-10 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.07)] space-y-6">
              <div className="space-y-3">
                <Logo variant="horizontal" size="md" />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-slate-950">
                    Sign in to VASTUU
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Access your Pan-India reports, ownership claims, and AI match alerts.
                  </p>
                </div>
              </div>

              {justRegistered && !error && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 flex items-start gap-3 text-xs text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                  <span className="leading-relaxed">
                    Account created successfully! Please sign in with your email and password.
                  </span>
                </div>
              )}

              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50/90 p-4 flex items-start gap-3 text-xs text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                  <span className="leading-relaxed">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="login-email" className="text-xs font-semibold text-slate-700 block">
                    Email Address
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@vastuu.in"
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="login-password" className="text-xs font-semibold text-slate-700 block">
                      Password
                    </label>
                    <Link
                      href="/auth/forgot-password"
                      className="text-[11px] font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-full bg-slate-950 hover:bg-black text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-slate-950/15 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-50"
                >
                  <span>{loading ? "Signing in..." : "Sign In"}</span>
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-2 text-[11px]">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Credentials encrypted with bcrypt &amp; JWT</span>
                </div>
                <p>
                  New here?{" "}
                  <Link
                    href="/auth/register"
                    className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    Create an account
                  </Link>
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right 5 Cols: Trust Panel & 1-Click Role Switcher */}
          <FadeIn delay={0.08} className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="h-full rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 p-7 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                  Zero-PII National Identity
                </span>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-950">
                  One verified session across citizens, finders &amp; transit vaults.
                </h2>
                <div className="space-y-2.5 text-xs text-slate-600 pt-1">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Phone numbers &amp; home addresses are never exposed publicly.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Real-time claim tracking with double-blind secret verification.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Role-scoped access for Railways, Airports &amp; Metro FINDNET desks.</span>
                  </div>
                </div>
              </div>

              {/* Quick Demo Role Switcher */}
              <div className="pt-4 border-t border-slate-200/70 space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold uppercase tracking-wider text-slate-500">
                    Quick Test Accounts (1-Click Fill)
                  </span>
                  <span className="text-indigo-600 font-semibold">Instant Fill</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-[11px]">
                  {[
                    { label: "Citizen User", desc: "Submit reports & track claims", email: "user@vastuu.in", pass: "User@2026" },
                    { label: "Community Finder", desc: "Log found items & review claims", email: "finder@vastuu.in", pass: "Finder@2026" },
                    { label: "FINDNET Desk Staff", desc: "Manage station/airport custody vaults", email: "staff@findnet.in", pass: "Staff@2026" },
                    { label: "Platform Admin", desc: "National telemetry & moderation", email: "superadmin@vastuu.in", pass: "Super@2026" },
                  ].map((demo) => (
                    <button
                      key={demo.email}
                      type="button"
                      onClick={() => {
                        setEmail(demo.email);
                        setPassword(demo.pass);
                        setError(null);
                      }}
                      className="rounded-xl border border-slate-200/90 bg-white/90 hover:bg-indigo-50/70 hover:border-indigo-300 px-3.5 py-2.5 text-left transition-all flex items-center justify-between gap-2 group"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 block group-hover:text-indigo-700 transition-colors">
                          {demo.label}
                        </span>
                        <span className="text-[10px] text-slate-500 truncate block">
                          {demo.email} · {demo.desc}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-indigo-600 shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75vh] flex items-center justify-center text-sm text-slate-500">
          Loading sign in...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
