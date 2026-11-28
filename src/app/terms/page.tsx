import React from "react";
import { Badge } from "@/components/ui/badge";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Badge variant="panIndia" className="mb-2">Platform Governance</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Terms of Service & Platform Guidelines
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last Updated: November 2026 • Governing Use of VASTUU Technologies
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-6">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Platform Nature & Scope</h2>
            <p>
              VASTUU is an independent technological platform providing discovery, communication, and claim verification services across India. VASTUU is not a bailee, custodian, or law enforcement agency, and does not hold physical custody of items reported by independent users.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Honest Reporting & Prohibited Content</h2>
            <p>
              Users agree to submit truthful, accurate lost and found reports. The following activities are strictly prohibited and will result in immediate suspension and escalation:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Submitting fraudulent reports or claiming items not owned.</li>
              <li>Listing hazardous, illegal, prohibited, or weapons-related items.</li>
              <li>Extortion or demanding unauthorized ransoms for returning items.</li>
              <li>Harassing or abusing finders, claimants, or institutional staff.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Verification & AI Matching Clarification</h2>
            <p>
              AI similarity scores (calculated via text, image, or corridor algorithms) represent mathematical rankings to aid discovery. An AI match score does not constitute legal proof of title or ownership. Final handover determinations must be verified by the custodian through authentic double-blind answers or institutional documentation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Institutional Partners (FINDNET)</h2>
            <p>
              Organizations registered under FINDNET (airports, railway stations, universities, hotels) operate under institutional verification standards. Organizations are solely responsible for actions performed by authorized staff accounts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Safe Handover Disclaimer</h2>
            <p>
              Users coordinating in-person handovers are strongly urged to meet in public, well-lit spaces such as metro customer service points or institutional desks. VASTUU disclaims liability for disputes arising from unauthorized off-platform arrangements.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
