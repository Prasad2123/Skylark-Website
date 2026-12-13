import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { RECRUITER_ADVANTAGES } from "@/data/placementsData";

export function RecruiterDesk() {
  return (
    <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <Reveal className="lg:col-span-5">
          <div className="bg-sovereign-band overflow-hidden rounded-3xl border border-[#C89B3C]/30 text-white shadow-[0_24px_54px_-14px_rgba(6,14,31,0.48)]">
            <div
              className="gold-hairline-top h-[1.5px] w-full"
              aria-hidden="true"
            />
            <div className="p-7 sm:p-9">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/40 bg-[#0C1B3A] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E8C872]">
                <Building2 className="h-3.5 w-3.5" />
                CORPORATE RECRUITMENT DESK
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl">
                Why Tech Teams Hire Skylark Graduates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Partner with our Pune placement desk for pre-screened fresher
                cohorts trained in Enterprise Java, React, Python Analytics, and
                SQL engineering — at zero recruitment fee.
              </p>
              <Link
                href="/contact?course=Campus+Hiring+Inquiry#register"
                prefetch={true}
                className="btn-gold btn-gold-sheen group mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
              >
                <span>Hire From Skylark / Partner With Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 lg:col-span-7">
          {RECRUITER_ADVANTAGES.map((adv, idx) => (
            <Reveal key={adv.title} delayMs={idx * 60}>
              <div className="card-editorial flex items-start gap-4 rounded-2xl p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0A162E]">
                    {adv.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3D4B63]">
                    {adv.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
