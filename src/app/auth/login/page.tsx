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
    <div className="relative min-h-[90vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 hero-surface ambient-glow overflow-hidden">
      {/* Decorative ambient blurred orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md space-y-8">
        {/* Brand Lockup */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Logo variant="stacked" size="md" />
          </div>

          <div className="pt-2">
            <h1 className="text-3xl font-extrabold tracking-[-0.03em] text-slate-950">
              Sign in to VASTUU
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
              Access your Pan-India reports, ownership claims, and AI match alerts across 28 states &amp; 8 UTs.
            </p>
          </div>
        </div>

        {/* Clean Glassmorphic Login Card */}
        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-xl p-8 sm:p-10 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] space-y-6">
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
                <label className="text-xs font-semibold text-slate-700 block">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                  <input
                    type="email"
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
                  <label className="text-xs font-semibold text-slate-700 block">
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
                    type={showPassword ? "text" : "password"}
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
                className="w-full h-11 rounded-full bg-slate-950 hover:bg-black text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-slate-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-50"
              >
                <span>{loading ? "Signing in..." : "Sign In"}</span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            {/* Zero-PII Assurance Badge */}
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Zero-PII Protection: Credentials encrypted with bcrypt &amp; JWT.</span>
            </div>
          </div>
        </FadeIn>

        {/* Link to Register */}
        <p className="text-center text-xs text-slate-500">
          Don&apos;t have an account yet?{" "}
          <Link
            href="/auth/register"
            className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Create an account
          </Link>
        </p>

        {/* Quick Demo Role Reference */}
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-sm p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Quick Test Accounts (1-Click Fill)
            </span>
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {[
              { label: "Citizen User", email: "user@vastuu.in", pass: "User@2026" },
              { label: "Community Finder", email: "finder@vastuu.in", pass: "Finder@2026" },
              { label: "FINDNET Desk Staff", email: "staff@findnet.in", pass: "Staff@2026" },
              { label: "Platform Admin", email: "superadmin@vastuu.in", pass: "Super@2026" },
            ].map((demo) => (
              <button
                key={demo.email}
                type="button"
                onClick={() => {
                  setEmail(demo.email);
                  setPassword(demo.pass);
                  setError(null);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-indigo-50 hover:border-indigo-300 px-3 py-2 text-left transition-colors"
              >
                <span className="font-bold text-slate-900 block">{demo.label}</span>
                <span className="text-[10px] text-slate-500 truncate block">{demo.email}</span>
              </button>
            ))}
          </div>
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
