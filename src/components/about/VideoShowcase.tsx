"use client";

import { useState } from "react";
import { Film, Play } from "lucide-react";
import { VideoModal } from "@/components/modals/VideoModal";
import { Reveal } from "@/components/ui/Reveal";
import { ShowcaseVideo } from "@/data/about";

export function VideoShowcase({ videos }: { videos: ShowcaseVideo[] }) {
  const [activeVideo, setActiveVideo] = useState<ShowcaseVideo | null>(null);

  return (
    <section className="mt-16" aria-labelledby="video-showcase-heading">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Film className="h-4 w-4 text-[#0B1B32]" />
            Campus &amp; Workshop Gallery
          </span>
          <h2
            id="video-showcase-heading"
            className="mt-1 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl"
          >
            Inside Skylark Classrooms &amp; Workshops
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Preview our dry-run logic sessions, internship code reviews, and
            placement mock-interview labs in Nigdi, Pune.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {videos.map((video, idx) => (
          <Reveal key={video.id} delayMs={idx * 70}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg">
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`Play ${video.title}`}
                className="relative aspect-video w-full overflow-hidden bg-[#0B1B32] text-left focus:outline-none"
              >
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B32]/85 via-[#0B1B32]/25 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0B1B32]">
                  {video.category}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-[#0B1B32]/85 px-2.5 py-1 text-[11px] font-semibold text-cream">
                  {video.duration}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0B1B32] shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-base font-bold text-[#0B1B32]">
                  {video.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {video.description}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0B1B32] hover:underline"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Workshop Clip
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <VideoModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title ?? ""}
        subtitle={
          activeVideo
            ? `${activeVideo.category} · ${activeVideo.duration}`
            : undefined
        }
        videoUrl={activeVideo?.videoUrl ?? "/intro-demo.mp4"}
        posterUrl={activeVideo?.thumbnailUrl}
      />
    </section>
  );
}
