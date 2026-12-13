"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { LUXURY_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { INTERNSHIP_FAQS } from "@/data/internshipsData";

export function InternshipFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              INTERNSHIP QUERIES
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Frequently Asked Internship Questions
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 space-y-3">
          {INTERNSHIP_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#C89B3C]/60 bg-[#FBF6E9]/45 shadow-card"
                    : "border-[#E3E0D8] bg-[#F8F7F4]"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-heading text-sm font-bold text-[#0A162E] sm:text-base">
                    {faq.question}
                  </span>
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
                      transition={{ duration: 0.24, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E3E0D8] bg-white px-5 py-4 text-sm leading-relaxed text-[#3D4B63]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
