"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Terminal } from "lucide-react";

interface LogoSlotProps {
  variant?: "light" | "dark";
}

export function LogoSlot({ variant = "light" }: LogoSlotProps) {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const isDark = variant === "dark";

  useEffect(() => {
    let active = true;
    const probe = new window.Image();
    probe.onload = () => {
      if (active && probe.naturalWidth > 0) {
        setLogoLoaded(true);
      }
    };
    probe.onerror = () => {
      if (active) setLogoLoaded(false);
    };
    probe.src = "/logo.png";
    return () => {
      active = false;
    };
  }, []);

  return (
    <Link
      href="/"
      prefetch={true}
      className="group inline-flex min-w-0 shrink items-center gap-2 focus:outline-none sm:gap-2.5"
      aria-label="Skylark Computer Home"
    >
      {logoLoaded ? (
        <img
          src="/logo.png"
          alt="Skylark Computer"
          className="h-9 w-auto object-contain sm:h-10"
        />
      ) : (
        <span className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors sm:h-9 sm:w-9 ${
              isDark
                ? "border-cream/20 bg-cream text-[#0B1B32]"
                : "border-[#0B1B32] bg-[#0B1B32] text-white"
            }`}
          >
            <Terminal className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span
              className={`truncate font-heading text-sm font-bold tracking-tight sm:text-base ${
                isDark ? "text-cream" : "text-[#0B1B32]"
              }`}
            >
              Skylark Computer
            </span>
            <span
              className={`truncate text-[10px] font-medium uppercase tracking-wide sm:text-[11px] ${
                isDark ? "text-cream/75" : "text-slate-600"
              }`}
            >
              Est. 2007 · Pune
            </span>
          </span>
        </span>
      )}
    </Link>
  );
}
