import { Reveal } from "@/components/ui/MotionPrimitives";
import { CAMPUS_FACILITIES } from "@/data/aboutData";

export function CampusFacilities() {
  return (
    <section className="border-b border-[#DDDAD2] bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                06 / NIGDI LAB INFRASTRUCTURE
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Campus Coding Labs &amp; Study Support
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
                Set up for distraction-free coding practice, daily doubt
                clearing, and group interview preparation in Sector-26.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white px-5 sm:px-6">
              {CAMPUS_FACILITIES.map((facility, idx) => (
                <div
                  key={facility.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs font-bold text-[#B88928] sm:col-span-2">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-[#0D172A]">
                        {facility.title}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                        {facility.spec}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                      {facility.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
