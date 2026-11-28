"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FadeIn } from "@/components/common/motion-primitives";
import {
  Mail,
  Building2,
  CheckCircle2,
  ShieldCheck,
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
    <div className="min-h-screen bg-slate-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <FadeIn className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="panIndia">Helpdesk & Institutional Onboarding</Badge>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Get in Touch with VASTUU
          </h1>
          <p className="text-sm text-slate-600">
            Reach out for platform assistance, FINDNET organization onboarding, or safety escalations.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          <FadeIn className="lg:col-span-5 space-y-5">
            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <CardTitle className="text-base">Official Channels</CardTitle>
                <CardDescription className="text-xs">
                  Dedicated communication points across VASTUU.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Support & Partnerships</p>
                    <p className="text-slate-500">support@vastuu.in</p>
                    <p className="text-slate-500">partnerships@vastuu.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">FINDNET Institutional Desk</p>
                    <p className="text-slate-500">Airports, Railways, Metros, Campuses & Hotels</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Trust & Moderation</p>
                    <p className="text-slate-500">safety@vastuu.in</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 text-xs text-indigo-950 space-y-1">
              <p className="font-bold">Pan-India Support Hours</p>
              <p className="text-slate-600">
                Indian Standard Time (IST) 09:00 to 18:00, Monday – Saturday.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Send an Inquiry</CardTitle>
                <CardDescription className="text-xs">
                  Preview contact interface (backend email dispatch activates in Phase 3/7).
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <Alert variant="success" className="space-y-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <AlertTitle>Inquiry Captured (Preview)</AlertTitle>
                    <AlertDescription className="text-xs">
                      Thank you, {formData.name}. Your inquiry draft has been captured locally in this Phase 2 preview.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-800 mb-1.5">
                        Full Name
                      </label>
                      <Input
                        type="text"
                        required
                        placeholder="e.g. Ananya Reddy"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-800 mb-1.5">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        required
                        placeholder="e.g. ananya@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-800 mb-1.5">
                        Topic
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      >
                        <option value="support">General Platform Support</option>
                        <option value="findnet">FINDNET Organization Partnership</option>
                        <option value="claim">Claim & Ownership Verification</option>
                        <option value="safety">Trust & Moderation Escalation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-800 mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="How can VASTUU help you?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="btn-glow w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl"
                    >
                      Submit Inquiry
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
