import { BookOpen, Cpu, HelpCircle, Users } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CAMPUS_FACILITIES } from "@/data/aboutData";

const FACILITY_ICONS = [Cpu, HelpCircle, Users, BookOpen];

export function CampusFacilities() {
  return (
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              PRADHIKARAN CAMPUS INFRASTRUCTURE
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Campus Coding Labs &amp; Learning Infrastructure
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Designed for distraction-free coding practice, peer collaboration,
              and faculty mentoring at our Nigdi campus.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPUS_FACILITIES.map((facility, idx) => {
            const Icon = FACILITY_ICONS[idx] ?? Cpu;
            return (
              <Reveal key={facility.title} delayMs={idx * 55}>
                <div className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded border border-[#E9D7AD] bg-[#FBF6E9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]">
                        {facility.spec}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                      {facility.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                      {facility.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
