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
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Skylark Computer Home"
    >
      {logoLoaded ? (
        <img
          src="/logo.png"
          alt="Skylark Computer"
          className="h-10 w-auto object-contain"
        />
      ) : (
        <span className="inline-flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              isDark
                ? "border-cream/20 bg-cream text-[#0B1B32]"
                : "border-[#0B1B32] bg-[#0B1B32] text-white"
            }`}
          >
            <Terminal className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`font-heading text-base font-bold tracking-tight ${
                isDark ? "text-cream" : "text-[#0B1B32]"
              }`}
            >
              Skylark Computer
            </span>
            <span
              className={`text-[11px] font-medium uppercase tracking-wide ${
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
