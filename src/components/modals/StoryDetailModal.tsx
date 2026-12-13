"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Building2, GraduationCap, Quote, X } from "lucide-react";

export interface StoryDetailData {
  name: string;
  roleOrPlacement: string;
  course: string;
  batchYear?: string;
  portraitImage?: string;
  quote: string;
}

interface StoryDetailModalProps {
  story: StoryDetailData | null;
  onClose: () => void;
}

export function StoryDetailModal({ story, onClose }: StoryDetailModalProps) {
  useEffect(() => {
    if (!story) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B1B32]/65 p-3 backdrop-blur-[2px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-detail-title"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {story.portraitImage ? (
              <img
                src={story.portraitImage}
                alt={story.name}
                className="h-16 w-16 rounded-full border border-[#E5E0D8] object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#E5E0D8] bg-slate-100 text-[#0B1B32]">
                <Quote className="h-6 w-6" />
              </div>
            )}
            <div>
              <h2
                id="story-detail-title"
                className="font-heading text-xl font-bold text-[#0B1B32]"
              >
                {story.name}
              </h2>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                <Building2 className="h-4 w-4 text-[#0B1B32]" />
                {story.roleOrPlacement}
              </p>
              {story.batchYear && (
                <p className="text-xs text-slate-500">Batch {story.batchYear}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close story modal"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B1B32]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-cream p-5">
          <Quote className="h-5 w-5 text-slate-400" />
          <p className="mt-2.5 text-base leading-relaxed text-[#0B1B32]">
            &ldquo;{story.quote}&rdquo;
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E0D8] pt-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            <GraduationCap className="h-4 w-4 text-[#0B1B32]" />
            Program: {story.course}
          </span>
          <Link
            href="/contact#register"
            prefetch={true}
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg bg-coral px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-coral-hover"
          >
            Register for Next Batch
          </Link>
        </div>
      </div>
    </div>
  );
}
