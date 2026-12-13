"use client";

import {
  CheckCircle2,
  ClipboardCheck,
  Infinity as InfinityIcon,
  MessageSquare,
  Terminal,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function PedagogyBento() {
  return (
    <section className="bg-[#F8F7F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              SKYLARK LEARNING PEDAGOGY
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.15] text-[#0A162E] sm:text-4xl">
              Built on Code Discipline, Small Batches &amp; Real Reviews
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3D4B63] sm:text-base">
              Instead of passive slide reading, every Skylark cohort spends 80%
              of class hours writing, tracing, and defending live production
              code.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 5-Card Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {/* Card 1 (Wide 4-col): 80% Practical Lab Hours + Abyssal Navy IDE Snippet */}
          <Reveal delayMs={40} className="md:col-span-4">
            <div className="card-editorial flex h-full flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                  <Terminal className="h-3.5 w-3.5 text-[#C89B3C]" />
                  80% PRACTICAL LAB HOURS
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#0A162E] sm:text-2xl">
                  Write Production Logic From Day One
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                  Every concept is immediately implemented inside the lab using
                  real compilers, SQL CLI prompts, and Git branches — never left
                  as theory.
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#0A162E]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Daily Whiteboard Dry-Runs
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Clean Debugging Discipline
                  </span>
                </div>
              </div>

              {/* Stylized Abyssal Navy IDE Code Preview with Gold Hairline & Syntax */}
              <div className="w-full shrink-0 overflow-hidden rounded-xl border border-[#C89B3C]/30 bg-[#060E1F] font-mono text-[11px] leading-relaxed text-slate-100 shadow-dark-card lg:w-72">
                <div
                  className="gold-hairline-top h-[1.5px] w-full"
                  aria-hidden="true"
                />
                <div className="p-4">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-[10px]">
                    <span className="text-slate-300">OrderService.java</span>
                    <span className="font-semibold text-[#E8C872]">
                      PASSED · 100%
                    </span>
                  </div>
                  <pre className="overflow-x-auto text-slate-200">
                    <code>
                      <span className="text-[#E8C872]">@Service</span>
                      {"\n"}
                      <span className="text-[#DFB85C]">public class</span>{" "}
                      OrderService {"{"}
                      {"\n  "}
                      <span className="text-[#DFB85C]">public</span> Receipt{" "}
                      <span className="text-[#E8C872]">checkout</span>(Cart
                      cart) {"{"}
                      {"\n    "}validateStock(cart.items());
                      {"\n    "}
                      <span className="text-[#DFB85C]">return</span>{" "}
                      repo.saveAndAudit(cart);
                      {"\n  }"}
                      {"\n}"}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2 (2-col): Small Batch Mentorship */}
          <Reveal delayMs={80} className="md:col-span-2">
            <div className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                  Small Batch Mentorship
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                  Focused classroom cohorts ensure mentors verify every
                  student&apos;s screen, logic flow, and exception handling
                  personally.
                </p>
              </div>
              <p className="mt-5 border-t border-[#F1EFEA] pt-3 font-mono text-xs font-semibold text-[#7D5B14]">
                PERSONAL CODE CHECKPOINTS
              </p>
            </div>
          </Reveal>

          {/* Card 3 (2-col): Built-In English & Corporate Communication Module */}
          <Reveal delayMs={120} className="md:col-span-2">
            <div className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                  Built-In Communication Lab
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                  English technical articulation, project storytelling, and
                  group discussions included at zero extra fee with every
                  course.
                </p>
              </div>
              <p className="mt-5 border-t border-[#F1EFEA] pt-3 font-mono text-xs font-semibold text-[#7D5B14]">
                INCLUDED FREE WITH ALL TRACKS
              </p>
            </div>
          </Reveal>

          {/* Card 4 (2-col): Weekly Code Audits & Viva */}
          <Reveal delayMs={160} className="md:col-span-2">
            <div className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                  Weekly Code Audits &amp; Viva
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                  Every Friday/weekend viva tests memory diagrams, SQL edge
                  cases, and clean refactoring habits before moving ahead.
                </p>
              </div>
              <p className="mt-5 border-t border-[#F1EFEA] pt-3 font-mono text-xs font-semibold text-[#7D5B14]">
                INTERVIEW SIMULATION HABIT
              </p>
            </div>
          </Reveal>

          {/* Card 5 (2-col Dark Sovereign Navy): Lifetime Doubt Support */}
          <Reveal delayMs={200} className="md:col-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C89B3C]/30 bg-[#0C1B3A] p-6 text-white shadow-dark-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E8C872]/60">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C89B3C]/35 bg-[#060E1F] text-[#E8C872]">
                  <InfinityIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  Lifetime Doubt Support
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Even after completing your batch, walk into our Nigdi doubt
                  desk anytime for interview prep, project reviews, or revision.
                </p>
              </div>
              <p className="mt-5 border-t border-[#C89B3C]/20 pt-3 font-mono text-xs font-semibold text-[#E8C872]">
                19+ YEARS CAMPUS SUPPORT
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
