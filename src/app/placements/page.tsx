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
    "10,000+ candidates trained since 2007 and working across TCS, Infosys, Capgemini, Persistent, Cognizant, Wipro & Accenture. Meet Skylark alumni and book a mentorship Q&A.",
};

export default function PlacementsPage() {
  return (
    <>
      {/* Section 1: Placements Hero & Animated Outcome Counters (Unified cleanly with Internships Hero) */}
      <section className="relative overflow-hidden border-b border-[#E3E0D8] bg-white py-12 sm:py-16">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                CAREER OUTCOMES // SINCE 2007
              </span>
              <h1 className="mt-2 font-heading text-3xl font-extrabold leading-[1.12] text-[#0A162E] sm:text-4xl">
                10,000+ Careers Launched Across Top MNCs &amp; Product Teams
              </h1>
              <p className="mt-3 max-w-2xl text-base text-[#3D4B63]">
                From engineering freshers to non-IT career switchers, Skylark
                graduates combine disciplined coding logic with clear corporate
                communication to crack top hiring panels.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-5">
              <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#0C1B3A]">
                  <AnimatedCounter target={10000} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Trained &amp; Placed
                </p>
              </div>
              <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#7D5B14]">
                  <AnimatedCounter target={45} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Hiring Partners
                </p>
              </div>
              <div className="card-editorial rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#0C1B3A]">
                  <AnimatedCounter target={19} suffix="+ Yrs" />
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Placement Legacy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Abyssal Navy Top MNC Hiring Partners Marquee */}
      <section className="bg-sovereign-band relative border-b border-[#C89B3C]/25 py-10 text-white">
        <div
          className="gold-hairline-top absolute inset-x-0 top-0 h-[1.5px]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E8C872]">
              OUR TOP MNC &amp; IT HIRING PARTNERS
            </p>
            <span className="font-mono text-[11px] text-slate-400">
              Hover any logo to pause
            </span>
          </div>
          <CompanyLogoMarquee fadeBgClass="from-[#060E1F]" variant="dark" />
        </div>
      </section>

      {/* Section 3: Interactive Domain-Filtered Alumni Directory & Q&A Modal */}
      <AlumniPanel alumniList={alumni} />

      {/* Section 4: 4-Stage Placement Readiness & Interview Accelerator */}
      <PlacementPipeline />

      {/* Section 5: Recruiter & Hiring Partner Value Proposition */}
      <RecruiterDesk />

      {/* Section 6: Placement Cell Guidelines & Student Support Policy */}
      <PlacementPolicies />
    </>
  );
}
