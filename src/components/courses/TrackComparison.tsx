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
    foundation: "6 - 8 Weeks",
    fullStack: "12 - 16 Weeks",
    fastTrack: "8 - 10 Weeks (Intensive)",
  },
  {
    parameter: "Live Capstone Projects",
    foundation: "2 Guided Console & DB Builds",
    fullStack: "3 - 5 Portfolio Applications",
    fastTrack: "2 Domain-Focused Builds",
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
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              04 / PATHWAY COMPARISON
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Compare Our Three Learning Pathways
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Match the pacing and depth to your college semester, current skill
              level, and target interview timeline.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="mt-8 overflow-x-auto rounded-md border border-[#DDDAD2] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#23334F] bg-[#0A1628] text-white">
                  <th className="px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                    Program Dimension
                  </th>
                  <th className="px-6 py-4 font-heading text-base font-bold">
                    Foundation Track
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-[#E5C36E]">
                      Logic + Database
                    </span>
                  </th>
                  <th className="border-t-[3px] border-t-[#B88928] bg-[#0F2040] px-6 py-4 font-heading text-base font-bold text-white">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
                      Most Chosen
                    </span>
                    <span className="mt-0.5 block text-white">
                      Full-Stack Career Track
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-slate-300">
                      Core + Framework + Project
                    </span>
                  </th>
                  <th className="px-6 py-4 font-heading text-base font-bold">
                    Fast-Track Upskilling
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-[#E5C36E]">
                      Pros &amp; Final-Year
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDDAD2] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.parameter}
                    className="transition-colors hover:bg-[#F9F8F5]"
                  >
                    <td className="px-6 py-4 font-heading font-semibold text-[#0D172A]">
                      {row.parameter}
                    </td>
                    <td className="px-6 py-4 text-[#334155]">
                      {row.foundation}
                    </td>
                    <td className="border-x border-[#DDDAD2] bg-[#F9F8F5] px-6 py-4 font-semibold text-[#0D172A]">
                      {row.fullStack}
                    </td>
                    <td className="px-6 py-4 text-[#334155]">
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
