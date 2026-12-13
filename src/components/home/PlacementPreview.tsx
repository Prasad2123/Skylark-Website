"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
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
    <section className="border-t border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Abyssal Sovereign Navy Spotlight Band with Radial Gold Lighting */}
        <Reveal>
          <div className="bg-sovereign-band relative overflow-hidden rounded-3xl border border-[#C89B3C]/30 text-white shadow-[0_28px_60px_-16px_rgba(6,14,31,0.52)]">
            <div
              className="gold-hairline-top h-[1.5px] w-full"
              aria-hidden="true"
            />
            <div className="p-6 sm:p-10">
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E8C872]">
                    PLACEMENT &amp; ALUMNI OUTCOMES
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl">
                    From Classroom Labs to Top MNC Engineering Teams
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                    Meet graduates from Skylark Computer who transformed
                    foundational skills into fulfilling software and analytics
                    careers.
                  </p>
                </div>

                <Link
                  href="/placements"
                  prefetch={true}
                  className="btn-gold btn-gold-sheen group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                >
                  <span>Placement &amp; Alumni Panel</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Placement Metrics Row in Luminous Champagne Gold */}
              <div className="relative mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#C89B3C]/20 bg-[#0C1B3A] px-4 py-3.5 shadow-dark-card">
                  <p className="font-mono text-2xl font-bold text-[#E8C872]">
                    <AnimatedCounter target={10000} suffix="+" />
                  </p>
                  <p className="text-xs text-slate-300">Alumni Placed</p>
                </div>
                <div className="rounded-xl border border-[#C89B3C]/20 bg-[#0C1B3A] px-4 py-3.5 shadow-dark-card">
                  <p className="font-mono text-2xl font-bold text-[#E8C872]">
                    <AnimatedCounter target={45} suffix="+" />
                  </p>
                  <p className="text-xs text-slate-300">
                    Top MNC Hiring Partners
                  </p>
                </div>
                <div className="rounded-xl border border-[#C89B3C]/20 bg-[#0C1B3A] px-4 py-3.5 shadow-dark-card">
                  <p className="font-mono text-2xl font-bold text-white">
                    <AnimatedCounter target={94} suffix="%" />
                  </p>
                  <p className="text-xs text-slate-300">
                    Interview Readiness Score
                  </p>
                </div>
              </div>

              <div className="relative mt-6 rounded-2xl border border-[#C89B3C]/20 bg-[#060E1F]/80 p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
                    <Building2 className="h-4 w-4 text-[#E8C872]" />
                    ALUMNI PLACED ACROSS LEADING MNCS
                  </p>
                  <span className="font-mono text-[11px] text-slate-400">
                    Hover to pause
                  </span>
                </div>
                <CompanyLogoMarquee fadeBgClass="from-[#060E1F]" variant="dark" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Elevated Light Alumni Cards with Gold Top Border Accent */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredAlumni.map((person, idx) => (
            <Reveal key={person.id} delayMs={idx * 70}>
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
                className="card-editorial relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border-t-2 border-t-[#C89B3C]/70 p-6 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={person.portraitImage}
                      alt={person.name}
                      loading="lazy"
                      className="h-14 w-14 rounded-full border border-[#C89B3C]/40 object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="font-heading text-base font-bold text-[#0A162E]">
                        {person.name}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#7D5B14]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        {person.role} · {person.company}
                      </span>
                      <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                        BATCH {person.batchYear}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#3D4B63]">
                    &ldquo;{person.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F1EFEA] pt-3 text-xs font-medium text-[#0A162E]">
                  <span className="truncate pr-2">{person.courseCompleted}</span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#7D5B14]">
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
  );
}
