import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Building2,
  MapPin,
  Quote,
  Users,
} from "lucide-react";
import { VideoShowcase } from "@/components/about/VideoShowcase";
import { Reveal } from "@/components/ui/Reveal";
import { SHOWCASE_VIDEOS, TRAINERS } from "@/data/about";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us | Skylark Computer",
  description:
    "Established in 2007 in Pradhikaran, Nigdi, Pune. Meet Skylark Computer's industry-exposed trainers, mission, and classroom showcase.",
};

export default function AboutPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story of Skylark Computer */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1B32]">
              Established {SITE_INFO.establishedYear} · Nigdi, Pune
            </span>
            <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-[#0B1B32] sm:text-4xl">
              Nearly Two Decades of Building Real Tech Confidence in Pune
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Founded in {SITE_INFO.establishedYear} in Pradhikaran, Nigdi,
              Pune,{" "}
              <span className="font-semibold text-[#0B1B32]">
                Skylark Computer
              </span>{" "}
              began with a focused classroom mission: bridge the gap between
              college theory and production software expectations through logic
              clarity, clean coding discipline, and personal mentorship.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Over the past 19+ years, more than{" "}
              <span className="font-semibold text-[#0B1B32]">
                {SITE_INFO.studentsTrained} students and career switchers
              </span>{" "}
              have upgraded their technical depth, built real domain projects,
              and stepped into engineering and analytics roles across
              India&apos;s top MNCs.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/courses"
                prefetch={true}
                className="rounded-xl bg-coral px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-coral-hover"
              >
                Explore Programs
              </Link>
              <Link
                href="/contact#register"
                prefetch={true}
                className="rounded-xl border-2 border-[#0B1B32] bg-white px-6 py-3 text-sm font-semibold text-[#0B1B32] transition-colors hover:bg-[#0B1B32] hover:text-white"
              >
                Visit Pune Campus
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80"
                alt="Industry-exposed instructor mentoring students at Skylark Computer"
                className="h-72 w-full object-cover"
              />
              <div className="p-6">
                <p className="flex items-center gap-1.5 font-heading text-base font-bold text-[#0B1B32]">
                  <MapPin className="h-4 w-4 text-[#0B1B32]" />
                  Pradhikaran, Nigdi Campus
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {SITE_INFO.address}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Statement Banner */}
        <section
          className="mt-14 rounded-2xl border border-[#E5E0D8] bg-[#0B1B32] px-5 py-8 text-center sm:px-12 sm:py-12"
          aria-labelledby="mission-heading"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
            Our Guiding Mission
          </span>
          <blockquote
            id="mission-heading"
            className="mx-auto mt-4 max-w-4xl font-heading text-lg font-bold leading-snug text-white sm:text-3xl"
          >
            <Quote className="mx-auto mb-3 h-7 w-7 text-slate-300" />
            &ldquo;We do not only train candidates, we develop skills and
            upgrade you 100% from where you are.&rdquo;
          </blockquote>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-cream/80">
            Whether you are writing your first loop or preparing for enterprise
            Java and analytics interviews, every batch meets you at your current
            level and builds upward systematically.
          </p>
        </section>

        {/* Core Pillars */}
        <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Award,
              title: "Since 2007",
              text: "Consistent academic and placement track record in Pimpri-Chinchwad & Pune.",
            },
            {
              icon: Users,
              title: "10,000+ Trained",
              text: "Graduates placed across leading IT services and product companies.",
            },
            {
              icon: BookOpen,
              title: "Industry Trainers",
              text: "Mentors who bring production architecture and live code reviews to class.",
            },
            {
              icon: Building2,
              title: "MNC Readiness",
              text: "Technical depth paired with communication skills and domain internships.",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 60}>
                <div className="h-full rounded-2xl border border-[#E5E0D8] bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg">
                  <Icon className="h-6 w-6 text-[#0B1B32]" />
                  <h2 className="mt-4 font-heading text-lg font-bold text-[#0B1B32]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </section>

        {/* Industry-Exposed Trainers Section */}
        <section className="mt-16" aria-labelledby="trainers-heading">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Mentorship Team
            </span>
            <h2
              id="trainers-heading"
              className="mt-1 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl"
            >
              Industry-Exposed Trainers
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Learn directly from practitioners and senior educators who guide
              dry-runs, architecture reviews, and interview preparation.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINERS.map((trainer, idx) => (
              <Reveal key={trainer.id} delayMs={idx * 60}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg">
                  <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                    <img
                      src={trainer.photoUrl}
                      alt={trainer.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#0B1B32]/90 px-3 py-1 text-[11px] font-semibold text-cream">
                      {trainer.experience}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-[#0B1B32]">
                      {trainer.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-700">
                      {trainer.role}
                    </p>
                    <p className="mt-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-[#0B1B32]">
                      {trainer.specialization}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {trainer.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Video Showcase Module */}
        <VideoShowcase videos={SHOWCASE_VIDEOS} />
      </div>
    </div>
  );
}
