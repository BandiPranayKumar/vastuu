import React from "react";
import { Badge } from "@/components/ui/badge";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Badge variant="panIndia" className="mb-2">Data Protection Standard</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Privacy Policy & Zero-PII Commitment
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last Updated: November 2026 • Compliant with Indian Information Technology regulations
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-6">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Architectural Zero-PII Policy</h2>
            <p>
              VASTUU is fundamentally designed around data minimization. In public search listings, we strictly prohibit and programmatically prevent the exposure of:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Personal phone numbers and unverified email addresses.</li>
              <li>Residential or private postal addresses.</li>
              <li>Aadhaar, PAN, Passport, or government identity numbers.</li>
              <li>Exact sensitive geographic coordinates.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Public vs. Private Location Data</h2>
            <p>
              When an item is reported, users provide an approximate public location (e.g., &quot;Terminal 1 Concourse, Hyderabad Airport&quot;) which is indexed for discovery. Any exact sensitive location (such as specific locker numbers or exact flight seat numbers) is stored separately in restricted fields accessible solely during authorized double-blind verification.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Claim Evidence and Private Proof</h2>
            <p>
              Photographs of receipts, purchase warranties, or personal identity clues uploaded to verify ownership are stored in access-controlled object storage. Evidence is never indexed by public search engines and is only viewable by authorized reviewers through temporary signed expiring URLs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. AI Processing & Embedding Data</h2>
            <p>
              Item descriptions and public photographs processed by our multimodal AI models (BGE-M3 and OpenCLIP) generate mathematical vector embeddings for similarity calculation. These embeddings represent semantic concepts and visual shapes, not personal biometric or private identity records.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Data Retention & Deletion</h2>
            <p>
              Once a report is marked RECOVERED and confirmed by both parties, sensitive claim evidence is scheduled for automated archival and deletion in compliance with data hygiene standards.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
