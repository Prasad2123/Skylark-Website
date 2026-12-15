"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { INTERNSHIP_DOMAIN_DETAILS } from "@/data/internshipsData";

export function DomainInternshipTabs() {
  const [activeId, setActiveId] = useState(INTERNSHIP_DOMAIN_DETAILS[0].id);
  const activeDomain =
    INTERNSHIP_DOMAIN_DETAILS.find((d) => d.id === activeId) ??
    INTERNSHIP_DOMAIN_DETAILS[0];

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              02 / DOMAIN TRACKS
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Inspect Each Internship by Specialization
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Select a domain to see the exact problem statement, weekly build
              plan, trainer review cadence, and deliverables.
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
                className={`rounded-md border px-4 py-2.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                  active
                    ? "border-[#0F2040] bg-[#0F2040] text-white"
                    : "border-[#DDDAD2] bg-white text-[#334155] hover:border-[#B88928] hover:text-[#0D172A]"
                }`}
              >
                {item.domain}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid divide-y divide-[#DDDAD2] overflow-hidden rounded-md border border-[#DDDAD2] bg-white lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="space-y-5 p-6 lg:col-span-7 lg:p-8">
            <p className="font-mono text-xs font-semibold text-[#9E731D]">
              {activeDomain.duration} &nbsp;|&nbsp; {activeDomain.reviewCadence}
            </p>

            <h3 className="font-heading text-xl font-bold text-[#0D172A] sm:text-2xl">
              {activeDomain.title}
            </h3>

            <div className="border-t border-[#DDDAD2] pt-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Project Problem Statement
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                {activeDomain.problemStatement}
              </p>
            </div>

            <div className="border-t border-[#DDDAD2] pt-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Weekly Build Plan
              </p>
              <p className="mt-1.5 font-mono text-xs font-medium leading-relaxed text-[#0D172A]">
                {activeDomain.sprintStructure}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#F9F8F5] p-6 lg:col-span-5 lg:p-8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Required Deliverables
              </p>
              <ul className="mt-3 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] text-sm text-[#334155]">
                {activeDomain.deliverables.map((del) => (
                  <li key={del} className="py-3">
                    {del}
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Stack Covered
                </p>
                <p className="mt-1.5 font-mono text-xs font-medium text-[#0D172A]">
                  {activeDomain.stack.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href={`/courses/${activeDomain.courseSlug}`}
                prefetch={true}
                className="btn-navy inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold"
              >
                <span>View Matching Course</span>
                <ArrowRight className="h-4 w-4 text-[#E5C36E]" />
              </Link>
              <Link
                href="/contact#register"
                prefetch={true}
                className="inline-flex items-center justify-center rounded-md border border-[#DDDAD2] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2040] transition-colors hover:border-[#B88928]"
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
