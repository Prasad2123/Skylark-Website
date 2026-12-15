"use client";

import { useState } from "react";
import { Play } from "lucide-react";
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
        <div>
          <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
            07 / CAMPUS CLIPS
          </p>
          <h2
            id="video-showcase-heading"
            className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl"
          >
            Inside Skylark Classrooms &amp; Project Reviews
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#334155]">
            Watch short clips from our dry-run logic sessions, internship code
            audits, and mock interview panels in Nigdi.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {videos.map((video, idx) => (
            <Reveal key={video.id} delayMs={idx * 40}>
              <article className="group flex h-full flex-col overflow-hidden rounded-md border border-[#DDDAD2] bg-[#F9F8F5]">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Play ${video.title}`}
                  className="relative aspect-video w-full overflow-hidden border-b border-[#DDDAD2] bg-[#0A1628] text-left focus:outline-none"
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#0A1628]/25 transition-colors group-hover:bg-[#0A1628]/40">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-[#0F2040] text-white transition-colors group-hover:border-[#0A1628] group-hover:bg-[#B88928] group-hover:text-[#0A1628]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E731D]">
                    {video.category} | {video.duration}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-[#0D172A]">
                    {video.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#334155]">
                    {video.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-[#0F2040] hover:text-[#9E731D]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current text-[#B88928]" />
                    Watch Clip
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
            ? `${activeVideo.category} | ${activeVideo.duration}`
            : undefined
        }
        videoUrl={activeVideo?.videoUrl ?? "/intro-demo.mp4"}
        posterUrl={activeVideo?.thumbnailUrl}
      />
    </section>
  );
}
