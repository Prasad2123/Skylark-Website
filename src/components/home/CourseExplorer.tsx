"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Clock,
  Code2,
  Database,
  Download,
  Globe,
  Layers,
  MapPin,
  Search,
} from "lucide-react";
import { LUXURY_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { COURSE_DOMAINS, CourseDomain, courses } from "@/data/courses";

type DomainFilter = "All Programs" | CourseDomain;

const DOMAIN_ICONS: Record<DomainFilter, typeof Layers> = {
  "All Programs": Layers,
  "Programming & Core": Code2,
  "Python & Data Analytics": BarChart3,
  "Web & Mobile Engineering": Globe,
  "Database Engineering": Database,
};

export function CourseExplorer() {
  const router = useRouter();
  const { openSyllabusModal } = useSyllabusModal();
  const [selectedDomain, setSelectedDomain] =
    useState<DomainFilter>("All Programs");
  const [searchQuery, setSearchQuery] = useState("");

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Programs": courses.length };
    for (const domain of COURSE_DOMAINS) {
      counts[domain] = courses.filter((c) => c.domain === domain).length;
    }
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesDomain =
        selectedDomain === "All Programs" || course.domain === selectedDomain;
      if (!matchesDomain) return false;
      if (!query) return true;

      const haystack = [
        course.title,
        course.domain,
        course.shortHighlight,
        course.shortTagline,
        ...course.modules.flatMap((m) => [m.title, ...m.topics]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedDomain, searchQuery]);

  const domainOptions: DomainFilter[] = ["All Programs", ...COURSE_DOMAINS];

  return (
    <section id="course-explorer" className="bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                CAREER-FOCUSED CURRICULUM
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.15] text-[#0A162E] sm:text-3xl">
                Explore Industry-Aligned Courses
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#3D4B63] sm:text-base">
                Choose a domain to browse structured tracks. Every program
                includes communication coaching and a verified domain
                internship.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search C++, Java, Power BI, React..."
                aria-label="Search courses"
                className="w-full rounded-xl border border-[#E3E0D8] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0A162E] shadow-card placeholder:text-[#64748B] transition-all focus:border-[#0C1B3A] focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <aside className="min-w-0 lg:col-span-3" aria-label="Course Domains">
            <div className="rounded-2xl border border-[#E3E0D8] bg-white p-3 shadow-card">
              <p className="px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                DOMAINS
              </p>
              <div className="mt-1 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {domainOptions.map((domain) => {
                  const active = selectedDomain === domain;
                  const Icon = DOMAIN_ICONS[domain];
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setSelectedDomain(domain)}
                      className={`relative flex shrink-0 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? "font-bold text-[#0C1B3A]"
                          : "text-[#3D4B63] hover:bg-[#F8F7F4] hover:text-[#0A162E]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-domain-active"
                          transition={{ duration: 0.24, ease: LUXURY_EASE }}
                          className="absolute inset-0 rounded-xl border-l-[3px] border-l-[#C89B3C] bg-[#FBF6E9]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#C89B3C]" : "text-[#64748B]"
                          }`}
                        />
                        <span>{domain}</span>
                      </span>
                      <span
                        className={`relative z-10 rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                          active
                            ? "border border-[#E9D7AD] bg-white text-[#7D5B14] shadow-sm"
                            : "bg-[#F1EFEA] text-[#3D4B63]"
                        }`}
                      >
                        {domainCounts[domain]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            {filteredCourses.length === 0 ? (
              <div className="rounded-2xl border border-[#E3E0D8] bg-white p-12 text-center shadow-card">
                <p className="font-heading text-lg font-bold text-[#0A162E]">
                  No matching courses found
                </p>
                <p className="mt-1 text-sm text-[#3D4B63]">
                  Try clearing your search or switching back to All Programs.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomain("All Programs");
                    setSearchQuery("");
                  }}
                  className="btn-navy mt-4 rounded-xl px-4 py-2 text-sm font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {filteredCourses.map((course, idx) => (
                  <Reveal key={course.slug} delayMs={(idx % 4) * 55}>
                    <article
                      onClick={() => router.push(`/courses/${course.slug}`)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          router.push(`/courses/${course.slug}`);
                        }
                      }}
                      tabIndex={0}
                      role="link"
                      aria-label={`View ${course.title}`}
                      className="card-editorial group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-[#F1EFEA]">
                        <img
                          src={course.thumbnailImage}
                          alt={course.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#060E1F]/60 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <span className="absolute left-3 top-3 rounded-full border border-[#C89B3C]/45 bg-[#0C1B3A]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#E8C872] backdrop-blur-md">
                          {course.domain}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h3 className="font-heading text-xl font-bold text-[#0A162E] transition-colors group-hover:text-[#0C1B3A]">
                          {course.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#7D5B14]">
                          {course.shortHighlight}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs font-medium text-[#64748B]">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
                            {course.duration.toUpperCase()}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#0C1B3A]" />
                            Classroom &amp; Hybrid
                          </span>
                        </div>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#3D4B63]">
                          {course.shortTagline}
                        </p>

                        <div className="mt-5 border-t border-[#F1EFEA] pt-3.5">
                          <p className="text-xs font-medium text-[#64748B]">
                            Includes Soft Skills &amp; Internship ·{" "}
                            <span className="font-semibold text-[#0A162E]">
                              {course.handsOnProjects}
                            </span>
                          </p>

                          <div className="mt-4 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                            <Link
                              href={`/courses/${course.slug}`}
                              prefetch={true}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#0C1B3A]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#0C1B3A] transition-all duration-200 hover:border-[#C89B3C] hover:bg-[#FBF6E9] active:scale-[0.97]"
                            >
                              View Details
                              <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                            </Link>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                openSyllabusModal(course);
                              }}
                              className="btn-navy btn-gold-sheen inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
                            >
                              <Download className="h-4 w-4 text-[#E8C872]" />
                              Syllabus
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
