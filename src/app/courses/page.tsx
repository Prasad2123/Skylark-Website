import type { Metadata } from "next";
import { CourseCatalog } from "@/components/courses/CourseCatalog";

export const metadata: Metadata = {
  title: "Courses Catalog | Skylark Computer",
  description:
    "Browse job-ready courses in C++, Java Spring Boot, Python & BI Analytics, Full-Stack Web, Angular, Android, and MySQL CLI at Skylark Computer, Pune.",
};

export default function CoursesPage() {
  return (
    <>
      <section className="border-b border-[#E5E0D8] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Program Catalog
          </span>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0B1B32] sm:text-4xl">
            Structured Technical Programs for Every Career Stage
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            From foundational logic building in C++ to enterprise Java,
            full-stack web engineering, and analytics — every track integrates
            communication coaching and a verified domain internship.
          </p>
        </div>
      </section>
      <CourseCatalog />
    </>
  );
}
