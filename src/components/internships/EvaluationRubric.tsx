import { Reveal } from "@/components/ui/MotionPrimitives";
import { EVALUATION_RUBRIC } from "@/data/internshipsData";

export function EvaluationRubric() {
  return (
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              TRANSPARENT MENTOR ASSESSMENT
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Internship Evaluation Rubric &amp; Grading Criteria
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Internships are earned through measurable code reviews rather than
              attendance alone. Here is how your capstone sprint is graded:
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EVALUATION_RUBRIC.map((item, idx) => (
            <Reveal key={item.parameter} delayMs={idx * 55}>
              <div className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-3xl font-extrabold text-[#0C1B3A]">
                      {item.weight}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                      WEIGHTAGE
                    </span>
                  </div>

                  {/* Sovereign Navy-to-Gold Progress Meter */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#F1EFEA]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0C1B3A] via-[#C89B3C] to-[#DFB85C]"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>

                  <h3 className="mt-4 font-heading text-base font-bold text-[#0A162E]">
                    {item.parameter}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3D4B63]">
                    {item.details}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
