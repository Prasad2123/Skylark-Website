import Link from "next/link";
import { Award, Briefcase, MessageSquare } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function CoreAdvantageStrip() {
  return (
    <section className="border-y border-[#E5E0D8] bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-cream p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1B32] text-white">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Practical Proof of Work
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-[#0B1B32]">
                    Domain Internships with Verified Certificates
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Move beyond classroom theory. Every learner completes a
                    guided domain project under industry mentors and earns a
                    verifiable internship completion certificate respected by
                    MNC recruiters.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D8] pt-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1B32]">
                  <Briefcase className="h-4 w-4 text-slate-600" />
                  Live Capstone &amp; Code Reviews
                </span>
                <Link
                  href="/internships"
                  prefetch={true}
                  className="text-xs font-bold text-[#0B1B32] underline decoration-[#0B1B32]/30 underline-offset-4 transition-colors hover:decoration-[#0B1B32]"
                >
                  Explore Internships →
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-cream p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1B32] text-white">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Complete Career Readiness
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-[#0B1B32]">
                    Communication &amp; Interview Skills Included in Every Course
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Technical strength needs clear articulation. Structured mock
                    interviews, resume clinics, technical presentation drills,
                    and soft-skills coaching are embedded into every program at
                    no extra fee.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D8] pt-4">
                <span className="text-xs font-semibold text-[#0B1B32]">
                  HR &amp; Technical Mock Panels Included
                </span>
                <Link
                  href="/placements"
                  prefetch={true}
                  className="text-xs font-bold text-[#0B1B32] underline decoration-[#0B1B32]/30 underline-offset-4 transition-colors hover:decoration-[#0B1B32]"
                >
                  See Placement Outcomes →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
