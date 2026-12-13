import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { SkillTransformation } from "@/data/courses";

export function SkillOutcomes({
  outcomes,
}: {
  outcomes: SkillTransformation[];
}) {
  return (
    <section className="mt-10" aria-labelledby="skill-outcomes-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
            <Sparkles className="h-3.5 w-3.5 text-[#C89B3C]" />
            BEFORE VS. AFTER THIS COURSE
          </span>
          <h2
            id="skill-outcomes-heading"
            className="mt-1 font-heading text-xl font-bold text-[#0A162E]"
          >
            Measurable Skill Transformation Matrix
          </h2>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {outcomes.map((item, idx) => (
          <div
            key={item.before}
            className="grid gap-3 rounded-2xl border border-[#E3E0D8] bg-[#F8F7F4] p-4 sm:grid-cols-11 sm:items-center sm:p-5"
          >
            <div className="sm:col-span-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                BEFORE · DAY 0{idx + 1}
              </p>
              <p className="mt-1 text-sm text-[#3D4B63]">{item.before}</p>
            </div>

            <div className="hidden justify-center sm:col-span-1 sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>

            <div className="rounded-xl border border-[#E9D7AD] bg-white p-3 shadow-sm sm:col-span-5">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                AFTER SKYLARK LABS
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0A162E]">
                {item.after}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
