import { Reveal } from "@/components/ui/MotionPrimitives";
import { ADMISSIONS_STEPS } from "@/data/contactData";

export function AdmissionsSteps() {
  return (
    <section
      className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20"
      aria-labelledby="after-register-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              01 / ADMISSIONS PROCESS
            </p>
            <h2
              id="after-register-heading"
              className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl"
            >
              What Happens After You Register
            </h2>
            <p className="mt-2 text-sm text-[#334155] sm:text-base">
              Three direct steps from submitting the form to attending your
              first lab session in Nigdi.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-[#F9F8F5] md:grid-cols-3 md:divide-x md:divide-y-0">
          {ADMISSIONS_STEPS.map((item) => (
            <div key={item.step} className="p-6">
              <span className="font-mono text-2xl font-bold text-[#B88928]">
                {item.step}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-[#0D172A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
