import type { Metadata } from "next";
import { CommunicationModule } from "@/components/courses/CommunicationModule";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { TechMatrix } from "@/components/courses/TechMatrix";
import { TrackComparison } from "@/components/courses/TrackComparison";

export const metadata: Metadata = {
  title: "Courses Catalog | Skylark Computer",
  description:
    "Browse courses in C++, Java Spring Boot, Python & BI Analytics, Full-Stack Web, Angular, Android, and MySQL CLI at Skylark Computer, Nigdi, Pune.",
};

export default function CoursesPage() {
  return (
    <>
      {/* Section 1: Editorial Catalog Header */}
      <section className="border-b border-[#DDDAD2] bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-8">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              01 / ACADEMIC CATALOG · 2026
            </p>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0D172A] sm:text-4xl">
              Technical Syllabi Built Around Lab Practice
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#334155]">
              Choose your starting track based on your current semester or job
              goal. Every program pairs coding labs and code reviews with
              weekly communication sessions and a domain internship.
            </p>
          </div>

          <div className="border-l-2 border-[#B88928] pl-5 lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              Included in Every Batch
            </p>
            <ul className="mt-3 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] text-xs font-medium text-[#0D172A]">
              <li className="py-2.5">80% hands-on lab coding &amp; dry runs</li>
              <li className="py-2.5">Weekly spoken English &amp; GD sessions</li>
              <li className="py-2.5">Guided domain internship &amp; certificate</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sections 2 & 3: Track Selector + PW-Style Course Catalog */}
      <CourseCatalog />

      {/* Section 4: Technology Stack Matrix */}
      <TechMatrix />

      {/* Section 5: Learning Pathway Comparison Table */}
      <TrackComparison />

      {/* Section 6: Integrated Communication & Soft-Skills Breakdown */}
      <CommunicationModule />
    </>
  );
}
