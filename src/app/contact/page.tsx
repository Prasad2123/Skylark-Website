import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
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
    "Register for upcoming batches at Skylark Computer, Sector-26, Pradhikaran, Nigdi, Pune. No login required.",
};

export default function ContactPage() {
  return (
    <>
      {/* Section 1 & 2: Compact Admissions Header + Registration Form & Elevated Campus Info Card */}
      <section className="bg-[#F8F7F4] pt-6 pb-14 lg:pt-8 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              ADMISSIONS &amp; CAMPUS DESK
            </span>
            <h1 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.1] text-[#0A162E] sm:text-4xl">
              Register for a Batch or Visit Our Nigdi Campus
            </h1>
            <p className="mt-2 text-sm text-[#3D4B63] sm:text-base">
              Complete the quick registration form below or connect directly with
              our Pradhikaran, Nigdi campus team for free counseling.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Student Batch Registration Form (#register) */}
            <div id="register" className="min-w-0 scroll-mt-24 lg:col-span-7">
              <Reveal>
                <Suspense
                  fallback={
                    <div className="rounded-2xl border border-[#E3E0D8] bg-white p-8 text-sm text-[#3D4B63] shadow-card">
                      Loading registration form...
                    </div>
                  }
                >
                  <StudentRegistrationForm />
                </Suspense>
              </Reveal>
            </div>

            {/* Right Column: Elevated Skylark Campus Info Card with Gold Top Hairline */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
              <Reveal delayMs={70}>
                <div className="card-editorial overflow-hidden rounded-2xl">
                  <div
                    className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
                    aria-hidden="true"
                  />
                  <div className="space-y-5 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1EFEA] pb-4">
                      <div>
                        <h2 className="font-heading text-xl font-bold text-[#0A162E]">
                          Skylark Computer, Pune
                        </h2>
                        <p className="text-xs text-[#64748B]">
                          Main Training &amp; Placement Campus
                        </p>
                      </div>
                      <span className="rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold text-[#7D5B14]">
                        EST. {SITE_INFO.establishedYear}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                          CAMPUS ADDRESS
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#3D4B63]">
                          {SITE_INFO.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                            PHONE
                          </p>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            Phone Verified
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#0A162E]">
                          {SITE_INFO.phone} · {SITE_INFO.mobile}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                            EMAIL
                          </p>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            Email Verified
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#0A162E]">
                          {SITE_INFO.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                          OFFICE TIMINGS
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#3D4B63] sm:text-sm">
                          {SITE_INFO.hours}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-[#F1EFEA] pt-4">
                      <SocialLinks variant="light" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: "What Happens After You Register?" 3-Step Admissions Process */}
      <AdmissionsSteps />

      {/* Section 4: Campus Location, Landmarks & Embedded Google Map */}
      <CampusDirections />

      {/* Section 5: Department Quick-Contact Cards */}
      <DepartmentDesks />

      {/* Section 6: Campus Visit & Registration FAQs */}
      <ContactFaqAccordion />
    </>
  );
}
