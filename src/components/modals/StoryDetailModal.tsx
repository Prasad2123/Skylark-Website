"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, GraduationCap, Quote, X } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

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

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#060E1F]/70 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-detail-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E3E0D8] bg-white shadow-2xl"
          >
            <div
              className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />
            <div className="p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {story.portraitImage ? (
                    <img
                      src={story.portraitImage}
                      alt={story.name}
                      className="h-16 w-16 rounded-full border border-[#C89B3C]/40 object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                      <Quote className="h-6 w-6" />
                    </div>
                  )}
                  <div>
                    <h2
                      id="story-detail-title"
                      className="font-heading text-xl font-bold text-[#0A162E]"
                    >
                      {story.name}
                    </h2>
                    <p className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 text-xs font-semibold text-[#7D5B14]">
                      <Building2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                      {story.roleOrPlacement}
                    </p>
                    {story.batchYear && (
                      <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                        BATCH {story.batchYear}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close story modal"
                  className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#0A162E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] p-5">
                <Quote className="h-5 w-5 text-[#C89B3C]" />
                <p className="mt-2.5 text-base leading-relaxed text-[#0A162E]">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E0D8] pt-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#3D4B63]">
                  <GraduationCap className="h-4 w-4 text-[#C89B3C]" />
                  Program: {story.course}
                </span>
                <Link
                  href="/contact#register"
                  prefetch={true}
                  onClick={onClose}
                  className="btn-navy btn-gold-sheen inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  Register for Next Batch
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
