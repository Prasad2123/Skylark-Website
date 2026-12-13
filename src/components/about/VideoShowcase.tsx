"use client";

import { useState } from "react";
import { Film, Play } from "lucide-react";
import { VideoModal } from "@/components/modals/VideoModal";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ShowcaseVideo } from "@/data/aboutData";

export function VideoShowcase({ videos }: { videos: ShowcaseVideo[] }) {
  const [activeVideo, setActiveVideo] = useState<ShowcaseVideo | null>(null);

  return (
    <section
      className="bg-white py-16 sm:py-20"
      aria-labelledby="video-showcase-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              <Film className="h-4 w-4 text-[#C89B3C]" />
              CAMPUS &amp; WORKSHOP GALLERY
            </span>
            <h2
              id="video-showcase-heading"
              className="mt-1 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl"
            >
              Inside Skylark Classrooms &amp; Workshops
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D4B63]">
              Preview our dry-run logic sessions, internship code reviews, and
              placement mock-interview labs in Nigdi, Pune.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {videos.map((video, idx) => (
            <Reveal key={video.id} delayMs={idx * 70}>
              <article className="card-editorial group flex h-full flex-col overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Play ${video.title}`}
                  className="relative aspect-video w-full overflow-hidden bg-[#060E1F] text-left focus:outline-none"
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#060E1F]/85 via-[#060E1F]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-[#C89B3C]/45 bg-[#0C1B3A]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-[#E8C872] backdrop-blur-md">
                    {video.category}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#060E1F]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                    {video.duration}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8C872]/80 bg-gradient-to-br from-[#DFB85C] via-[#C89B3C] to-[#A67B22] text-[#060E1F] shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-base font-bold text-[#0A162E] transition-colors group-hover:text-[#0C1B3A]">
                    {video.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3D4B63]">
                    {video.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-[#0C1B3A] hover:text-[#A97E24]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current text-[#C89B3C]" />
                    Watch Workshop Clip
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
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
