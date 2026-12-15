"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { LUXURY_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { INTERNSHIP_FAQS } from "@/data/internshipsData";

export function InternshipFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              06 / INTERNSHIP FAQ
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Frequently Asked Internship Questions
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-[#DDDAD2] rounded-md border border-[#DDDAD2] bg-white">
          {INTERNSHIP_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[#F9F8F5]"
                >
                  <span className="font-heading text-sm font-bold text-[#0D172A] sm:text-base">
                    {faq.question}
                  </span>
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
                      <div className="border-t border-[#DDDAD2] bg-[#F9F8F5] px-5 py-4 text-sm leading-relaxed text-[#334155]">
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
