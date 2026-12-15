"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { LUXURY_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { HOME_ADMISSIONS_FAQS } from "@/data/homeData";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              07 / ADMISSIONS FAQ
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Common Questions Before Joining
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 md:items-start">
          {HOME_ADMISSIONS_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-md border transition-colors duration-150 ${
                  isOpen
                    ? "border-[#B88928] bg-white"
                    : "border-[#DDDAD2] bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-heading text-sm font-bold text-[#0D172A] sm:text-base">
                    {item.question}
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
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Solid Dark Navy Enrollment Band */}
        <Reveal delayMs={60}>
          <div className="mt-14 rounded-md border border-[#23334F] bg-[#0A1628] p-8 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
                  DEMO LECTURES OPEN
                </p>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  Attend Two Live Classes Before You Decide
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Visit our Pradhikaran, Nigdi campus or join online in hybrid
                  mode to meet our faculty, see our lab setup, and pick the
                  right starting batch.
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/contact#register"
                  prefetch={true}
                  className="btn-gold inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold"
                >
                  <span>Book Free Demo Lecture</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="inline-flex items-center justify-center rounded-md border border-[#23334F] bg-[#0F2040] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#E5C36E]"
                >
                  Browse All Courses
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
