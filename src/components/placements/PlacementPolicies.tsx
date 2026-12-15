import { Reveal } from "@/components/ui/MotionPrimitives";
import { PLACEMENT_POLICIES } from "@/data/placementsData";

export function PlacementPolicies() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              05 / PLACEMENT GUIDELINES
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Placement Cell Guidelines &amp; Support Policy
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Clear attendance requirements and ongoing interview support for
              every enrolled student.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] sm:grid-cols-2 sm:divide-x">
          {PLACEMENT_POLICIES.map((policy, idx) => (
            <div key={policy.title} className="p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B88928]">
                Policy 0{idx + 1}
              </p>
              <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0D172A]">
                {policy.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {policy.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
