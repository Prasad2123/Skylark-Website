"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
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
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0A1628]/75 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-detail-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white shadow-[0_20px_44px_-12px_rgba(10,22,40,0.3)]"
          >
            <div className="p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {story.portraitImage && (
                    <img
                      src={story.portraitImage}
                      alt={story.name}
                      className="h-16 w-16 rounded-md border border-[#DDDAD2] object-cover"
                    />
                  )}
                  <div>
                    <h2
                      id="story-detail-title"
                      className="font-heading text-xl font-bold text-[#0D172A]"
                    >
                      {story.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-[#9E731D]">
                      {story.roleOrPlacement}
                    </p>
                    {story.batchYear && (
                      <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                        Batch {story.batchYear}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close story modal"
                  className="rounded p-1.5 text-[#64748B] transition-colors hover:bg-[#F1EFEA] hover:text-[#0D172A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <blockquote className="mt-6 border-l-2 border-[#B88928] bg-[#F9F8F5] p-5 text-base leading-relaxed text-[#0D172A]">
                &ldquo;{story.quote}&rdquo;
              </blockquote>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDAD2] pt-4">
                <span className="font-mono text-xs font-medium text-[#334155]">
                  Track: {story.course}
                </span>
                <Link
                  href="/contact#register"
                  prefetch={true}
                  onClick={onClose}
                  className="btn-navy inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-semibold"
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
