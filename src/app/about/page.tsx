import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CampusFacilities } from "@/components/about/CampusFacilities";
import { HistoryTimeline } from "@/components/about/HistoryTimeline";
import { MissionVisionObjectives } from "@/components/about/MissionVisionObjectives";
import { TeachingPhilosophy } from "@/components/about/TeachingPhilosophy";
import { VideoShowcase } from "@/components/about/VideoShowcase";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SHOWCASE_VIDEOS, TRAINERS } from "@/data/aboutData";

export const metadata: Metadata = {
  title: "About Us | Skylark Computer",
  description:
    "Established in 2007 in Pradhikaran, Nigdi, Pune. Learn about Skylark Computer's mission, vision, objectives, teaching methods, campus labs, and faculty.",
};

export default function AboutPage() {
  return (
    <>
      {/* Section 1: Institutional Heritage Header */}
      <section className="border-b border-[#DDDAD2] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                EST. 2007 · PRADHIKARAN, NIGDI, PUNE
              </p>
              <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0D172A] sm:text-4xl">
                Nineteen Years of Teaching Practical Coding in Nigdi
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#334155]">
                Started in 2007 in Sector-26, Pradhikaran, Skylark Computer has
                trained over 10,000 students and working graduates across
                Pimpri-Chinchwad and Pune, turning uncertain beginners into
                dependable developers and BI analysts.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact#register"
                  prefetch={true}
                  className="btn-navy inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold"
                >
                  <span>Visit Our Nigdi Campus</span>
                  <ArrowRight className="h-4 w-4 text-[#E5C36E]" />
                </Link>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="inline-flex items-center rounded-md border border-[#DDDAD2] bg-white px-5 py-3 text-sm font-semibold text-[#0F2040] transition-colors hover:border-[#B88928]"
                >
                  View Curriculum
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#DDDAD2] border-y border-[#DDDAD2] bg-[#F9F8F5] py-4 lg:col-span-5">
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0D172A]">
                  <AnimatedCounter target={2007} useCommas={false} />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Year Founded</p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#9E731D]">
                  <AnimatedCounter target={10000} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Students Trained</p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0D172A]">
                  <AnimatedCounter target={100} suffix="%" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Practical Lab Focus
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Authoritative Split Mission, Vision & 6 Core Objectives */}
      <MissionVisionObjectives />

      {/* Section 3: Typographic Timeline (2007 - Present) */}
      <HistoryTimeline />

      {/* Section 4: 4-Pillar Teaching Philosophy */}
      <TeachingPhilosophy />

      {/* Section 5: Faculty & Trainers */}
      <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                05 / FACULTY &amp; MENTORS
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Faculty With Production Experience
              </h2>
              <p className="mt-2 text-sm text-[#334155] sm:text-base">
                Learn from instructors who have built real software systems,
                debugged databases, and coached hundreds of Pune hiring panels.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINERS.map((trainer, idx) => (
              <Reveal key={trainer.id} delayMs={idx * 40}>
                <article className="flex h-full flex-col overflow-hidden rounded-md border border-[#DDDAD2] bg-[#F9F8F5]">
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DDDAD2] bg-[#F1EFEA]">
                    <img
                      src={trainer.photoUrl}
                      alt={trainer.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                      {trainer.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#0F2040]">
                      {trainer.role}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#9E731D]">
                      {trainer.experience}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[#64748B]">
                      {trainer.specialization}
                    </p>
                    <p className="mt-3 flex-1 text-xs leading-relaxed text-[#334155]">
                      {trainer.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Campus Coding Labs & Facilities */}
      <CampusFacilities />

      {/* Section 7: Classroom Walkthrough Video Gallery */}
      <VideoShowcase videos={SHOWCASE_VIDEOS} />
    </>
  );
}
