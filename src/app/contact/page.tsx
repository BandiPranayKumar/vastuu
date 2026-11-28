"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  Mail,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Send,
  MapPin,
  Clock,
  MessageSquare,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "support",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-16 sm:py-24">
      {/* Editorial Hero Header with Ambient Aura */}
      <section className="relative hero-surface ambient-glow pb-16 pt-8 border-b border-slate-200/80 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <Badge variant="panIndia" className="mx-auto">
            Helpdesk &amp; Institutional Onboarding
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.1]">
            Get in Touch with VASTUU
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Reach out for citizen support, FINDNET organization onboarding for airports, railways, and campuses, or Zero-PII safety escalations.
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-mono pt-2">
            <span>IST 09:00 – 18:00</span>
            <span>·</span>
            <span>Pan-India Coverage</span>
            <span>·</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Desks Active
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Official Channels */}
          <FadeIn className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-950">Official Channels</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Dedicated communication desks across India.
                </p>
              </div>

              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Citizen Support</p>
                    <p className="text-slate-500">support@vastuu.in</p>
                    <p className="text-slate-500">claims@vastuu.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="h-9 w-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">FINDNET Institutional Onboarding</p>
                    <p className="text-slate-500">partnerships@vastuu.in</p>
                    <p className="text-[11px] text-slate-400">Airports, Railways, Metros, Campuses &amp; Hotels</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Trust &amp; Safety Escalations</p>
                    <p className="text-slate-500">safety@vastuu.in</p>
                    <p className="text-[11px] text-slate-400">24/7 Zero-PII Escalation Handling</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span>National Headquarters: New Delhi, India</span>
                <span className="font-mono text-indigo-600">IST Zone</span>
              </div>
            </div>
          </FadeIn>

          {/* Right Column: Tactile Inquiry Form */}
          <FadeIn delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-950">Send an Inquiry</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Submit a message directly to our coordination team.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="text-base font-bold text-slate-950">
                    Inquiry Dispatched Successfully!
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Thank you, {formData.name}. Our Pan-India helpdesk has logged your inquiry and will respond to <strong>{formData.email}</strong> within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "support", message: "" });
                    }}
                    className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 shadow-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Aarav Sharma"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.in"
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
                    >
                      <option value="support">Citizen Support / Claim Assistance</option>
                      <option value="findnet">FINDNET Institutional Desk Onboarding</option>
                      <option value="safety">Zero-PII Privacy &amp; Trust Escalation</option>
                      <option value="media">Press &amp; General Partnership</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Message Details
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe how we can assist you..."
                      className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 rounded-full bg-slate-950 hover:bg-black text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-slate-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
