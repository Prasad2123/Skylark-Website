import { Reveal } from "@/components/ui/MotionPrimitives";
import { SPRINT_EXECUTION_WEEKS } from "@/data/internshipsData";

export function SprintTimeline() {
  return (
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              03 / WEEKLY STRUCTURE
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              How Interns Move From Spec Sheet to Final Review
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Four weekly checkpoints mirror how engineering teams plan, write,
              review, and ship software.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-[#F9F8F5] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {SPRINT_EXECUTION_WEEKS.map((step) => (
            <div key={step.week} className="flex flex-col justify-between p-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#B88928]">
                  {step.week}
                </p>
                <h3 className="mt-2.5 font-heading text-lg font-bold text-[#0D172A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {step.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-[#DDDAD2] pt-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                  Weekly Output
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#0D172A]">
                  {step.output}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
