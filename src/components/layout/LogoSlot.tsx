"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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
      className="group inline-flex min-w-0 shrink items-center gap-2.5 focus:outline-none"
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
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded border font-mono text-xs font-bold tracking-tight transition-colors duration-150 ${
              isDark
                ? "border-[#B88928] bg-[#0F2040] text-[#E5C36E]"
                : "border-[#0F2040] bg-[#0F2040] text-[#E5C36E] group-hover:bg-[#182F59]"
            }`}
          >
            SC
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span
              className={`truncate font-heading text-sm font-bold tracking-tight sm:text-base ${
                isDark ? "text-white" : "text-[#0D172A]"
              }`}
            >
              Skylark Computer
            </span>
            <span
              className={`truncate font-mono text-[10px] font-medium uppercase tracking-[0.12em] ${
                isDark ? "text-[#E5C36E]" : "text-[#64748B]"
              }`}
            >
              EST. 2007 · NIGDI, PUNE
            </span>
          </span>
        </span>
      )}
    </Link>
  );
}
