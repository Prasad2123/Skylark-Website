"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { VideoModal } from "@/components/modals/VideoModal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F9F8F5]">
      <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & Grounded Introduction */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              PRADHIKARAN, NIGDI, PUNE · EST. 2007
            </p>

            <h1 className="font-heading text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0D172A] sm:text-5xl lg:text-[50px]">
              Practical Software Training Built on Logic, Code &amp; Clarity.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Since 2007, Skylark Computer has trained students and working
              graduates in C++, Java with Spring Boot, Python and BI analytics,
              React, Angular, Android, and MySQL CLI, paired with weekly
              communication practice and guided domain internships.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="#course-explorer"
                className="btn-navy inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold sm:w-auto"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4 text-[#E5C36E]" />
              </Link>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#DDDAD2] bg-white px-5 py-3 text-sm font-semibold text-[#0F2040] transition-colors duration-150 hover:border-[#B88928] sm:w-auto"
              >
                <Play className="h-4 w-4 fill-current text-[#B88928]" />
                <span>Watch Classroom Tour</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Editorial Media Frame */}
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-md border border-[#DDDAD2] bg-white p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1628]">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Skylark Computer students practicing programming in the Nigdi lab"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play Skylark Computer classroom walkthrough video"
                  className="group absolute inset-0 flex items-center justify-center bg-[#0A1628]/20 transition-colors duration-150 hover:bg-[#0A1628]/35 focus:outline-none"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white bg-[#0F2040] text-white transition-colors duration-150 group-hover:border-[#0A1628] group-hover:bg-[#B88928] group-hover:text-[#0A1628]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDDAD2] bg-white px-3 py-2.5 text-xs">
                <span className="font-medium text-[#0D172A]">
                  Inside our Nigdi Coding Lab &amp; Dry-Run Sessions
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">
                  02:15 | Sector-26, Pradhikaran
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Architectural Ledger Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="p-4 sm:px-6 sm:py-5">
            <p className="font-mono text-xl font-bold text-[#0D172A] sm:text-2xl">
              <AnimatedCounter target={10000} suffix="+" />
            </p>
            <p className="mt-1 text-xs text-[#64748B]">Students Trained</p>
          </div>
          <div className="border-l border-[#DDDAD2] p-4 sm:px-6 sm:py-5 lg:border-l-0">
            <p className="font-mono text-xl font-bold text-[#0D172A] sm:text-2xl">
              <AnimatedCounter target={2007} useCommas={false} />
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Founded in Nigdi, Pune
            </p>
          </div>
          <div className="p-4 sm:px-6 sm:py-5">
            <p className="font-mono text-xl font-bold text-[#0D172A] sm:text-2xl">
              <AnimatedCounter target={50} suffix="+" />
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Hiring &amp; Placement Partners
            </p>
          </div>
          <div className="border-l border-[#DDDAD2] p-4 sm:px-6 sm:py-5 lg:border-l-0">
            <p className="font-mono text-xl font-bold text-[#9E731D] sm:text-2xl">
              <AnimatedCounter target={80} suffix="%" />
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Hands-On Lab Practice
            </p>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="Skylark Computer: Inside Our Training & Placement Lab"
        subtitle="EST. 2007 | PRADHIKARAN, NIGDI, PUNE"
        videoUrl="/intro-demo.mp4"
        posterUrl="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80"
      />
    </section>
  );
}
