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
    "Domain-specific live software internships in Web, Java/Spring Boot, Python & BI Analytics, Android, and MySQL CLI with mentor code reviews and verified certificates.",
};

export default function InternshipsPage() {
  return (
    <>
      {/* Section 1: Internships Hero & Live Project Metrics */}
      <section className="relative overflow-hidden border-b border-[#E3E0D8] bg-white py-12 sm:py-16">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                APPLIED DOMAIN INTERNSHIPS // CERTIFICATION
              </span>
              <h1 className="mt-2 font-heading text-3xl font-extrabold leading-[1.12] text-[#0A162E] sm:text-4xl">
                Turn Course Knowledge Into Audited Production Projects
              </h1>
              <p className="mt-3 max-w-2xl text-base text-[#3D4B63]">
                At Skylark Computer, training never stops at textbook examples.
                Every learner completes a guided domain internship graded by
                practitioners before stepping into MNC interviews.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact#register"
                  prefetch={true}
                  className="btn-navy btn-gold-sheen group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <span>Apply for Upcoming Sprint</span>
                  <ArrowRight className="h-4 w-4 text-[#E8C872] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="inline-flex items-center rounded-xl border border-[#0C1B3A]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0C1B3A] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
                >
                  Explore Domain Tracks
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-5">
              <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#0C1B3A]">
                  <AnimatedCounter target={1500} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Live Projects Delivered
                </p>
              </div>
              <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#7D5B14]">
                  <AnimatedCounter target={5} />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Core Tech Domains
                </p>
              </div>
              <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#0C1B3A]">
                  <AnimatedCounter target={100} suffix="%" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Mentor Code-Reviewed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Domain Internship Explorer */}
      <DomainInternshipTabs />

      {/* Section 3: 4-Sprint Execution Workflow */}
      <SprintTimeline />

      {/* Section 4: Crown Jewel 3D-Hover Verified Certificate Showcase */}
      <CertificateShowcase />

      {/* Section 5: Evaluation Rubric & Mentor Grading Criteria */}
      <EvaluationRubric />

      {/* Section 6: Internship Program FAQs */}
      <InternshipFaqAccordion />
    </>
  );
}
