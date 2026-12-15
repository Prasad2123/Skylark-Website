import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  ABOUT_MISSION_STATEMENT,
  ABOUT_VISION_STATEMENT,
  CORE_OBJECTIVES,
} from "@/data/aboutData";

export function MissionVisionObjectives() {
  return (
    <section className="border-b border-[#DDDAD2] bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky Left Editorial Heading */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <Reveal>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                01 / INSTITUTIONAL CHARTER
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Mission, Vision &amp; Core Objectives
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                Guided since 2007 by a straightforward promise: every student who
                puts in the lab hours leaves noticeably sharper than the day
                they walked in.
              </p>
            </Reveal>
          </div>

          {/* Right Editorial Prose + Hairline-Separated Objectives */}
          <div className="space-y-10 lg:col-span-8">
            <div className="grid gap-6 border-b border-[#DDDAD2] pb-10 sm:grid-cols-2">
              <div className="border-l-2 border-[#B88928] bg-white p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E731D]">
                  Our Mission
                </p>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0D172A]">
                  Skill-First Technical Training
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {ABOUT_MISSION_STATEMENT}
                </p>
              </div>

              <div className="border border-[#23334F] bg-[#0A1628] p-6 text-white">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
                  Our Vision
                </p>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-white">
                  Pune&apos;s Dependable Engineering Launchpad
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {ABOUT_VISION_STATEMENT}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                Six Practical Objectives
              </h3>
              <div className="mt-4 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white px-5 sm:px-6">
                {CORE_OBJECTIVES.map((obj, idx) => (
                  <div
                    key={obj.code}
                    className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-xs font-bold text-[#B88928] sm:col-span-2">
                      0{idx + 1} / {obj.code}
                    </span>
                    <div className="sm:col-span-10">
                      <h4 className="font-heading text-base font-bold text-[#0D172A]">
                        {obj.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                        {obj.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
