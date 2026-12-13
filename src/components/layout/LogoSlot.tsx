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
        <span className="inline-flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
              isDark
                ? "border-[#C89B3C]/45 bg-[#0C1B3A] text-[#E8C872] group-hover:border-[#E8C872]"
                : "border-[#C89B3C]/50 bg-[#0C1B3A] text-[#E8C872] shadow-sm group-hover:bg-[#152952]"
            }`}
          >
            <Terminal className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span
              className={`truncate font-heading text-sm font-extrabold tracking-tight sm:text-base ${
                isDark ? "text-white" : "text-[#0A162E]"
              }`}
            >
              Skylark Computer
            </span>
            <span
              className={`truncate font-mono text-[10px] font-medium uppercase tracking-wider ${
                isDark ? "text-[#E8C872]" : "text-[#7D5B14]"
              }`}
            >
              EST. 2007 // PUNE
            </span>
          </span>
        </span>
      )}
    </Link>
  );
}
