"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { CompanyLogoMarquee } from "@/components/CompanyLogoMarquee";
import {
  StoryDetailData,
  StoryDetailModal,
} from "@/components/modals/StoryDetailModal";
import { Reveal } from "@/components/ui/Reveal";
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
    <section className="border-t border-[#E5E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Placement &amp; Alumni Outcomes
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl">
              From Classroom Labs to Top MNC Engineering Teams
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Meet graduates from Skylark Computer who transformed
              foundational skills into fulfilling software and analytics careers.
            </p>
          </div>

          <Link
            href="/placements"
            prefetch={true}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-coral px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98]"
          >
            Placement &amp; Alumni Panel
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 rounded-2xl border border-[#E5E0D8] bg-cream p-5 sm:p-6">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1B32]">
            <Building2 className="h-4 w-4 text-slate-600" />
            Alumni Placed Across Leading MNCs
          </p>
          <CompanyLogoMarquee fadeBgClass="from-cream" />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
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
                className="relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-cream p-6 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.02] hover:border-[#0B1B32]/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#0B1B32]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={person.portraitImage}
                      alt={person.name}
                      loading="lazy"
                      className="h-14 w-14 rounded-full border border-[#E5E0D8] object-cover"
                    />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1B32]">
                        {person.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-700">
                        {person.role} · {person.company}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Batch {person.batchYear}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    &ldquo;{person.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#E5E0D8] pt-3 text-xs font-medium text-[#0B1B32]">
                  <span>{person.courseCompleted}</span>
                  <span className="font-semibold">View Story →</span>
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
