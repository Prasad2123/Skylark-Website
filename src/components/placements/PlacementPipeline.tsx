import { Reveal } from "@/components/ui/MotionPrimitives";
import { PLACEMENT_PIPELINE_STAGES } from "@/data/placementsData";

export function PlacementPipeline() {
  return (
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              03 / INTERVIEW PREPARATION
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              How Students Prepare Before Attending Drives
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Before applying to hiring drives, every student completes four
              mock preparation stages with senior faculty.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2]">
          {PLACEMENT_PIPELINE_STAGES.map((item) => (
            <div
              key={item.stage}
              className="grid gap-4 py-6 md:grid-cols-12 md:items-baseline"
            >
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="font-mono text-xl font-bold text-[#B88928]">
                  {item.stage}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#334155] md:col-span-5">
                {item.description}
              </p>
              <p className="font-mono text-xs font-semibold text-[#0F2040] md:col-span-3 md:text-right">
                {item.deliverable}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
