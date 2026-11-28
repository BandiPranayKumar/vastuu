"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  Mail, 
  PhoneCall, 
  Building2, 
  Send, 
  CheckCircle2, 
  MapPin, 
  Clock,
  ShieldCheck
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
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="panIndia">Helpdesk & Partnerships</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Get in Touch with VASTUU
          </h1>
          <p className="text-sm text-slate-600">
            Have an inquiry regarding a lost item, institutional onboarding for FINDNET, or platform safety? Our engineering and support team is here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <CardTitle className="text-base">Support & Inquiries</CardTitle>
                <CardDescription className="text-xs">
                  Official communication channels for VASTUU platform users and partners.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Email Inquiries</p>
                    <p className="text-slate-500">support@vastuu.in</p>
                    <p className="text-slate-500">partnerships@vastuu.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">FINDNET Institutional Hub</p>
                    <p className="text-slate-500">Airports, Railways, Metros & Universities onboarding</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Moderation & Trust Escalation</p>
                    <p className="text-slate-500">safety@vastuu.in</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 text-xs text-indigo-950 space-y-1">
              <p className="font-semibold">Pan-India Support Hours</p>
              <p className="text-slate-600">
                Operating across Indian Standard Time (IST) 09:00 to 18:00, Monday through Saturday.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Send a Message</CardTitle>
                <CardDescription className="text-xs">
                  Fill in your details below and our team will get back to you promptly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <Alert variant="success" className="space-y-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <AlertTitle>Message Received</AlertTitle>
                    <AlertDescription>
                      Thank you for contacting VASTUU. A confirmation has been logged and our team will respond shortly.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-800 mb-1">Your Full Name</label>
                      <Input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-800 mb-1">Email Address</label>
                      <Input
                        type="email"
                        required
                        placeholder="e.g. rahul@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-800 mb-1">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full h-11 rounded-xl border border-slate-200 bg-background px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      >
                        <option value="support">General Platform Support</option>
                        <option value="findnet">FINDNET Organization Partnership</option>
                        <option value="claim">Claim & Ownership Verification Help</option>
                        <option value="safety">Trust & Moderation Escalation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-800 mb-1">Message</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Provide details about your inquiry..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-background p-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5">
                      Send Inquiry
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
