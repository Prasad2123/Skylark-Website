import type { Metadata } from "next";
import { CompanyLogoMarquee } from "@/components/CompanyLogoMarquee";
import { AlumniPanel } from "@/components/placements/AlumniPanel";
import { PlacementPipeline } from "@/components/placements/PlacementPipeline";
import { PlacementPolicies } from "@/components/placements/PlacementPolicies";
import { RecruiterDesk } from "@/components/placements/RecruiterDesk";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { alumni } from "@/data/alumni";

export const metadata: Metadata = {
  title: "Placements & Alumni Network | Skylark Computer",
  description:
    "10,000+ students trained since 2007 and working across TCS, Infosys, Capgemini, Persistent, Cognizant, Wipro, and Accenture. Meet Skylark alumni and book a mentorship Q&A.",
};

export default function PlacementsPage() {
  return (
    <>
      {/* Section 1: Placements Header */}
      <section className="border-b border-[#DDDAD2] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                01 / CAREER OUTCOMES · SINCE 2007
              </p>
              <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0D172A] sm:text-4xl">
                10,000+ Graduates Working Across Pune IT &amp; Software Teams
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#334155]">
                From engineering freshers to non-IT career switchers, Skylark
                graduates pair disciplined coding logic with clear interview
                communication to clear technical and HR rounds.
              </p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#DDDAD2] border-y border-[#DDDAD2] bg-[#F9F8F5] py-4 lg:col-span-5">
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0D172A]">
                  <AnimatedCounter target={10000} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Trained &amp; Placed
                </p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#9E731D]">
                  <AnimatedCounter target={45} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Hiring Partners
                </p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0D172A]">
                  <AnimatedCounter target={19} suffix="+ Yrs" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Nigdi Track Record
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Solid Navy Hiring Partners Marquee */}
      <section className="border-b border-[#23334F] bg-[#0A1628] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E5C36E]">
              Companies Where Skylark Alumni Work
            </p>
            <span className="font-mono text-[11px] text-slate-400">
              Hover any logo to pause
            </span>
          </div>
          <CompanyLogoMarquee variant="dark" />
        </div>
      </section>

      {/* Section 3: Interactive Domain-Filtered Alumni Directory & Q&A Modal */}
      <AlumniPanel alumniList={alumni} />

      {/* Section 4: 4-Stage Placement Readiness Progression */}
      <PlacementPipeline />

      {/* Section 5: Recruiter & Hiring Partner Desk */}
      <RecruiterDesk />

      {/* Section 6: Placement Guidelines & Student Support Policy */}
      <PlacementPolicies />
    </>
  );
}
