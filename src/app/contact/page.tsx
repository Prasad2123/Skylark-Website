import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { StudentRegistrationForm } from "@/components/contact/StudentRegistrationForm";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Student Registration | Skylark Computer",
  description:
    "Register for upcoming batches at Skylark Computer, Sector-26, Pradhikaran, Nigdi, Pune. No login required.",
};

export default function ContactPage() {
  return (
    <div className="bg-cream pt-6 pb-14 lg:pt-8 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Admissions &amp; Campus Desk
          </span>
          <h1 className="mt-1.5 font-heading text-3xl font-extrabold text-[#0B1B32] sm:text-4xl">
            Register for a Batch or Visit Our Nigdi Campus
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Complete the quick registration form below or visit our
            Pradhikaran, Nigdi campus for career counseling.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Clean Spacious Student Registration Form (#register) */}
          <div id="register" className="min-w-0 scroll-mt-24 lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#E5E0D8] bg-white p-8 text-sm text-slate-600">
                  Loading registration form...
                </div>
              }
            >
              <StudentRegistrationForm />
            </Suspense>
          </div>

          {/* Right Column: Elevated Campus Details, Social Links & Map */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-xl font-bold text-[#0B1B32]">
                  Skylark Computer, Pune
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0B1B32]">
                  Est. {SITE_INFO.establishedYear}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#0B1B32]">
                    Campus Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {SITE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0B1B32]">
                      Phone
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-[#0B1B32]">
                      <CheckCircle2 className="h-3 w-3 text-slate-600" />
                      Phone Verified
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    {SITE_INFO.phone} · {SITE_INFO.mobile}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0B1B32]">
                      Email
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-[#0B1B32]">
                      <CheckCircle2 className="h-3 w-3 text-slate-600" />
                      Email Verified
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    {SITE_INFO.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1B32]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#0B1B32]">
                    Office Timings
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {SITE_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E5E0D8] pt-4">
                <SocialLinks variant="light" />
              </div>
            </div>

            {/* Responsive Google Maps Embed centered on Sector-26, Pradhikaran, Nigdi, Pune */}
            <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white transition-all duration-300 hover:shadow-md">
              <div className="border-b border-[#E5E0D8] px-5 py-3.5">
                <p className="font-heading text-sm font-bold text-[#0B1B32]">
                  Campus Map · Sector-26, Pradhikaran, Nigdi
                </p>
              </div>
              <div className="aspect-[16/10] w-full bg-cream">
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
    </div>
  );
}
