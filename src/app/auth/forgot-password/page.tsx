"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/common/logo";
import { FadeIn } from "@/components/common/motion-primitives";
import { ArrowLeft, Mail, CheckCircle2, ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Logo variant="stacked" size="md" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950">
            Reset Password
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto">
            Enter your account email and we&apos;ll send you instructions to securely reset your credentials.
          </p>
        </div>

        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-lg shadow-slate-200/50 space-y-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Account Email
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@vastuu.in"
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-slate-950 hover:bg-black text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95"
                >
                  <span>Send Reset Link</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-slate-950">
                  Recovery Email Dispatched
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  If an account exists for <strong>{email}</strong>, you will receive password reset instructions shortly.
                </p>
              </div>
            )}

            <div className="pt-2 text-center">
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to sign in</span>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
