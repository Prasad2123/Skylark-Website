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
    "Established in 2007 in Pradhikaran, Nigdi, Pune. Learn about Skylark Computer's mission, vision, objectives, teaching philosophy, labs, and industry-exposed trainers.",
};

export default function AboutPage() {
  return (
    <>
      {/* Section 1: Institutional Heritage Hero */}
      <section className="relative overflow-hidden border-b border-[#E3E0D8] bg-white py-12 sm:py-16">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              EST. 2007 · PRADHIKARAN, NIGDI, PUNE
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold leading-[1.12] text-[#0A162E] sm:text-4xl">
              Nineteen Years of Building Real Engineers From the Ground Up
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#3D4B63]">
              Founded in 2007 in Pradhikaran, Nigdi, Skylark Computer has trained
              more than 10,000 students and working professionals across Pimpri-
              Chinchwad and Pune — turning uncertain beginners into confident
              software developers, BI analysts, and team leads.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact#register"
                prefetch={true}
                className="btn-navy btn-gold-sheen group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <span>Visit Our Nigdi Campus</span>
                <ArrowRight className="h-4 w-4 text-[#E8C872] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/courses"
                prefetch={true}
                className="inline-flex items-center rounded-xl border border-[#0C1B3A]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0C1B3A] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
              >
                View Curriculum
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
              <p className="font-mono text-2xl font-extrabold text-[#0C1B3A]">
                <AnimatedCounter target={2007} useCommas={false} />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">Year Founded</p>
            </div>
            <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
              <p className="font-mono text-2xl font-extrabold text-[#7D5B14]">
                <AnimatedCounter target={10000} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">Alumni Network</p>
            </div>
            <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
              <p className="font-mono text-2xl font-extrabold text-[#0C1B3A]">
                <AnimatedCounter target={100} suffix="%" />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Practical Skill Focus
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Dedicated Mission, Vision & 6-Point Core Objectives */}
      <MissionVisionObjectives />

      {/* Section 3: Journey Timeline (2007 – Present) */}
      <HistoryTimeline />

      {/* Section 4: 4-Pillar Teaching Philosophy */}
      <TeachingPhilosophy />

      {/* Section 5: Industry-Exposed Trainers & Mentors Grid */}
      <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                FACULTY &amp; ENGINEERING MENTORS
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
                Industry-Exposed Trainers Dedicated to Your Growth
              </h2>
              <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
                Learn directly from practitioners who review production code,
                architect real databases, and guide students patiently through
                doubts.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINERS.map((trainer, idx) => (
              <Reveal key={trainer.id} delayMs={idx * 60}>
                <article className="card-editorial group flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EFEA]">
                    <img
                      src={trainer.photoUrl}
                      alt={trainer.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full border border-[#C89B3C]/45 bg-[#0C1B3A]/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#E8C872] backdrop-blur-md">
                      {trainer.experience}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-[#0A162E]">
                      {trainer.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#0C1B3A]">
                      {trainer.role}
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-medium text-[#7D5B14]">
                      {trainer.specialization}
                    </p>
                    <p className="mt-3 flex-1 text-xs leading-relaxed text-[#3D4B63]">
                      {trainer.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Campus Labs & Learning Infrastructure */}
      <CampusFacilities />

      {/* Section 7: Campus & Classroom Video Gallery */}
      <VideoShowcase videos={SHOWCASE_VIDEOS} />
    </>
  );
}
