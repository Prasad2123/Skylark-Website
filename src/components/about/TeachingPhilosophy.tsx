import { Reveal } from "@/components/ui/MotionPrimitives";
import { TEACHING_PHILOSOPHY } from "@/data/aboutData";

export function TeachingPhilosophy() {
  return (
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              TEACHING METHODOLOGY
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              The Skylark 4-Pillar Teaching Philosophy
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Why students from non-IT and Tier-2/3 colleges repeatedly thrive
              in technical interviews after training with us.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEACHING_PHILOSOPHY.map((pillar, idx) => (
            <Reveal key={pillar.step} delayMs={idx * 60}>
              <article className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <span className="font-mono text-3xl font-extrabold text-[#C89B3C]">
                    {pillar.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0A162E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-[#0C1B3A] to-[#C89B3C]" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
