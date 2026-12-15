import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { RECRUITER_ADVANTAGES } from "@/data/placementsData";

export function RecruiterDesk() {
  return (
    <section className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <Reveal className="lg:col-span-5">
          <div className="rounded-md border border-[#23334F] bg-[#0A1628] p-7 text-white sm:p-9">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
              04 / FOR RECRUITERS
            </p>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Why Tech Teams Hire Skylark Graduates
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Connect with our Pune placement desk for pre-screened fresher
              batches trained in Java, React, Python analytics, and SQL CLI at
              zero recruitment fee.
            </p>
            <Link
              href="/contact?course=Campus+Hiring+Inquiry#register"
              prefetch={true}
              className="btn-gold mt-6 inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
            >
              <span>Partner With Our Placement Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <div className="divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white px-6">
            {RECRUITER_ADVANTAGES.map((adv, idx) => (
              <div key={adv.title} className="grid gap-2 py-5 sm:grid-cols-12">
                <span className="font-mono text-sm font-bold text-[#B88928] sm:col-span-2">
                  0{idx + 1}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-heading text-base font-bold text-[#0D172A]">
                    {adv.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                    {adv.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
