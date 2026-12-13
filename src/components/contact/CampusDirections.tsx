import { Compass, MapPin, Train } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CAMPUS_LANDMARKS } from "@/data/contactData";

const LANDMARK_ICONS = [MapPin, Compass, Train];

export function CampusDirections() {
  return (
    <section
      className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20"
      aria-labelledby="directions-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              CAMPUS DIRECTIONS &amp; LANDMARKS
            </span>
            <h2
              id="directions-heading"
              className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl"
            >
              Find Us Easily in Sector-26, Pradhikaran, Nigdi
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Accessible by PMPML buses, Akurdi Railway Station, and Nigdi
              Bhakti-Shakti Chowk from across Pimpri-Chinchwad and Pune.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            {CAMPUS_LANDMARKS.map((landmark, idx) => {
              const Icon = LANDMARK_ICONS[idx] ?? MapPin;
              return (
                <Reveal key={landmark.label} delayMs={idx * 55}>
                  <div className="card-editorial flex items-start gap-4 rounded-2xl p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                        {landmark.label}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#0A162E]">
                        {landmark.value}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E3E0D8] bg-white shadow-card">
              <div
                className="h-[2.5px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
                aria-hidden="true"
              />
              <div className="p-2.5">
                <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    CAMPUS MAP // SECTOR-26, PRADHIKARAN, NIGDI
                  </p>
                  <span className="font-mono text-[11px] font-semibold text-[#7D5B14]">
                    PUNE - 411044
                  </span>
                </div>
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E3E0D8] bg-[#F1EFEA]">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
