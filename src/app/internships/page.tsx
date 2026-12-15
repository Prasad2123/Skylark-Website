import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CertificateShowcase } from "@/components/internships/CertificateShowcase";
import { DomainInternshipTabs } from "@/components/internships/DomainInternshipTabs";
import { EvaluationRubric } from "@/components/internships/EvaluationRubric";
import { InternshipFaqAccordion } from "@/components/internships/InternshipFaqAccordion";
import { SprintTimeline } from "@/components/internships/SprintTimeline";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "Internships & Verified Certification | Skylark Computer",
  description:
    "Domain-specific software internships in Web, Java/Spring Boot, Python & BI Analytics, Android, and MySQL CLI with mentor code reviews and verified certificates.",
};

export default function InternshipsPage() {
  return (
    <>
      {/* Section 1: Editorial Internships Header */}
      <section className="border-b border-[#DDDAD2] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                01 / DOMAIN INTERNSHIPS
              </p>
              <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0D172A] sm:text-4xl">
                Turn Classroom Learning Into Reviewed Software Projects
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#334155]">
                At Skylark Computer, training does not end with syntax quizzes.
                Every learner finishes a multi-week domain internship reviewed by
                faculty mentors before sitting for technical interviews.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact#register"
                  prefetch={true}
                  className="btn-navy inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold"
                >
                  <span>Apply for Upcoming Sprint</span>
                  <ArrowRight className="h-4 w-4 text-[#E5C36E]" />
                </Link>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="inline-flex items-center rounded-md border border-[#DDDAD2] bg-white px-5 py-3 text-sm font-semibold text-[#0F2040] transition-colors hover:border-[#B88928]"
                >
                  Explore Domain Tracks
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#DDDAD2] border-y border-[#DDDAD2] bg-[#F9F8F5] py-4 lg:col-span-5">
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0D172A]">
                  <AnimatedCounter target={1500} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Projects Completed
                </p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#9E731D]">
                  <AnimatedCounter target={5} />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Technical Domains
                </p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0D172A]">
                  <AnimatedCounter target={100} suffix="%" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Code-Reviewed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Domain Internship Explorer */}
      <DomainInternshipTabs />

      {/* Section 3: 4-Week Execution Workflow */}
      <SprintTimeline />

      {/* Section 4: Verified Certificate Specimen */}
      <CertificateShowcase />

      {/* Section 5: Evaluation Rubric */}
      <EvaluationRubric />

      {/* Section 6: Internship FAQs */}
      <InternshipFaqAccordion />
    </>
  );
}
