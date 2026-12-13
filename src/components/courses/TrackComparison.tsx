import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ComparisonRow {
  parameter: string;
  foundation: string;
  fullStack: string;
  fastTrack: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    parameter: "Ideal Learner",
    foundation: "FE / SE Students & Beginners",
    fullStack: "Job Seekers & Final-Year Grads",
    fastTrack: "Working Pros & Career Switchers",
  },
  {
    parameter: "Typical Duration",
    foundation: "6 – 8 Weeks",
    fullStack: "12 – 16 Weeks",
    fastTrack: "8 – 10 Weeks (Intensive)",
  },
  {
    parameter: "Live Capstone Projects",
    foundation: "2 Guided Console & DB Builds",
    fullStack: "3 – 5 Production Portfolio Builds",
    fastTrack: "2 Domain-Focused Deployments",
  },
  {
    parameter: "Communication Workshops",
    foundation: "Weekly Speaking & Confidence Labs",
    fullStack: "Full GD, Presentation & HR Prep",
    fastTrack: "1-on-1 Interview Articulation",
  },
  {
    parameter: "Internship Certificate",
    foundation: "Core Logic / DB Completion",
    fullStack: "Verified Domain Internship",
    fastTrack: "Verified Project Credential",
  },
  {
    parameter: "Mock Technical Interviews",
    foundation: "Viva & Dry-Run Audits",
    fullStack: "Unlimited Technical + HR Panels",
    fastTrack: "Role-Targeted Mock Panels",
  },
];

export function TrackComparison() {
  return (
    <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              TRACK COMPARISON MATRIX
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Compare Our Three Learning Pathways
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Pick the pacing and depth that aligns with your semester schedule,
              skill baseline, and placement timeline.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#E3E0D8] bg-white shadow-card">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#C89B3C]/30 bg-[#060E1F] text-white">
                  <th className="px-6 py-5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Program Dimension
                  </th>
                  <th className="px-6 py-5 font-heading text-base font-bold">
                    Foundation Track
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-[#E8C872]">
                      Logic + Database
                    </span>
                  </th>
                  <th className="border-t-[3px] border-t-[#C89B3C] bg-[#0C1B3A] px-6 py-5 font-heading text-base font-bold text-white">
                    <span className="mb-1.5 inline-block rounded-full border border-[#C89B3C]/60 bg-[#FBF6E9] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7D5B14]">
                      Most Popular
                    </span>
                    <span className="block text-[#E8C872]">
                      Full-Stack Career Track
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-slate-200">
                      Core + Framework + Project
                    </span>
                  </th>
                  <th className="px-6 py-5 font-heading text-base font-bold">
                    Fast-Track Upskilling
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-[#E8C872]">
                      Pros &amp; Final-Year
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E0D8] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.parameter}
                    className="transition-colors hover:bg-[#F8F7F4]"
                  >
                    <td className="px-6 py-4 font-heading font-semibold text-[#0A162E]">
                      {row.parameter}
                    </td>
                    <td className="px-6 py-4 text-[#3D4B63]">
                      {row.foundation}
                    </td>
                    <td className="border-x border-[#E9D7AD]/60 bg-[#FBF6E9]/55 px-6 py-4 font-semibold text-[#0C1B3A]">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                        <span>{row.fullStack}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#3D4B63]">
                      {row.fastTrack}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
