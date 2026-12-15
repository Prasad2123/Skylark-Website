import { Reveal } from "@/components/ui/MotionPrimitives";
import { SKYLARK_TIMELINE } from "@/data/aboutData";

export function HistoryTimeline() {
  return (
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              02 / 2007 TO PRESENT
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              How Skylark Evolved in Nigdi Over Nineteen Years
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2]">
          {SKYLARK_TIMELINE.map((item) => (
            <div
              key={item.year}
              className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="sm:col-span-2">
                <span className="font-mono text-xl font-extrabold text-[#B88928]">
                  {item.year}
                </span>
              </div>
              <div className="sm:col-span-4">
                <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#334155] sm:col-span-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
