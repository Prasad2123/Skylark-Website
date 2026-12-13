import { Briefcase, GraduationCap, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { DEPARTMENT_DESKS } from "@/data/contactData";

const DESK_ICONS = [GraduationCap, ShieldCheck, Briefcase];

export function DepartmentDesks() {
  return (
    <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              DIRECT CAMPUS DESKS
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              Reach the Exact Department Team You Need
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Separate points of contact for student admissions, employer
              certificate verification, and corporate hiring drives.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {DEPARTMENT_DESKS.map((desk, idx) => {
            const Icon = DESK_ICONS[idx] ?? GraduationCap;
            return (
              <Reveal key={desk.title} delayMs={idx * 60}>
                <article className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]">
                        {desk.timing}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                      {desk.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                      {desk.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#F1EFEA] pt-3 font-mono text-xs font-bold text-[#0C1B3A]">
                    {desk.contact}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
