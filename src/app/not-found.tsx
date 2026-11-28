import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="rounded-full bg-slate-100 p-4 mb-4 text-slate-700">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">Page Not Found</h2>
      <p className="mt-2 text-sm text-slate-600 max-w-md">
        The page you are looking for does not exist or has been moved across the VASTUU Pan-India network.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/">
          <Button variant="default" className="bg-indigo-600 hover:bg-indigo-700 text-white">
            Return Home
          </Button>
        </Link>
        <Link href="/explore">
          <Button variant="outline">Search Items</Button>
        </Link>
      </div>
    </div>
  );
}
