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
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0A1628]/80 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-player-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white shadow-[0_20px_44px_-12px_rgba(10,22,40,0.35)]"
          >
            <div className="flex items-center justify-between border-b border-[#DDDAD2] px-5 py-4">
              <div>
                {subtitle && (
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    {subtitle}
                  </p>
                )}
                <h2
                  id="video-player-modal-title"
                  className="font-heading text-base font-bold text-[#0D172A] sm:text-lg"
                >
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="rounded p-1.5 text-[#64748B] transition-colors hover:bg-[#F1EFEA] hover:text-[#0D172A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-[#0A1628]">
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
            </div>
            <div className="border-t border-[#DDDAD2] bg-[#F9F8F5] px-5 py-2.5 text-xs text-[#64748B]">
              Campus &amp; Workshop Preview | File path:{" "}
              <code className="font-mono text-[#0D172A]">{videoUrl}</code>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
