import { Reveal } from "@/components/ui/MotionPrimitives";
import { CAMPUS_LANDMARKS } from "@/data/contactData";

export function CampusDirections() {
  return (
    <section
      className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-16 sm:py-20"
      aria-labelledby="directions-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              02 / CAMPUS LOCATION
            </p>
            <h2
              id="directions-heading"
              className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl"
            >
              Directions to Sector-26, Pradhikaran, Nigdi
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Five minutes from Nigdi Bhakti-Shakti Chowk and easily reachable
              via PMPML buses and the Pune-Lonavala suburban rail line.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <dl className="divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white px-5">
              {CAMPUS_LANDMARKS.map((landmark) => (
                <div key={landmark.label} className="py-4">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E731D]">
                    {landmark.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-relaxed text-[#0D172A]">
                    {landmark.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-md border border-[#DDDAD2] bg-white p-2">
              <div className="flex items-center justify-between border-b border-[#DDDAD2] px-2 pb-2 pt-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Sector-26, Pradhikaran, Nigdi
                </p>
                <span className="font-mono text-[11px] font-semibold text-[#9E731D]">
                  Pune - 411044
                </span>
              </div>
              <div className="mt-2 aspect-[16/9] w-full overflow-hidden bg-[#F1EFEA]">
                <iframe
                  title="Skylark Computer Campus Location Map - Sector 26, Pradhikaran, Nigdi, Pune"
                  src="https://maps.google.com/maps?q=Sector+26+Pradhikaran+Nigdi+Pune+411044&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
