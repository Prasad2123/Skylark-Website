import { Reveal } from "@/components/ui/MotionPrimitives";
import { EVALUATION_RUBRIC } from "@/data/internshipsData";

export function EvaluationRubric() {
  return (
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              05 / ASSESSMENT RUBRIC
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              How Trainers Grade Your Internship Project
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Certificates are issued after passing code reviews and the final
              walkthrough, not for attendance alone.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2]">
          {EVALUATION_RUBRIC.map((item) => (
            <div
              key={item.parameter}
              className="grid gap-4 py-5 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <h3 className="font-heading text-base font-bold text-[#0D172A]">
                  {item.parameter}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[#334155]">
                  {item.details}
                </p>
              </div>
              <div className="flex items-center gap-4 md:col-span-3">
                <div className="h-2 flex-1 overflow-hidden rounded-sm bg-[#F1EFEA]">
                  <div
                    className="h-full bg-[#B88928]"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-sm font-bold text-[#0D172A]">
                  {item.weight}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
