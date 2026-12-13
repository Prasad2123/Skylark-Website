"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

interface AnimatedCounterProps {
  target: number;
  startFrom?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  useCommas?: boolean;
  className?: string;
}

export function AnimatedCounter({
  target,
  startFrom = 0,
  prefix = "",
  suffix = "",
  duration = 2.0,
  useCommas = true,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const motionVal = useMotionValue(prefersReduced ? target : startFrom);
  const [formatted, setFormatted] = useState<string>(() =>
    useCommas ? target.toLocaleString("en-IN") : String(target)
  );

  useEffect(() => {
    if (prefersReduced) {
      setFormatted(useCommas ? target.toLocaleString("en-IN") : String(target));
      return;
    }

    if (!inView) {
      setFormatted(
        useCommas ? startFrom.toLocaleString("en-IN") : String(startFrom)
      );
      return;
    }

    motionVal.set(startFrom);
    const controls = animate(motionVal, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setFormatted(
          useCommas ? rounded.toLocaleString("en-IN") : String(rounded)
        );
      },
    });

    return () => controls.stop();
  }, [inView, prefersReduced, target, startFrom, duration, useCommas, motionVal]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
