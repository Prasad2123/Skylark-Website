"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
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
        return (
          <div
            key={mod.title}
            className="overflow-hidden rounded-xl border border-borderSoft bg-cream/50 transition-colors"
          >
            <button
              type="button"
              onClick={() => toggleModule(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-cream"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D8] bg-white text-xs font-bold text-[#0B1B32]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy">
                    Module {idx + 1}: {mod.title}
                  </h3>
                  <p className="text-xs text-slate-body">
                    {mod.topics.length} core topics covered
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0B1B32] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-borderSoft bg-white px-5 py-4">
                <ul className="space-y-2.5">
                  {mod.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 text-sm text-slate-body"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1B32]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
