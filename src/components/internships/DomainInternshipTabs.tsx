"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, GitPullRequest } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { INTERNSHIP_DOMAIN_DETAILS } from "@/data/internshipsData";

export function DomainInternshipTabs() {
  const [activeId, setActiveId] = useState(INTERNSHIP_DOMAIN_DETAILS[0].id);
  const activeDomain =
    INTERNSHIP_DOMAIN_DETAILS.find((d) => d.id === activeId) ??
    INTERNSHIP_DOMAIN_DETAILS[0];

  return (
    <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              INTERACTIVE DOMAIN EXPLORER
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Explore Applied Internship Tracks by Specialization
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Select a domain to inspect its real-world problem statement,
              weekly sprint plan, mentor code review cadence, and deliverables.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {INTERNSHIP_DOMAIN_DETAILS.map((item) => {
            const active = item.id === activeDomain.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "border-[#C89B3C]/65 bg-[#0C1B3A] text-white shadow-sm"
                    : "border-[#E3E0D8] bg-[#F8F7F4] text-[#3D4B63] hover:border-[#C89B3C] hover:text-[#0A162E]"
                }`}
              >
                {item.domain}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 rounded-3xl border border-[#E3E0D8] bg-[#F8F7F4] p-6 shadow-card lg:grid-cols-12 lg:p-8">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
                {activeDomain.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E0D8] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0C1B3A]">
                <GitPullRequest className="h-3.5 w-3.5 text-[#C89B3C]" />
                {activeDomain.reviewCadence}
              </span>
            </div>

            <h3 className="font-heading text-xl font-bold text-[#0A162E] sm:text-2xl">
              {activeDomain.title}
            </h3>

            <div className="rounded-2xl border border-[#E3E0D8] bg-white p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                APPLIED PROBLEM STATEMENT
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3D4B63]">
                {activeDomain.problemStatement}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E3E0D8] bg-white p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                SPRINT CADENCE
              </p>
              <p className="mt-1 font-mono text-xs font-medium text-[#0A162E]">
                {activeDomain.sprintStructure}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E3E0D8] bg-white p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0C1B3A]">
                REQUIRED DELIVERABLES
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#3D4B63]">
                {activeDomain.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[#F1EFEA] pt-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                  TECH STACK COVERED
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeDomain.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#7D5B14]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href={`/courses/${activeDomain.courseSlug}`}
                prefetch={true}
                className="btn-navy btn-gold-sheen inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <span>View Matching Course</span>
                <ArrowRight className="h-4 w-4 text-[#E8C872]" />
              </Link>
              <Link
                href="/contact#register"
                prefetch={true}
                className="inline-flex items-center justify-center rounded-xl border border-[#0C1B3A]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#0C1B3A] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
