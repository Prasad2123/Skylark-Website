import { Reveal } from "@/components/ui/MotionPrimitives";
import { DEPARTMENT_DESKS } from "@/data/contactData";

export function DepartmentDesks() {
  return (
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              03 / DIRECT DESKS
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Campus Department Contacts
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Direct phone and email contacts for batch admissions, certificate
              verification, and recruiter drives.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2]">
          {DEPARTMENT_DESKS.map((desk) => (
            <div
              key={desk.title}
              className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4">
                <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                  {desk.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                  {desk.timing}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#334155] md:col-span-5">
                {desk.description}
              </p>
              <p className="font-mono text-xs font-bold text-[#0F2040] md:col-span-3 md:text-right">
                {desk.contact}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
