"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_INFO } from "@/data/site";

const EMPLOYER_CHECKLIST = [
  "Unique SKL-INT alphanumeric verification ID tied to academic records",
  "Exact internship start and end dates plus total lab hours logged",
  "Verified technical stack, module scope, and GitHub repository link",
  "Faculty code-review sign-off and final walkthrough assessment",
];

export function CertificateShowcase() {
  const [verifiedVisible, setVerifiedVisible] = useState(false);

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        {/* Flat Authoritative Certificate Specimen */}
        <div className="lg:col-span-7">
          <div className="rounded-md border-2 border-[#B88928] bg-[#0A1628] p-2 sm:p-3">
            <div className="border border-[#23334F] bg-[#0F2040] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#23334F] pb-5">
                <div>
                  <p className="font-heading text-base font-extrabold tracking-tight text-white sm:text-lg">
                    {SITE_INFO.name.toUpperCase()}
                  </p>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E5C36E]">
                    EST. {SITE_INFO.establishedYear} | PRADHIKARAN, NIGDI, PUNE
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setVerifiedVisible((prev) => !prev)}
                  className="rounded border border-[#B88928] bg-[#0A1628] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#E5C36E] transition-colors hover:bg-[#182F59]"
                >
                  ID: SKL-INT-2026-0418 · Verify
                </button>
              </div>

              {verifiedVisible && (
                <div className="mt-4 flex items-center justify-center gap-2 rounded border border-[#B88928] bg-[#0A1628] px-3 py-2 text-xs font-semibold text-[#E5C36E]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Verified Sample Credential | Validated by Skylark Academic
                    Registry
                  </span>
                </div>
              )}

              <div className="py-7 text-center">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5C36E]">
                  CERTIFICATE OF DOMAIN INTERNSHIP
                </p>
                <p className="mt-3 text-xs text-slate-300">
                  This credential is awarded to
                </p>
                <p className="mt-1.5 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  Aarav Deshmukh
                </p>
                <div className="mx-auto mt-3 h-px w-40 bg-[#B88928]" />
                <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-slate-200 sm:text-sm">
                  for successfully completing the{" "}
                  <span className="font-semibold text-[#E5C36E]">
                    Enterprise Java &amp; Spring Boot Domain Internship
                  </span>{" "}
                  covering REST API architecture, MySQL persistence, weekly
                  code reviews, and final project walkthrough.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#23334F] pt-5 text-center text-xs sm:grid-cols-3 sm:items-end sm:text-left">
                <div>
                  <p className="font-mono font-semibold text-white">
                    MARCH 2026
                  </p>
                  <p className="text-[11px] text-slate-400">Date of Issue</p>
                </div>

                <div className="text-center">
                  <span className="inline-block border border-[#B88928] bg-[#0A1628] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#E5C36E]">
                    SKYLARK VERIFIED
                  </span>
                </div>

                <div className="sm:text-right">
                  <p className="font-heading font-bold text-[#E5C36E]">
                    Academic Director
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Skylark Computer, Pune
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Reveal delayMs={40} className="lg:col-span-5">
          <div>
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              04 / VERIFIED CREDENTIAL
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              What Colleges &amp; HR Teams Check
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
              Click the verification ID on the specimen to test validation.
              Employers and college coordinators can verify every certificate
              directly through our Nigdi desk.
            </p>

            <ul className="mt-6 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white px-5">
              {EMPLOYER_CHECKLIST.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-3.5 text-sm text-[#0D172A]"
                >
                  <span className="font-mono text-xs font-bold text-[#B88928]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
