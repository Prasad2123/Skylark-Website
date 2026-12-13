import { Compass, Eye, Target } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  ABOUT_MISSION_STATEMENT,
  ABOUT_VISION_STATEMENT,
  CORE_OBJECTIVES,
} from "@/data/aboutData";

export function MissionVisionObjectives() {
  return (
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              INSTITUTIONAL CHARTER
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Our Mission, Vision &amp; Core Objectives
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Guided since 2007 by one practical promise: every learner who
              steps into our coding lab leaves measurably stronger than when
              they arrived.
            </p>
          </div>
        </Reveal>

        {/* Executive Split Cards: White Mission w/ Gold Hairline + Deep Sovereign Navy Vision w/ Champagne Gold */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal delayMs={40}>
            <article className="card-editorial flex h-full flex-col justify-between overflow-hidden rounded-2xl">
              <div
                className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
                aria-hidden="true"
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                      <Target className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                        OUR MISSION
                      </span>
                      <h3 className="font-heading text-xl font-bold text-[#0A162E]">
                        Skill-First Transformation
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[#3D4B63]">
                    {ABOUT_MISSION_STATEMENT}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#F1EFEA] pt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0C1B3A]">
                  PRACTICAL LABS · COMMUNICATION · PLACEMENT READINESS
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={80}>
            <article className="bg-sovereign-band flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C89B3C]/35 text-white shadow-dark-card">
              <div
                className="gold-hairline-top h-[2px] w-full"
                aria-hidden="true"
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C89B3C]/45 bg-[#0C1B3A] text-[#E8C872]">
                      <Eye className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E8C872]">
                        OUR VISION
                      </span>
                      <h3 className="font-heading text-xl font-bold text-white">
                        Pune&apos;s Trusted Engineering Launchpad
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-slate-200">
                    {ABOUT_VISION_STATEMENT}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#C89B3C]/20 pt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E8C872]">
                  19+ YEARS IN PRADHIKARAN, NIGDI, PUNE
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        {/* 6-Point Core Objectives Grid with Gold Monospace Indices */}
        <div className="mt-10">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#C89B3C]" />
            <h3 className="font-heading text-lg font-bold text-[#0A162E]">
              Six Core Institutional Objectives
            </h3>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_OBJECTIVES.map((obj, idx) => (
              <Reveal key={obj.code} delayMs={(idx % 3) * 50}>
                <div className="card-editorial h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7D5B14]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {obj.code}
                    </span>
                  </div>
                  <h4 className="mt-3 font-heading text-base font-bold text-[#0A162E]">
                    {obj.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                    {obj.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
