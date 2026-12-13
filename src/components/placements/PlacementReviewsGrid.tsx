"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import {
  StoryDetailData,
  StoryDetailModal,
} from "@/components/modals/StoryDetailModal";
import { Reveal } from "@/components/ui/Reveal";
import { StudentReview } from "@/data/reviews";

export function PlacementReviewsGrid({
  reviewList,
}: {
  reviewList: StudentReview[];
}) {
  const [activeStory, setActiveStory] = useState<StoryDetailData | null>(null);

  return (
    <>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviewList.map((review, idx) => (
          <Reveal key={review.id} delayMs={(idx % 4) * 50}>
            <article
              onClick={() =>
                setActiveStory({
                  name: review.name,
                  roleOrPlacement: review.placedAt,
                  course: review.course,
                  quote: review.quote,
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveStory({
                    name: review.name,
                    roleOrPlacement: review.placedAt,
                    course: review.course,
                    quote: review.quote,
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Read student review by ${review.name}`}
              className="relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-5 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.02] hover:border-[#0B1B32]/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#0B1B32]"
            >
              <div>
                <Quote className="h-4 w-4 text-slate-400" />
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="mt-4 border-t border-[#E5E0D8] pt-3">
                <p className="font-heading text-sm font-bold text-[#0B1B32]">
                  {review.name}
                </p>
                <p className="text-xs font-semibold text-slate-700">
                  {review.placedAt}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {review.course}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <StoryDetailModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
      />
    </>
  );
}
