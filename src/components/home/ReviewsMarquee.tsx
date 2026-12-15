"use client";

import { useState } from "react";
import { Star } from "lucide-react";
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
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                06 / STUDENT REVIEWS
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Feedback From Recent Pune Batches
              </h2>
            </div>
            <p className="font-mono text-xs text-[#64748B]">
              Hover to pause · Click any card to read
            </p>
          </div>
        </Reveal>
      </div>

      <div className="marquee-wrapper mt-8 w-full max-w-full overflow-hidden py-2">
        <div className="animate-marquee flex gap-5 px-4">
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
              className="flex w-72 shrink-0 cursor-pointer flex-col justify-between rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-6 transition-colors duration-150 hover:border-[#B88928] focus:outline-none focus:ring-2 focus:ring-[#B88928] sm:w-96"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#B88928]"
                    aria-label="5 out of 5 stars"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                    {review.course}
                  </span>
                </div>

                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#334155]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#DDDAD2] pt-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#23334F] bg-[#0F2040] font-mono text-xs font-semibold text-[#E5C36E]">
                    {getInitials(review.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-bold text-[#0D172A]">
                      {review.name}
                    </p>
                    <p className="truncate text-xs font-medium text-[#9E731D]">
                      {review.placedAt}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-bold text-[#0F2040]">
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
