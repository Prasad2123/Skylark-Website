import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CommunicationModule } from "@/components/courses/CommunicationModule";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { TechMatrix } from "@/components/courses/TechMatrix";
import { TrackComparison } from "@/components/courses/TrackComparison";

export const metadata: Metadata = {
  title: "Courses Catalog | Skylark Computer",
  description:
    "Browse job-ready courses in C++, Java Spring Boot, Python & BI Analytics, Full-Stack Web, Angular, Android, and MySQL CLI at Skylark Computer, Pune.",
};

export default function CoursesPage() {
  return (
    <>
      {/* Section 1: Compact Academic Catalog Header */}
      <section className="relative overflow-hidden border-b border-[#E3E0D8] bg-white py-10 sm:py-14">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              ACADEMIC PROGRAM CATALOG // 2026
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold leading-[1.12] text-[#0A162E] sm:text-4xl">
              Practical Engineering Syllabi Built Around Live Code
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#3D4B63]">
              Zero theoretical fluff. Every track combines hands-on lab builds,
              mandatory English communication training, and a mentored domain
              internship.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E3E0D8] bg-[#F8F7F4] shadow-card lg:col-span-4">
            <div
              className="h-[2.5px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />
            <div className="p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                INCLUDED IN EVERY COURSE
              </p>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#0A162E]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                  Industry-Aligned Practical Curriculum
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                  Mandatory Communication &amp; GD Clinics
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                  Verified Domain Internship Certificate
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sections 2 & 3: Interactive Track Recommender + PW-Style Course Catalog */}
      <CourseCatalog />

      {/* Section 4: Comprehensive Technology Stack Matrix */}
      <TechMatrix />

      {/* Section 5: Three-Track Learning Comparison Table */}
      <TrackComparison />

      {/* Section 6: Integrated Communication & Soft-Skills Breakdown */}
      <CommunicationModule />
    </>
  );
}
