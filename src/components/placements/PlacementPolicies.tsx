import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { PLACEMENT_POLICIES } from "@/data/placementsData";

export function PlacementPolicies() {
  return (
    <section className="bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C89B3C]" />
              TRANSPARENT PLACEMENT CHARTER
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Placement Cell Guidelines &amp; Student Support Policy
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Clear eligibility expectations and lifelong interview support
              commitments for every enrolled learner.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {PLACEMENT_POLICIES.map((policy, idx) => (
            <Reveal key={policy.title} delayMs={idx * 50}>
              <div className="card-editorial rounded-2xl p-6">
                <span className="font-mono text-[11px] font-semibold text-[#C89B3C]">
                  GUIDELINE 0{idx + 1}
                </span>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0A162E]">
                  {policy.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                  {policy.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
