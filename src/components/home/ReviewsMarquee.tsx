"use client";

import { useState } from "react";
import { Quote, Star } from "lucide-react";
import {
  StoryDetailData,
  StoryDetailModal,
} from "@/components/modals/StoryDetailModal";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { StudentReview, reviews } from "@/data/reviews";

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

export function ReviewsMarquee() {
  const [activeStory, setActiveStory] = useState<StoryDetailData | null>(null);
  const trackItems = [...reviews, ...reviews];

  const openReview = (review: StudentReview) => {
    setActiveStory({
      name: review.name,
      roleOrPlacement: review.placedAt,
      course: review.course,
      quote: review.quote,
    });
  };

  return (
    <section className="bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                STUDENT VOICES
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.15] text-[#0A162E] sm:text-3xl">
                Trusted by 10,000+ Learners Across Pune
              </h2>
            </div>
            <p className="font-mono text-xs text-[#64748B]">
              Hover to pause · Click any card to read
            </p>
          </div>
        </Reveal>
      </div>

      <div className="marquee-wrapper mt-6 w-full max-w-full overflow-hidden py-6">
        <div className="animate-marquee flex gap-6 px-4">
          {trackItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              onClick={() => openReview(review)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openReview(review);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Read review by ${review.name}`}
              className="card-editorial relative flex w-72 shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] sm:w-96"
            >
              <span
                className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E9D7AD] bg-[#FBF6E9]/70"
                aria-hidden="true"
              >
                <Quote className="h-5 w-5 text-[#C89B3C]/65" />
              </span>

              <div className="relative pr-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#C89B3C]"
                    aria-label="5 out of 5 stars"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="truncate rounded-md border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#7D5B14]">
                    {review.course}
                  </span>
                </div>

                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#3D4B63]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-[#F1EFEA] pt-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C89B3C]/40 bg-[#0C1B3A] font-mono text-xs font-semibold text-[#E8C872]">
                    {getInitials(review.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-bold text-[#0A162E]">
                      {review.name}
                    </p>
                    <span className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-2 py-0.5 text-[11px] font-semibold text-[#7D5B14]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      {review.placedAt}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-semibold text-[#0C1B3A]">
                  READ →
                </span>
              </div>
            </article>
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
