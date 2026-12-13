import { PhoneCall, Presentation, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ADMISSIONS_STEPS } from "@/data/contactData";

const STEP_ICONS = [PhoneCall, Presentation, Rocket];

export function AdmissionsSteps() {
  return (
    <section
      className="border-t border-b border-[#E3E0D8] bg-white py-16 sm:py-20"
      aria-labelledby="after-register-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              SMOOTH ADMISSIONS FLOW
            </span>
            <h2
              id="after-register-heading"
              className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl"
            >
              What Happens After You Register?
            </h2>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Three transparent steps from registration form submission to your
              first lab session at Nigdi campus.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ADMISSIONS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? PhoneCall;
            return (
              <Reveal key={item.step} delayMs={idx * 65}>
                <article className="card-editorial flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-sm font-bold text-[#0C1B3A]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                    {item.description}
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
