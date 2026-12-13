import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  FolderGit2,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { INTERNSHIP_TRACKS, INTERNSHIP_WORKFLOW } from "@/data/internships";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Internships & Certification | Skylark Computer",
  description:
    "Domain-specific internships in Web, Java/Spring, Python/Data Analytics, Android, and Database Systems with verified Skylark Computer certificates.",
};

const WORKFLOW_ICONS = [Code2, FolderGit2, MessageSquare, ShieldCheck];

export default function InternshipsPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1B32]">
                <Award className="h-3.5 w-3.5" />
                Included in Every Skylark Program
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#0B1B32] sm:text-4xl">
                Domain-Specific Internships &amp; Verified Certification
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Employers look for proof of execution, not just theory. Every
                student at Skylark Computer completes a guided domain internship
                across Web, Java/Spring, Python/Data Analytics, Android, or
                Database Systems — graduating with working projects and a
                verified internship certificate.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                href="/contact#register"
                prefetch={true}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-coral px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-coral-hover"
              >
                Apply for Internship Batch
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses"
                prefetch={true}
                className="inline-flex items-center justify-center rounded-xl border border-[#0B1B32] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1B32] transition-colors hover:bg-[#0B1B32] hover:text-white"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </section>

        {/* Step-by-Step Workflow */}
        <section className="mt-14" aria-labelledby="workflow-heading">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              4-Stage Applied Process
            </span>
            <h2
              id="workflow-heading"
              className="mt-1 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl"
            >
              How Your Skylark Internship Works
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {INTERNSHIP_WORKFLOW.map((step, index) => {
              const Icon = WORKFLOW_ICONS[index] ?? Code2;
              return (
                <Reveal key={step.stepNumber} delayMs={index * 60}>
                  <div className="relative flex h-full flex-col rounded-2xl border border-[#E5E0D8] bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0B1B32]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-heading text-2xl font-extrabold text-slate-200">
                        {step.stepNumber}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1B32]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Visual Mockup Card of the Skylark Internship Certificate */}
        <section
          className="mt-14 grid items-center gap-10 rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-10 lg:grid-cols-12"
          aria-labelledby="certificate-preview-heading"
        >
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Employer-Ready Credential
            </span>
            <h2
              id="certificate-preview-heading"
              className="font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl"
            >
              Verified Skylark Internship Certificate
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Upon completing your live project sprint, code reviews, and
              presentation evaluation, you receive an official Skylark Computer
              Domain Internship Certificate with a unique verification ID.
            </p>
            <ul className="space-y-2.5 pt-2">
              {[
                "Lists your exact technical stack & domain project title",
                "Signed by industry-exposed principal mentors",
                "Includes unique Certificate ID for recruiter verification",
                "Recognized across Pimpri-Chinchwad, Pune & MNC hiring drives",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#0B1B32]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1B32]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border-2 border-[#0B1B32] bg-cream p-2.5 shadow-sm transition-all duration-300 hover:shadow-lg sm:p-4">
              <div className="relative overflow-hidden rounded-xl border border-[#E5E0D8] bg-white p-5 sm:p-8">
                <div
                  className="absolute inset-x-0 top-0 h-2 bg-[#0B1B32]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E0D8] pb-5">
                  <div>
                    <p className="font-heading text-base font-extrabold tracking-tight text-[#0B1B32] sm:text-lg">
                      {SITE_INFO.name.toUpperCase()}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      Est. {SITE_INFO.establishedYear} · Pradhikaran, Nigdi, Pune
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-slate-100 px-3 py-1 text-[11px] font-bold text-[#0B1B32]">
                    <ShieldCheck className="h-4 w-4 text-[#0B1B32]" />
                    ID: SKL-INT-2026-0418
                  </div>
                </div>

                <div className="py-6 text-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
                    Certificate of Domain Internship
                  </p>
                  <p className="mt-3 text-xs text-slate-600">
                    This is proudly presented to
                  </p>
                  <p className="mt-1.5 font-heading text-2xl font-extrabold text-[#0B1B32] sm:text-3xl">
                    Aarav Deshmukh
                  </p>
                  <div className="mx-auto mt-2 h-0.5 w-40 bg-[#0B1B32]/25" />
                  <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-slate-600 sm:text-sm">
                    for successfully completing the{" "}
                    <span className="font-semibold text-[#0B1B32]">
                      Enterprise Java &amp; Spring Boot Domain Internship
                    </span>{" "}
                    with live RESTful API architecture, MySQL persistence, weekly
                    code reviews, and final capstone presentation.
                  </p>
                </div>

                <div className="grid grid-cols-1 items-center gap-4 border-t border-[#E5E0D8] pt-5 text-center text-xs sm:grid-cols-3 sm:items-end sm:text-left">
                  <div>
                    <p className="font-semibold text-[#0B1B32]">March 2026</p>
                    <p className="text-[11px] text-slate-500">Date of Issue</p>
                  </div>
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#0B1B32]/30 bg-slate-100 text-[#0B1B32]">
                      <Award className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-heading font-bold text-[#0B1B32]">
                      Principal Mentor
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Skylark Computer, Pune
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Domain-Specific Internship Tracks */}
        <section className="mt-14" aria-labelledby="tracks-heading">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              5 Core Domains
            </span>
            <h2
              id="tracks-heading"
              className="mt-1 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl"
            >
              Domain-Specific Internship Tracks
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select the track aligned with your target engineering or analytics
              role.
            </p>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INTERNSHIP_TRACKS.map((track, idx) => (
              <Reveal key={track.id} delayMs={(idx % 3) * 60}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-[#0B1B32]">
                        {track.domain}
                      </span>
                      <span className="text-xs font-medium text-slate-600">
                        {track.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1B32]">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      <span className="font-semibold text-[#0B1B32]">
                        Deliverable:{" "}
                      </span>
                      {track.deliverable}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {track.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#E5E0D8] bg-cream/60 px-2.5 py-1 text-xs font-medium text-[#0B1B32]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D8] pt-4">
                    <Link
                      href={`/courses/${track.courseSlug}`}
                      prefetch={true}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] hover:underline"
                    >
                      View Track Syllabus
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/contact?course=${track.courseSlug}#register`}
                      prefetch={true}
                      className="text-xs font-bold text-[#0B1B32] underline decoration-[#0B1B32]/30 underline-offset-4 hover:decoration-[#0B1B32]"
                    >
                      Enroll →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
