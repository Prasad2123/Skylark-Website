"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/80 p-3 backdrop-blur-[2px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-player-modal-title"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-borderSoft bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-borderSoft px-5 py-4">
          <div>
            {subtitle && (
              <span className="text-[11px] font-bold uppercase tracking-wider text-coral">
                {subtitle}
              </span>
            )}
            <h2
              id="video-player-modal-title"
              className="font-heading text-base font-bold text-navy sm:text-lg"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="rounded-lg p-1.5 text-slate-body transition-colors hover:bg-cream hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video bg-navy">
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
            <p className="rounded-lg bg-navy/90 px-4 py-2 text-center text-xs text-cream shadow">
              Campus &amp; Workshop Preview · Place your walkthrough video at{" "}
              <code className="font-mono text-coral">{videoUrl}</code> in{" "}
              <code className="font-mono text-coral">/public</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
