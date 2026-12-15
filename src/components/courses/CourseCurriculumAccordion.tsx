"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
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
    <div className="divide-y divide-[#DDDAD2] rounded-md border border-[#DDDAD2] bg-white">
      {modules.map((mod, idx) => {
        const isOpen = openIndex === idx;
        const modCode = `MOD-${String(idx + 1).padStart(2, "0")}`;
        return (
          <div key={mod.title}>
            <button
              type="button"
              onClick={() => toggleModule(idx)}
              aria-expanded={isOpen}
              className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 ${
                isOpen ? "bg-[#F9F8F5]" : "bg-white hover:bg-[#F9F8F5]"
              }`}
            >
              <div className="flex min-w-0 items-baseline gap-4">
                <span
                  className={`shrink-0 font-mono text-xs font-bold tracking-wider ${
                    isOpen ? "text-[#9E731D]" : "text-[#0F2040]"
                  }`}
                >
                  {modCode}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold text-[#0D172A]">
                    {mod.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                    {mod.topics.length} Topics | Lab &amp; Dry Runs
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0F2040] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#B88928]" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#DDDAD2] bg-white px-5 py-4">
                    <ul className="space-y-2.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-3 text-sm text-[#334155]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B88928]"
                            aria-hidden="true"
                          />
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
