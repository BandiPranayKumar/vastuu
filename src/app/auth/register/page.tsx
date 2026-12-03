"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/common/logo";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  ArrowRight,
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Building2,
  HandHeart,
  Eye,
  EyeOff,
} from "lucide-react";
import { INDIAN_STATES } from "@/lib/constants";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState<"USER" | "FINDER" | "FINDNET_STAFF">("USER");
  const [agreeZeroPii, setAgreeZeroPii] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!agreeZeroPii) {
      setError("Please agree to the Zero-PII Public Privacy Policy to proceed.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          phone,
          state,
          city,
          role,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to register. Please check your inputs.");
        setLoading(false);
      } else {
        setSuccess(true);
        setTimeout(() => {
          router.push(`/auth/login?registered=true&email=${encodeURIComponent(email.trim())}`);
        }, 1800);
      }
    } catch {
      setError("An unexpected network error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8 hero-surface ambient-glow overflow-hidden">
      {/* Ambient background lighting */}
      <div className="pointer-events-none absolute -top-28 left-1/3 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-1/3 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 7 Cols: Registration Card */}
          <FadeIn className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-xl p-7 sm:p-10 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.07)] space-y-6">
              <div className="space-y-3">
                <Logo variant="horizontal" size="md" />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-slate-950">
                    Create your VASTUU account
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Join India&apos;s unified discovery and recovery network across 28 states &amp; 8 UTs.
                  </p>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50/90 p-4 flex items-start gap-3 text-xs text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                  <span className="leading-relaxed">{error}</span>
                </div>
              )}

              {success ? (
                <div className="py-10 text-center space-y-3">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm border border-emerald-100">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">
                    Account Created Successfully!
                  </h3>
                  <p className="text-xs text-slate-500">
                    Redirecting you to the sign-in page...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Account Type Selector */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700 block">
                      I am joining primarily as:
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {[
                        { id: "USER", label: "Citizen", icon: User },
                        { id: "FINDER", label: "Finder", icon: HandHeart },
                        { id: "FINDNET_STAFF", label: "Transit Desk", icon: Building2 },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setRole(item.id as "USER" | "FINDER" | "FINDNET_STAFF")}
                          className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                            role === item.id
                              ? "border-indigo-600 bg-indigo-50/80 text-indigo-700 font-bold shadow-2xs"
                              : "border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100/80"
                          }`}
                        >
                          <item.icon className="h-4 w-4 mb-1" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-name" className="text-xs font-semibold text-slate-700 block">
                        Full Name
                      </label>
                      <div className="relative flex items-center">
                        <User className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          id="reg-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Aarav Sharma"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="reg-email" className="text-xs font-semibold text-slate-700 block">
                        Email Address
                      </label>
                      <div className="relative flex items-center">
                        <Mail className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          id="reg-email"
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
                  </div>

                  {/* Password & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-password" className="text-xs font-semibold text-slate-700 block">
                        Password
                      </label>
                      <div className="relative flex items-center">
                        <Lock className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          id="reg-password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 6 characters"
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

                    <div className="space-y-1.5">
                      <label htmlFor="reg-phone" className="text-xs font-semibold text-slate-700 block">
                        Phone Number (Masked)
                      </label>
                      <div className="relative flex items-center">
                        <Phone className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          id="reg-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* State & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-state" className="text-xs font-semibold text-slate-700 block">
                        Home State / UT
                      </label>
                      <select
                        id="reg-state"
                        name="state"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
                      >
                        <option value="">Select State</option>
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="reg-city" className="text-xs font-semibold text-slate-700 block">
                        City / District
                      </label>
                      <div className="relative flex items-center">
                        <MapPin className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          id="reg-city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Hyderabad"
                          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Zero-PII Consent Checkbox */}
                  <div className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4 space-y-2">
                    <label htmlFor="reg-zeropii" className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        id="reg-zeropii"
                        name="agreeZeroPii"
                        type="checkbox"
                        checked={agreeZeroPii}
                        onChange={(e) => setAgreeZeroPii(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                      />
                      <span className="text-xs text-slate-700 leading-relaxed font-medium">
                        I agree to VASTUU&apos;s <strong>Zero-PII Public Privacy Policy</strong>. My phone number and exact address will remain private and never be displayed publicly.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 rounded-full bg-slate-950 hover:bg-black text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-slate-950/15 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-50"
                  >
                    <span>{loading ? "Creating Account..." : "Create Account"}</span>
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              )}

              <p className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </FadeIn>

          {/* Right 5 Cols: Role Capability Preview & Trust Assurance */}
          <FadeIn delay={0.08} className="lg:col-span-5 flex flex-col justify-between">
            <div className="h-full rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 p-7 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Selected Workspace Preview
                </span>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-3 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      {role === "USER" && <User className="h-5 w-5" />}
                      {role === "FINDER" && <HandHeart className="h-5 w-5" />}
                      {role === "FINDNET_STAFF" && <Building2 className="h-5 w-5" />}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                        Active Account Role
                      </span>
                      <h3 className="text-base font-bold text-slate-950">
                        {role === "USER"
                          ? "Citizen Owner"
                          : role === "FINDER"
                          ? "Community Finder"
                          : "FINDNET Transit Desk"}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {role === "USER"
                      ? "File encrypted lost-property alerts across 28 states & 8 UTs, trace LOSTPATH corridors, and answer secret ownership challenges."
                      : role === "FINDER"
                      ? "Register found belongings with SHA-256 secret questions so true owners prove ownership without exposing personal phone numbers."
                      : "Operate verified airport, railway, and campus custody vaults with digital intake ledgers and OTP-backed handovers."}
                  </p>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 pt-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Zero-PII shielding hides phone &amp; email on every public listing.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Instant AI text + vision scan against live FINDNET custody inventories.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Tamper-evident claim trail backed by PostgreSQL persistence.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-mono font-semibold text-slate-700">28 STATES · 8 UTS</span>
                <span>Zero-PII Architecture v2.4</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
