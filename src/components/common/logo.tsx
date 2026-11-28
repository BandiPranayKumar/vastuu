import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "horizontal" | "stacked" | "icon";
  darkBg?: boolean;
  showTagline?: boolean;
}

export function Logo({
  className,
  size = "md",
  variant = "horizontal",
  darkBg = false,
  showTagline = false,
}: LogoProps) {
  if (variant === "stacked") {
    const dims = {
      sm: { w: 120, h: 82 },
      md: { w: 176, h: 120 },
      lg: { w: 240, h: 162 },
    }[size];

    return (
      <Link
        href="/"
        className={cn(
          "group inline-flex items-center justify-center select-none transition-transform duration-200 hover:scale-[1.02] focus:outline-none",
          className
        )}
        aria-label="VASTUU — Find • Return • Reconnect"
      >
        <Image
          src="/images/vastuu-logo.png"
          alt="VASTUU — Find • Return • Reconnect"
          width={dims.w}
          height={dims.h}
          priority
          className="h-auto w-auto object-contain"
        />
      </Link>
    );
  }

  if (variant === "icon") {
    const iconH = { sm: 32, md: 42, lg: 56 }[size];
    return (
      <Link
        href="/"
        className={cn(
          "group inline-flex items-center select-none transition-transform duration-200 hover:scale-105 focus:outline-none",
          className
        )}
        aria-label="VASTUU Home"
      >
        <Image
          src="/images/vastuu-emblem.png"
          alt="VASTUU Emblem"
          width={Math.round(iconH * 1.63)}
          height={iconH}
          priority
          className="object-contain"
          style={{ height: iconH, width: "auto" }}
        />
      </Link>
    );
  }

  // Horizontal lockup (default for Navbar & Footer):
  // Transparent V Emblem + Official VASTUU Wordmark (dark or white)
  const emblemH = { sm: 30, md: 36, lg: 44 }[size];
  const wordmarkH = { sm: 20, md: 24, lg: 30 }[size];

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 select-none focus:outline-none",
        className
      )}
      aria-label="VASTUU — Find • Return • Reconnect"
    >
      <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/images/vastuu-emblem.png"
          alt=""
          width={Math.round(emblemH * 1.63)}
          height={emblemH}
          priority
          className="object-contain drop-shadow-sm"
          style={{ height: emblemH, width: "auto" }}
        />
      </div>

      <div className="flex flex-col justify-center">
        <Image
          src={darkBg ? "/images/vastuu-wordmark-white.png" : "/images/vastuu-wordmark.png"}
          alt="VASTUU"
          width={Math.round(wordmarkH * 7.5)}
          height={wordmarkH}
          priority
          className="object-contain"
          style={{ height: wordmarkH, width: "auto" }}
        />
        {showTagline && (
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-[0.14em] uppercase",
              darkBg ? "text-slate-400" : "text-slate-500"
            )}
          >
            Find <span className="text-orange-500">•</span> Return{" "}
            <span className="text-orange-500">•</span> Reconnect
          </span>
        )}
      </div>
    </Link>
  );
}
