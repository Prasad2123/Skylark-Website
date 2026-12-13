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
    <section className="border-t border-[#E3E0D8] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              ADMISSIONS FAQ
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.12] text-[#0A162E] sm:text-3xl">
              Everything Students Ask Before Joining
            </h2>
          </div>
        </Reveal>

        {/* 2-Column Interactive FAQ Accordion */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 md:items-start">
          {HOME_ADMISSIONS_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#C89B3C]/60 bg-[#FBF6E9]/45 shadow-card"
                    : "border-[#E3E0D8] bg-[#F8F7F4]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-heading text-sm font-bold text-[#0A162E] sm:text-base">
                    {item.question}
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
                      <div className="border-t border-[#E3E0D8]/80 bg-white px-5 py-4 text-sm leading-relaxed text-[#3D4B63]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Authoritative Abyssal Navy + Brushed Gold Final Enrollment Banner */}
        <Reveal delayMs={80}>
          <div className="bg-sovereign-band relative mt-16 overflow-hidden rounded-3xl border border-[#C89B3C]/35 text-white shadow-[0_28px_60px_-16px_rgba(6,14,31,0.5)]">
            <div
              className="gold-hairline-top h-[1.5px] w-full"
              aria-hidden="true"
            />

            <div className="relative flex flex-col justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#0C1B3A] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E8C872]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  FREE DEMO LECTURES AVAILABLE
                </span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold leading-[1.12] text-white sm:text-4xl">
                  Ready to Upgrade Your Tech Career from Where You Are?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Attend 2 free classroom or hybrid demo sessions at our
                  Pradhikaran, Nigdi campus and get a personalized roadmap from
                  our mentors.
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/contact#register"
                  prefetch={true}
                  className="btn-gold btn-gold-sheen group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold"
                >
                  <span>Book Free Demo Lecture</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="inline-flex items-center justify-center rounded-xl border border-[#E8C872]/45 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#E8C872] transition-colors hover:bg-[#E8C872]/10"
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
