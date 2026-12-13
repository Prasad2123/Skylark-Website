"use client";

import { useState } from "react";
import { History } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SKYLARK_TIMELINE } from "@/data/aboutData";

export function HistoryTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              <History className="h-3.5 w-3.5 text-[#C89B3C]" />
              2007 – PRESENT HERITAGE
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Nearly Two Decades of Shaping Pune&apos;s Tech Talent
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Select a milestone to trace how Skylark Computer evolved alongside
              enterprise software engineering.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Burnished Gold Timeline Track on Desktop */}
        <div className="relative mt-10">
          <div
            className="pointer-events-none absolute left-6 right-6 top-9 hidden h-[2px] bg-gradient-to-r from-[#0C1B3A] via-[#C89B3C] to-[#DFB85C] lg:block"
            aria-hidden="true"
          />

          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKYLARK_TIMELINE.map((item, idx) => {
              const active = selectedIndex === idx;
              return (
                <Reveal key={item.year} delayMs={idx * 60}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-all ${
                      active
                        ? "border-[#C89B3C] bg-[#FBF6E9] shadow-card-hover"
                        : "border-[#E3E0D8] bg-[#F8F7F4] shadow-card hover:border-[#C89B3C]/55 hover:bg-white"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-lg px-3 py-1 font-mono text-sm font-extrabold ${
                          active
                            ? "border border-[#C89B3C] bg-[#0C1B3A] text-[#E8C872]"
                            : "border border-[#E3E0D8] bg-white text-[#0C1B3A]"
                        }`}
                      >
                        {item.year}
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
