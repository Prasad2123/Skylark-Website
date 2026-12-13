"use client";

import { MouseEvent, useState } from "react";
import { Award, CheckCircle2, QrCode, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_INFO } from "@/data/site";

const EMPLOYER_CHECKLIST = [
  "Unique SKL-INT alphanumeric verification ID tied to academic records",
  "Exact internship start/end sprint dates & total lab hours logged",
  "Verified technical stack, architecture scope, and GitHub link",
  "Mentor code-review sign-off & final viva presentation grade",
];

export function CertificateShowcase() {
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    hovered: false,
  });
  const [verifiedVisible, setVerifiedVisible] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;
    const x = xRatio - 0.5;
    const y = yRatio - 0.5;
    setTilt({
      rotateX: Number((-y * 7).toFixed(2)),
      rotateY: Number((x * 7).toFixed(2)),
      glareX: Number((xRatio * 100).toFixed(1)),
      glareY: Number((yRatio * 100).toFixed(1)),
      hovered: true,
    });
  };

  const resetTilt = () =>
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });

  return (
    <section className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        {/* Crown Jewel: Deep Sovereign Navy & Embossed Gold Foil Certificate Mockup */}
        <div className="lg:col-span-7" style={{ perspective: "1100px" }}>
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative overflow-hidden rounded-2xl border border-[#C89B3C]/65 bg-[#060E1F] p-3 shadow-[0_28px_60px_-14px_rgba(6,14,31,0.5)] sm:p-4"
          >
            {/* Dynamic Mouse-Following Gold Specular Sheen */}
            <div
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                opacity: tilt.hovered ? 1 : 0,
                background: `radial-gradient(circle 340px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 200, 114, 0.16), transparent 65%)`,
              }}
              aria-hidden="true"
            />

            {/* Outer & Inner Double Hairline Gold Ornamental Frame */}
            <div className="relative rounded-xl border border-[#C89B3C]/55 bg-[#060E1F] p-1.5 sm:p-2">
              <div className="relative overflow-hidden rounded-lg border border-[#E8C872]/35 bg-[#0C1B3A]/95 p-5 sm:p-8">
                <div
                  className="gold-hairline-top absolute inset-x-0 top-0 h-[2px]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C89B3C]/25 pb-5">
                  <div>
                    <p className="font-heading text-base font-extrabold tracking-tight text-white sm:text-lg">
                      {SITE_INFO.name.toUpperCase()}
                    </p>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E8C872]">
                      EST. {SITE_INFO.establishedYear} // PRADHIKARAN, NIGDI,
                      PUNE
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVerifiedVisible((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/55 bg-[#060E1F] px-3 py-1 font-mono text-[11px] font-semibold text-[#E8C872] transition-colors hover:border-[#E8C872] hover:bg-[#152952]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#E8C872]" />
                    ID: SKL-INT-2026-0418 · Verify
                  </button>
                </div>

                {verifiedVisible && (
                  <div className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#C89B3C]/45 bg-[#060E1F] px-3 py-2 text-xs font-semibold text-[#E8C872]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Verified Sample Credential · Validated by Skylark Academic
                      Registry
                    </span>
                  </div>
                )}

                <div className="py-6 text-center">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8C872]">
                    CERTIFICATE OF DOMAIN INTERNSHIP
                  </p>
                  <p className="mt-3 text-xs text-slate-300">
                    This credential is proudly awarded to
                  </p>
                  <p className="mt-1.5 bg-gradient-to-r from-[#DFB85C] via-[#F4DE9A] to-[#C89B3C] bg-clip-text font-heading text-2xl font-extrabold text-transparent sm:text-3xl">
                    Aarav Deshmukh
                  </p>
                  <div className="mx-auto mt-2.5 h-px w-48 bg-gradient-to-r from-transparent via-[#E8C872]/65 to-transparent" />
                  <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-slate-200 sm:text-sm">
                    for successfully completing the{" "}
                    <span className="font-semibold text-[#E8C872]">
                      Enterprise Java &amp; Spring Boot Domain Internship
                    </span>{" "}
                    with live RESTful API architecture, MySQL persistence,
                    weekly code reviews, and final capstone defense.
                  </p>
                </div>

                <div className="grid grid-cols-1 items-center gap-4 border-t border-[#C89B3C]/25 pt-5 text-center text-xs sm:grid-cols-3 sm:items-end sm:text-left">
                  <div>
                    <p className="font-mono font-semibold text-white">
                      MARCH 2026
                    </p>
                    <p className="text-[11px] text-slate-400">Date of Issue</p>
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    {/* Metallic Gold Foil Seal Badge */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E8C872] bg-gradient-to-br from-[#DFB85C] via-[#C89B3C] to-[#9E721D] text-[#060E1F] shadow-[0_6px_18px_rgba(200,155,60,0.45)]">
                      <Award className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col items-center rounded-lg border border-[#C89B3C]/35 bg-[#060E1F] px-2 py-1.5">
                      <QrCode className="h-6 w-6 text-[#E8C872]" />
                      <span className="font-mono text-[8px] font-semibold text-slate-300">
                        SCAN VERIFY
                      </span>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-heading font-bold text-[#E8C872]">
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
        </div>

        <Reveal delayMs={60} className="lg:col-span-5">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              VERIFIED CREDENTIAL ARCHITECTURE
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
              What Colleges &amp; MNC Recruiters Verify
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3D4B63] sm:text-base">
              Hover over the certificate foil or click the ID badge to test
              verification. Every credential carries auditable proof of work.
            </p>

            <ul className="mt-6 space-y-3">
              {EMPLOYER_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] p-3.5 text-sm text-[#0A162E]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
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
