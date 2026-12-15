"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompanyLogoMarquee } from "@/components/CompanyLogoMarquee";
import {
  StoryDetailData,
  StoryDetailModal,
} from "@/components/modals/StoryDetailModal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { AlumniProfile, alumni } from "@/data/alumni";

export function PlacementPreview() {
  const [activeStory, setActiveStory] = useState<StoryDetailData | null>(null);
  const featuredAlumni = alumni.slice(0, 3);

  const openAlumni = (person: AlumniProfile) => {
    setActiveStory({
      name: person.name,
      roleOrPlacement: `${person.role} · ${person.company}`,
      course: person.courseCompleted,
      batchYear: person.batchYear,
      portraitImage: person.portraitImage,
      quote: person.quote,
    });
  };

  return (
    <>
      {/* Dark Navy Institutional Outcomes Band */}
      <section className="border-b border-[#23334F] bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
                  05 / PLACEMENT RECORD
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  From Classroom Labs to Engineering Teams
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                  Over nineteen years in Nigdi, Skylark graduates have joined
                  software, analytics, and testing teams across Pune and India.
                </p>
              </div>

              <Link
                href="/placements"
                prefetch={true}
                className="btn-gold inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
              >
                <span>View Alumni Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#23334F] border-y border-[#23334F] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-6">
              <p className="font-mono text-2xl font-bold text-[#E5C36E] sm:text-3xl">
                <AnimatedCounter target={10000} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Graduates Trained &amp; Placed
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-2xl font-bold text-[#E5C36E] sm:text-3xl">
                <AnimatedCounter target={45} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Recruiting IT Firms
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-mono text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={94} suffix="%" />
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Mock Technical Panel Pass Rate
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                Companies Where Skylark Alumni Work
              </p>
              <span className="font-mono text-[11px] text-slate-400">
                Hover to pause
              </span>
            </div>
            <CompanyLogoMarquee variant="dark" />
          </div>
        </div>
      </section>

      {/* Alumni Profile Spotlight Cards */}
      <section className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {featuredAlumni.map((person, idx) => (
              <Reveal key={person.id} delayMs={idx * 45}>
                <article
                  onClick={() => openAlumni(person)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openAlumni(person);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Read alumni story of ${person.name}`}
                  className="flex h-full cursor-pointer flex-col justify-between rounded-md border border-[#DDDAD2] border-t-2 border-t-[#B88928] bg-white p-6 transition-colors duration-150 hover:border-[#B88928] focus:outline-none focus:ring-2 focus:ring-[#B88928]"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <img
                        src={person.portraitImage}
                        alt={person.name}
                        loading="lazy"
                        className="h-14 w-14 rounded-md border border-[#DDDAD2] object-cover"
                      />
                      <div className="min-w-0">
                        <h3 className="font-heading text-base font-bold text-[#0D172A]">
                          {person.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#9E731D]">
                          {person.role} · {person.company}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                          Batch {person.batchYear}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                      &ldquo;{person.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#DDDAD2] pt-3 text-xs font-medium text-[#334155]">
                    <span className="truncate pr-2">
                      {person.courseCompleted}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-bold text-[#0F2040]">
                      READ →
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <StoryDetailModal
          story={activeStory}
          onClose={() => setActiveStory(null)}
        />
      </section>
    </>
  );
}
