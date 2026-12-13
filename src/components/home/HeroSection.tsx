"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, Building2, Play, Users } from "lucide-react";
import { VideoModal } from "@/components/modals/VideoModal";

const CYCLING_PHRASES = [
  "Top MNC Placements",
  "Live Domain Internships",
  "Real-World Coding",
];

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % CYCLING_PHRASES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[#E5E0D8] bg-cream lg:flex lg:min-h-[calc(100vh-76px)] lg:items-center">
      {/* Subtle Geometric Architectural Accents */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0B1B32]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-slate-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-8 lg:pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Compact Above-the-Fold Hero Typography */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <p className="animate-hero-enter font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-slate-600 sm:text-xs sm:tracking-[0.18em]">
              Established 2007 · Pradhikaran, Nigdi, Pune
            </p>

            <h1
              style={{ animationDelay: "60ms" }}
              className="animate-hero-enter font-display text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#0B1B32] sm:text-5xl lg:text-[54px] lg:leading-[1.06] xl:text-[60px]"
            >
              We Build{" "}
              <span className="text-coral">Industry-Ready</span>{" "}
              Engineers with Real Skills.
            </h1>

            {/* Crisp High-Contrast Phrase Switcher */}
            <div
              style={{ animationDelay: "120ms" }}
              className="animate-hero-enter flex flex-wrap items-center gap-2.5 text-sm font-semibold text-[#0B1B32] sm:text-base"
            >
              <span className="font-medium text-slate-600">Built for</span>
              <span className="inline-flex h-8 items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100 px-3.5 shadow-sm">
                <span
                  key={phraseIndex}
                  className="animate-phrase-in font-display font-bold text-[#0B1B32]"
                >
                  {CYCLING_PHRASES[phraseIndex]}
                </span>
              </span>
            </div>

            <p
              style={{ animationDelay: "180ms" }}
              className="animate-hero-enter max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Practical engineering mastery since 2007 through industry-exposed
              trainers, hands-on coding labs, communication coaching, and
              verified domain internships for MNC careers.
            </p>

            <div
              style={{ animationDelay: "240ms" }}
              className="animate-hero-enter flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Link
                href="#course-explorer"
                className="inline-flex w-full items-center justify-center rounded-xl bg-coral px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral-hover hover:shadow-md active:scale-[0.98] sm:w-auto"
              >
                Explore Courses
              </Link>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0B1B32] bg-white px-5 py-3 text-sm font-semibold text-[#0B1B32] transition-all duration-200 hover:bg-[#0B1B32] hover:text-white active:scale-[0.98] sm:w-auto"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Intro Video
              </button>
            </div>
          </div>

          {/* Right Column: Top-Aligned Video Preview Box */}
          <div
            style={{ animationDelay: "100ms" }}
            className="animate-hero-enter min-w-0 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#0B1B32] shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="relative min-h-[240px] w-full overflow-hidden sm:min-h-[340px] lg:min-h-[370px]">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Skylark Computer students collaborating in a coding lab"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B32]/90 via-[#0B1B32]/35 to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play Skylark Computer Intro Demo Video"
                  className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-white focus:outline-none"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0B1B32] shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-7 w-7 fill-current" />
                  </span>
                  <span className="rounded-full border border-white/20 bg-[#0B1B32]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-cream backdrop-blur-sm">
                    Watch Campus &amp; Lab Walkthrough (2:15)
                  </span>
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3.5 sm:px-5">
                <div>
                  <p className="font-heading text-sm font-bold text-[#0B1B32]">
                    Industry-Exposed Trainers
                  </p>
                  <p className="text-xs text-slate-600">
                    Live code reviews, dry-runs &amp; project mentoring
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  Pune Campus
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Horizontal Stats Bar Fitting Comfortably Above the Fold */}
        <div
          style={{ animationDelay: "280ms" }}
          className="animate-hero-enter mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-[#E5E0D8] bg-white px-5 py-3 shadow-sm sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E5E0D8]"
        >
          <div className="flex items-center gap-3 sm:pr-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0B1B32]">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#0B1B32] sm:text-base">
                Est. 2007
              </p>
              <p className="text-xs text-slate-600">19+ Years Legacy</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:px-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0B1B32]">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#0B1B32] sm:text-base">
                10,000+ Trained
              </p>
              <p className="text-xs text-slate-600">Mentored Graduates</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:pl-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0B1B32]">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#0B1B32] sm:text-base">
                Top MNCs
              </p>
              <p className="text-xs text-slate-600">
                TCS, Infosys, Capgemini &amp; More
              </p>
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="Skylark Computer — Inside Our Training & Placement Lab"
        subtitle="Established 2007 · Pradhikaran, Nigdi, Pune"
        videoUrl="/intro-demo.mp4"
        posterUrl="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80"
      />
    </section>
  );
}
