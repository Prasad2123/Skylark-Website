"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Building2, CheckCircle2, Play, Users } from "lucide-react";
import { VideoModal } from "@/components/modals/VideoModal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

const CYCLING_PHRASES = [
  "Top MNC Placements",
  "Live Domain Internships",
  "Production-Grade Coding",
  "Communication Mastery",
];

const HEADLINE_WORDS_BEFORE = ["We", "Build"];
const HEADLINE_WORDS_AFTER = ["Engineers", "with", "Real", "Skills."];

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % CYCLING_PHRASES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: LUXURY_EASE },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#E3E0D8] bg-[#F8F7F4] lg:flex lg:min-h-[calc(100vh-76px)] lg:items-center">
      {/* Whisper-Soft Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
        aria-hidden="true"
      />
      {/* Subtle Navy & Champagne Gold Ambient Spotlight Behind Video Card */}
      <div
        className="pointer-events-none absolute right-[6%] top-12 h-96 w-96 rounded-full bg-[#0C1B3A]/10 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-[18%] h-72 w-72 rounded-full bg-[#C89B3C]/15 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-8 lg:pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Kinetic Masked Headline & Rotating Career Pill */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0C1B3A] shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                ADMISSIONS OPEN · EST. 2007 · NIGDI, PUNE
              </span>
            </motion.div>

            {/* Kinetic Word-by-Word Masked Headline */}
            <h1 className="font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A162E] sm:text-5xl lg:text-[52px] lg:leading-[1.06] xl:text-[58px]">
              {HEADLINE_WORDS_BEFORE.map((word, idx) => (
                <span
                  key={word}
                  className="mr-[0.26em] inline-block overflow-hidden align-bottom"
                >
                  <motion.span
                    initial={prefersReduced ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.06,
                      ease: LUXURY_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}

              {/* Focal Metallic Gold Gradient Word + Animated Gold SVG Underline */}
              <span className="relative mr-[0.26em] inline-block">
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={prefersReduced ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.56,
                      delay: 0.14,
                      ease: LUXURY_EASE,
                    }}
                    className="inline-block bg-gradient-to-r from-[#B68728] via-[#D8AC4B] to-[#9E721D] bg-clip-text text-transparent"
                  >
                    Industry-Ready
                  </motion.span>
                </span>
                <svg
                  viewBox="0 0 280 14"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 10.5C75 3.5 190 2.5 277 8.5"
                    stroke="#C89B3C"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.42,
                      ease: LUXURY_EASE,
                    }}
                  />
                </svg>
              </span>

              {HEADLINE_WORDS_AFTER.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.26em] inline-block overflow-hidden align-bottom last:mr-0"
                >
                  <motion.span
                    initial={prefersReduced ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.52,
                      delay: 0.22 + idx * 0.05,
                      ease: LUXURY_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* High-Contrast Navy-and-Gold Rotating Career Ticker Pill */}
            <motion.div
              {...fadeUp(0.28)}
              className="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-[#0A162E] sm:text-base"
            >
              <span className="font-medium text-[#3D4B63]">Built for</span>
              <span className="inline-flex h-8 items-center gap-2 overflow-hidden rounded-lg border border-[#E9D7AD] bg-[#FBF6E9] px-3.5 shadow-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#C89B3C]" />
                <span
                  key={phraseIndex}
                  className="animate-phrase-in font-heading font-bold text-[#0C1B3A]"
                >
                  {CYCLING_PHRASES[phraseIndex]}
                </span>
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.34)}
              className="max-w-xl text-base leading-relaxed text-[#3D4B63] sm:text-lg"
            >
              Practical software engineering mastery since 2007 through
              industry-exposed mentors, daily coding labs, communication
              coaching, and verified domain internships.
            </motion.p>

            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Link
                href="#course-explorer"
                className="btn-navy btn-gold-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold sm:w-auto"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4 text-[#E8C872] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0C1B3A]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0C1B3A] shadow-card transition-all duration-200 hover:border-[#C89B3C] hover:bg-[#FBF6E9] active:scale-[0.97] sm:w-auto"
              >
                <Play className="h-4 w-4 fill-current text-[#C89B3C]" />
                <span>Watch Intro Video</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Deep Sovereign Navy Video Showcase Bezel with 1px Gold Trim */}
          <motion.div {...fadeUp(0.16)} className="min-w-0 lg:col-span-6">
            <div className="relative rounded-2xl border border-[#C89B3C]/45 bg-[#0C1B3A] p-2.5 shadow-[0_26px_60px_-14px_rgba(6,14,31,0.34)]">
              {/* Sovereign Window Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-3 pb-2.5 pt-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E8C872]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  CAMPUS &amp; LAB TOUR · 02:15
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#E8C872]">
                  SKYLARK.LAB
                </span>
              </div>

              <div className="relative mt-2 min-h-[240px] w-full overflow-hidden rounded-xl border border-[#C89B3C]/20 bg-[#060E1F] sm:min-h-[320px] lg:min-h-[350px]">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Skylark Computer students collaborating in a coding lab"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#060E1F]/90 via-[#060E1F]/30 to-transparent"
                  aria-hidden="true"
                />

                {/* Glowing Brushed Gold Play Button with Ripple Rings */}
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play Skylark Computer Intro Demo Video"
                  className="group absolute inset-0 flex items-center justify-center focus:outline-none"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#E8C872]/80 bg-gradient-to-br from-[#DFB85C] via-[#C89B3C] to-[#A67B22] text-[#060E1F] shadow-[0_12px_32px_rgba(200,155,60,0.55)] transition-transform duration-300 group-hover:scale-110">
                    <span
                      className="absolute -inset-2 animate-ping rounded-full border border-[#E8C872]/60"
                      style={{ animationDuration: "2.4s" }}
                      aria-hidden="true"
                    />
                    <span
                      className="absolute -inset-4 animate-pulse rounded-full border border-[#C89B3C]/40"
                      aria-hidden="true"
                    />
                    <Play className="relative ml-0.5 h-7 w-7 fill-current" />
                  </span>
                </button>

                {/* Floating Glassmorphic Counter Card */}
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C89B3C]/30 bg-[#060E1F]/85 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="font-mono text-sm font-bold text-[#E8C872] sm:text-base">
                      <AnimatedCounter target={10000} suffix="+" /> Engineers
                      Trained
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Live code reviews, dry-runs &amp; domain internships
                    </p>
                  </div>
                  <span className="rounded-md border border-[#C89B3C]/40 bg-[#0C1B3A] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E8C872]">
                    NIGDI, PUNE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Trust Stats Bar */}
        <motion.div
          {...fadeUp(0.42)}
          className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-[#E3E0D8] bg-white px-5 py-3.5 shadow-card lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E3E0D8]"
        >
          <div className="flex items-center gap-3 lg:pr-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-[#0A162E] sm:text-base">
                <AnimatedCounter target={10000} suffix="+" />
              </p>
              <p className="text-xs text-[#64748B]">Candidates Trained</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#0C1B3A]">
              <Award className="h-4 w-4 text-[#C89B3C]" />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-[#0A162E] sm:text-base">
                <AnimatedCounter target={19} suffix="+ Yrs" />
              </p>
              <p className="text-xs text-[#64748B]">Legacy (Est. 2007)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-[#0A162E] sm:text-base">
                <AnimatedCounter target={50} suffix="+" />
              </p>
              <p className="text-xs text-[#64748B]">MNC Partners</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:pl-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-[#0A162E] sm:text-base">
                <AnimatedCounter target={100} suffix="%" />
              </p>
              <p className="text-xs text-[#64748B]">Practical Lab Focus</p>
            </div>
          </div>
        </motion.div>
      </div>

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="Skylark Computer — Inside Our Training & Placement Lab"
        subtitle="EST. 2007 // PRADHIKARAN, NIGDI, PUNE"
        videoUrl="/intro-demo.mp4"
        posterUrl="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80"
      />
    </section>
  );
}
