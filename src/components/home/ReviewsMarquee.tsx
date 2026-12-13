"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import {
  StoryDetailData,
  StoryDetailModal,
} from "@/components/modals/StoryDetailModal";
import { StudentReview, reviews } from "@/data/reviews";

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
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Student Voices
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl">
              Trusted by 10,000+ Learners Across Pune
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Hover to pause or click any card to read the full story.
          </p>
        </div>
      </div>

      {/* Extra vertical padding (py-6) prevents clipping of hover:-translate-y-2 & shadow-xl */}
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
              className="relative flex w-72 shrink-0 cursor-pointer flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-6 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.02] hover:border-[#0B1B32]/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#0B1B32] sm:w-96"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-5 w-5 shrink-0 text-slate-400" />
                  <span className="truncate rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {review.course}
                  </span>
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-[#E5E0D8] pt-4">
                <div>
                  <p className="font-heading text-sm font-bold text-[#0B1B32]">
                    {review.name}
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    {review.placedAt}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-[#0B1B32]">
                  Read →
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
