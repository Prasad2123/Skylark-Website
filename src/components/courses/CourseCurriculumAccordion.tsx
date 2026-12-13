"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
import { CourseModule } from "@/data/courses";

export function CourseCurriculumAccordion({
  modules,
}: {
  modules: CourseModule[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleModule = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3">
      {modules.map((mod, idx) => {
        const isOpen = openIndex === idx;
        const modCode = `MOD-${String(idx + 1).padStart(2, "0")}`;
        return (
          <div
            key={mod.title}
            className={`overflow-hidden rounded-xl border transition-colors ${
              isOpen
                ? "border-[#C89B3C]/60 bg-white shadow-card"
                : "border-[#E3E0D8] bg-[#F8F7F4]"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleModule(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/90"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={`flex shrink-0 items-center justify-center rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition-colors ${
                    isOpen
                      ? "border-[#E9D7AD] bg-[#FBF6E9] text-[#7D5B14]"
                      : "border-[#E3E0D8] bg-white text-[#0A162E]"
                  }`}
                >
                  {modCode}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold text-[#0A162E]">
                    {mod.title}
                  </h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[11px] text-[#64748B]">
                      {mod.topics.length} CORE TOPICS
                    </p>
                    <span className="rounded border border-[#E9D7AD] bg-[#FBF6E9] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]">
                      LAB + DRY RUNS
                    </span>
                  </div>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0C1B3A] transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-[#C89B3C]" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#E3E0D8] bg-white px-5 py-4">
                    <ul className="space-y-2.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-sm text-[#3D4B63]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
