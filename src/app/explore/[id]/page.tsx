"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/common/motion-primitives";
import { ArrowLeft, Database } from "lucide-react";

export default function ReportDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";

  return (
    <div className="min-h-[75vh] bg-slate-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Search</span>
        </Link>

        <FadeIn>
          <div className="rounded-3xl border border-slate-200 bg-white p-10 sm:p-14 text-center space-y-5 shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Database className="h-7 w-7" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <Badge variant="outline">Record ID: {id || "N/A"}</Badge>
              <h1 className="text-2xl font-bold text-slate-950 pt-1">
                Report Details Unavailable
              </h1>
              <p className="text-sm text-slate-500 leading-relaxed">
                This report does not exist in the database yet. Live database-backed report pages
                will be activated in Phases 4 and 5.
              </p>
            </div>

            <div className="pt-2">
              <Link href="/explore">
                <Button variant="obsidian">Return to Search</Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
