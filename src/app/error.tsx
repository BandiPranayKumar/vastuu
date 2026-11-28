"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production, log error to error monitoring service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="rounded-full bg-red-50 p-4 mb-4 text-red-600">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        Something unexpected occurred
      </h2>
      <p className="mt-2 text-sm text-slate-600 max-w-md">
        An error occurred while loading this section. Our team has been notified.
      </p>
      <div className="mt-6">
        <Button onClick={() => reset()} className="bg-slate-900 hover:bg-slate-800 text-white">
          Try Again
        </Button>
      </div>
    </div>
  );
}
