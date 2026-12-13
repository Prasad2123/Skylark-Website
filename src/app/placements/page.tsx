import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Building2, TrendingUp, Users } from "lucide-react";
import { CompanyLogoMarquee } from "@/components/CompanyLogoMarquee";
import { AlumniPanel } from "@/components/placements/AlumniPanel";
import { PlacementReviewsGrid } from "@/components/placements/PlacementReviewsGrid";
import { alumni } from "@/data/alumni";
import { reviews } from "@/data/reviews";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Placements & Alumni | Skylark Computer",
  description:
    "Explore Skylark Computer placement outcomes, 10,000+ students trained, MNC hiring partners, interactive alumni mentorship panel, and verified reviews.",
};

export default function PlacementsPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Placement Main Hero Card — Unified with Internships Main Card Surface */}
        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="min-w-0 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1B32]">
                <Award className="h-3.5 w-3.5" />
                Placement &amp; Alumni Outcomes
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#0B1B32] sm:text-4xl">
                {SITE_INFO.studentsTrained} Candidates Trained &amp; Placed in
                Leading MNCs
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Since 2007, Skylark Computer has combined hands-on engineering
                labs, communication coaching, and domain internships so
                students enter technical and HR rounds ready to deliver from day
                one.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact#register"
                  prefetch={true}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-coral px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98]"
                >
                  Book Career Counseling
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="inline-flex items-center justify-center rounded-xl border border-[#0B1B32] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1B32] transition-all duration-200 hover:bg-[#0B1B32] hover:text-white active:scale-[0.98]"
                >
                  Explore Courses
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:w-72 lg:grid-cols-1">
              <div className="flex items-center gap-3.5 rounded-xl border border-[#E5E0D8] bg-cream px-4 py-3.5">
                <Users className="h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <p className="font-heading text-lg font-bold text-[#0B1B32]">
                    {SITE_INFO.studentsTrained}
                  </p>
                  <p className="text-xs text-slate-600">Students Trained</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 rounded-xl border border-[#E5E0D8] bg-cream px-4 py-3.5">
                <Award className="h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <p className="font-heading text-lg font-bold text-[#0B1B32]">
                    Since 2007
                  </p>
                  <p className="text-xs text-slate-600">Nigdi, Pune Legacy</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 rounded-xl border border-[#E5E0D8] bg-cream px-4 py-3.5">
                <TrendingUp className="h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <p className="font-heading text-lg font-bold text-[#0B1B32]">
                    Career-Ready
                  </p>
                  <p className="text-xs text-slate-600">
                    Tech + Soft Skills + Internship
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Top MNC Hiring Partners Auto-Scrolling SVG Marquee */}
          <div className="mt-8 border-t border-[#E5E0D8] pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1B32]">
                <Building2 className="h-4 w-4 text-slate-600" />
                Top MNC Hiring Partners
              </span>
              <span className="text-xs font-medium text-slate-600">
                Hover over any logo to pause
              </span>
            </div>
            <div className="mt-3">
              <CompanyLogoMarquee fadeBgClass="from-white" />
            </div>
          </div>
        </section>

        {/* Interactive Meet Our Alumni Panel */}
        <AlumniPanel alumniList={alumni} />

        {/* Verified Student Reviews */}
        <section className="mt-16" aria-labelledby="student-reviews-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Graduate Voices
              </span>
              <h2
                id="student-reviews-heading"
                className="mt-1 font-heading text-2xl font-bold text-[#0B1B32]"
              >
                Student Reviews &amp; Placement Stories
              </h2>
            </div>
            <Link
              href="/courses"
              prefetch={true}
              className="text-sm font-semibold text-[#0B1B32] underline decoration-[#0B1B32]/30 underline-offset-4 hover:decoration-[#0B1B32]"
            >
              Explore All Courses →
            </Link>
          </div>
          <PlacementReviewsGrid reviewList={reviews} />
        </section>
      </div>
    </div>
  );
}
