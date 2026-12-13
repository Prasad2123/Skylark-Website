"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  videoUrl: string;
  posterUrl?: string;
}

export function VideoModal({
  isOpen,
  onClose,
  title,
  subtitle,
  videoUrl,
  posterUrl,
}: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#060E1F]/75 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-player-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C89B3C]/30 bg-white shadow-2xl"
          >
            <div
              className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between border-b border-[#E3E0D8] px-5 py-4">
              <div>
                {subtitle && (
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                    {subtitle}
                  </span>
                )}
                <h2
                  id="video-player-modal-title"
                  className="font-heading text-base font-bold text-[#0A162E] sm:text-lg"
                >
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#0A162E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-[#060E1F]">
              <video
                key={videoUrl}
                controls
                autoPlay
                muted
                playsInline
                poster={posterUrl}
                className="h-full w-full object-cover"
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-x-0 bottom-12 flex justify-center px-4">
                <p className="rounded-lg border border-[#C89B3C]/30 bg-[#060E1F]/90 px-4 py-2 text-center text-xs text-slate-100 shadow backdrop-blur-md">
                  Campus &amp; Workshop Preview · Place walkthrough video at{" "}
                  <code className="font-mono text-[#E8C872]">{videoUrl}</code>{" "}
                  in <code className="font-mono text-[#E8C872]">/public</code>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
