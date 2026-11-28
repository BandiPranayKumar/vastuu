import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, size = "md" }: LogoProps) {
  const dimensions = {
    sm: { width: 120, height: 32 },
    md: { width: 160, height: 42 },
    lg: { width: 220, height: 58 },
  };

  const { width, height } = dimensions[size];

  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center select-none transition-transform duration-150 active:scale-95",
        className
      )}
      aria-label="VASTUU - Home"
    >
      <div className="relative overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200/80 transition-shadow duration-200 group-hover:shadow-md">
        <Image
          src="/images/vastuu-logo.jpg"
          alt="VASTUU - Find • Return • Reconnect"
          width={width}
          height={height}
          priority
          className="h-auto w-auto object-contain"
        />
      </div>
    </Link>
  );
}
