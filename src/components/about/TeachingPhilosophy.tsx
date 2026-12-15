import { Reveal } from "@/components/ui/MotionPrimitives";
import { TEACHING_PHILOSOPHY } from "@/data/aboutData";

export function TeachingPhilosophy() {
  return (
    <section className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              03 / CLASSROOM METHOD
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Four Habits Every Batch Practices Daily
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Why learners from non-IT streams and local colleges do well in
              technical coding rounds after training here.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {TEACHING_PHILOSOPHY.map((pillar) => (
            <div key={pillar.step} className="p-6">
              <span className="font-mono text-2xl font-bold text-[#B88928]">
                {pillar.step}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-[#0D172A]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
