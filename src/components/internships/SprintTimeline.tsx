import { Reveal } from "@/components/ui/MotionPrimitives";
import { SPRINT_EXECUTION_WEEKS } from "@/data/internshipsData";

export function SprintTimeline() {
  return (
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              4-SPRINT ENGINEERING WORKFLOW
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              How Every Intern Moves From Spec Sheet to Verified Credential
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Weekly checkpoints mimic real agile product engineering teams so
              you build habits recruiters value immediately.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPRINT_EXECUTION_WEEKS.map((step, idx) => (
            <Reveal key={step.week} delayMs={idx * 60}>
              <article className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-1 font-mono text-xs font-bold text-[#7D5B14]">
                      {step.week}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#C89B3C]">
                      0{idx + 1} / 04
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#F1EFEA] pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                    MILESTONE OUTPUT
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#0C1B3A]">
                    {step.output}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
