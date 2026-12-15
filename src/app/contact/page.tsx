import { Suspense } from "react";
import type { Metadata } from "next";
import { SocialLinks } from "@/components/SocialLinks";
import { AdmissionsSteps } from "@/components/contact/AdmissionsSteps";
import { CampusDirections } from "@/components/contact/CampusDirections";
import { ContactFaqAccordion } from "@/components/contact/ContactFaqAccordion";
import { DepartmentDesks } from "@/components/contact/DepartmentDesks";
import { StudentRegistrationForm } from "@/components/contact/StudentRegistrationForm";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Student Registration | Skylark Computer",
  description:
    "Register for upcoming batches at Skylark Computer, ABC Junction, Sector-26, Pradhikaran, Nigdi, Pune - 411044. No login required.",
};

export default function ContactPage() {
  return (
    <>
      {/* Section 1 & 2: Admissions Header + Registration Form & Campus Desk */}
      <section className="border-b border-[#DDDAD2] bg-[#F9F8F5] pb-14 pt-8 lg:pb-16 lg:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-8">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              ADMISSIONS &amp; CAMPUS DESK
            </p>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0D172A] sm:text-4xl">
              Register for a Batch or Visit Our Nigdi Campus
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
              Submit the registration form below to schedule a free demo
              lecture, or walk into our Sector-26, Pradhikaran campus Monday
              through Saturday.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Student Batch Registration Form (#register) */}
            <div id="register" className="min-w-0 scroll-mt-24 lg:col-span-7">
              <Reveal>
                <Suspense
                  fallback={
                    <div className="rounded-md border border-[#DDDAD2] bg-white p-8 text-sm text-[#334155]">
                      Loading registration form...
                    </div>
                  }
                >
                  <StudentRegistrationForm />
                </Suspense>
              </Reveal>
            </div>

            {/* Right Column: Campus Desk Details */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
              <Reveal delayMs={40}>
                <div className="rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white p-6 sm:p-8">
                  <div className="border-b border-[#DDDAD2] pb-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E731D]">
                      Est. {SITE_INFO.establishedYear} | Nigdi, Pune
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-bold text-[#0D172A]">
                      Skylark Computer, Pune
                    </h2>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Main Training &amp; Placement Campus
                    </p>
                  </div>

                  <dl className="divide-y divide-[#DDDAD2]">
                    <div className="py-4">
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Campus Address
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#334155]">
                        {SITE_INFO.address}
                      </dd>
                    </div>

                    <div className="py-4">
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Phone
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#0D172A]">
                        {SITE_INFO.phone} | {SITE_INFO.mobile}
                      </dd>
                    </div>

                    <div className="py-4">
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Email
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#0D172A]">
                        {SITE_INFO.email}
                      </dd>
                    </div>

                    <div className="py-4">
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Office Timings
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-[#334155] sm:text-sm">
                        {SITE_INFO.hours}
                      </dd>
                    </div>
                  </dl>

                  <div className="border-t border-[#DDDAD2] pt-5">
                    <SocialLinks variant="light" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: What Happens After You Register */}
      <AdmissionsSteps />

      {/* Section 4: Campus Directions & Map */}
      <CampusDirections />

      {/* Section 5: Department Desks */}
      <DepartmentDesks />

      {/* Section 6: Campus Visit FAQs */}
      <ContactFaqAccordion />
    </>
  );
}
