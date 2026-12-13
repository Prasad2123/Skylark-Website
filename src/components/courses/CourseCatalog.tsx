"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Clock,
  Code2,
  Database,
  Download,
  Globe,
  LayoutGrid,
  MapPin,
  Search,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { COURSE_DOMAINS, CourseDomain, courses } from "@/data/courses";

type DomainFilter = "All Courses" | CourseDomain;

const DOMAIN_ICONS: Record<DomainFilter, typeof LayoutGrid> = {
  "All Courses": LayoutGrid,
  "Programming & Core": Code2,
  "Python & Data Analytics": BarChart3,
  "Web & Mobile Engineering": Globe,
  "Database Engineering": Database,
};

export function CourseCatalog() {
  const router = useRouter();
  const { openSyllabusModal } = useSyllabusModal();
  const [selectedDomain, setSelectedDomain] =
    useState<DomainFilter>("All Courses");
  const [searchQuery, setSearchQuery] = useState("");

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Courses": courses.length };
    for (const domain of COURSE_DOMAINS) {
      counts[domain] = courses.filter((c) => c.domain === domain).length;
    }
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesDomain =
        selectedDomain === "All Courses" || course.domain === selectedDomain;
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

  const domainOptions: DomainFilter[] = ["All Courses", ...COURSE_DOMAINS];

  return (
    <section className="bg-cream py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Full-Width Search Bar */}
        <div className="rounded-2xl border border-[#E5E0D8] bg-white p-3 sm:p-4">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses like C++, Java, Python, React, MySQL..."
              aria-label="Search courses"
              className="w-full rounded-xl border border-[#E5E0D8] bg-cream/50 py-3.5 pl-12 pr-4 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20 sm:text-base"
            />
          </div>
        </div>

        {/* PW-Style Split Layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Vertical Sidebar / Mobile Scrollable Pills */}
          <aside className="min-w-0 lg:col-span-3" aria-label="Course Domains">
            <div className="rounded-2xl border border-[#E5E0D8] bg-white p-3 lg:sticky lg:top-24">
              <p className="hidden px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-500 lg:block">
                Course Domains
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1 lg:mt-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {domainOptions.map((domain) => {
                  const active = selectedDomain === domain;
                  const Icon = DOMAIN_ICONS[domain];
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setSelectedDomain(domain)}
                      className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#0B1B32] text-white shadow-sm"
                          : "text-[#0B1B32] hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-cream" : "text-slate-500"
                          }`}
                        />
                        <span>{domain}</span>
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          active
                            ? "bg-white/15 text-white"
                            : "bg-slate-100 text-slate-700"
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

          {/* Right Panel: Fully Clickable Course Cards */}
          <div className="min-w-0 lg:col-span-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-600">
                Showing{" "}
                <span className="font-bold text-[#0B1B32]">
                  {filteredCourses.length}
                </span>{" "}
                {filteredCourses.length === 1 ? "program" : "programs"}
                {selectedDomain !== "All Courses" && (
                  <span>
                    {" "}
                    in{" "}
                    <span className="font-semibold text-[#0B1B32]">
                      {selectedDomain}
                    </span>
                  </span>
                )}
              </p>
              {(selectedDomain !== "All Courses" || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomain("All Courses");
                    setSearchQuery("");
                  }}
                  className="text-xs font-semibold text-[#0B1B32] underline hover:text-slate-600"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredCourses.length === 0 ? (
              <div className="rounded-2xl border border-[#E5E0D8] bg-white p-12 text-center">
                <p className="font-heading text-lg font-bold text-[#0B1B32]">
                  No matching courses found
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Try searching another technology keyword or switch back to All
                  Courses.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomain("All Courses");
                    setSearchQuery("");
                  }}
                  className="mt-4 rounded-lg bg-[#0B1B32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#122645]"
                >
                  Show All Courses
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {filteredCourses.map((course, idx) => (
                  <Reveal key={course.slug} delayMs={(idx % 4) * 50}>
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
                      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#0B1B32]"
                    >
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img
                          src={course.thumbnailImage}
                          alt={course.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-3 top-3 rounded-full border border-slate-200/80 bg-white/95 px-3 py-1 text-xs font-semibold text-[#0B1B32] shadow-sm">
                          {course.domain}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#0B1B32]" />
                            {course.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#0B1B32]" />
                            Classroom &amp; Hybrid
                          </span>
                        </div>

                        <h2 className="mt-3 font-heading text-xl font-bold text-[#0B1B32]">
                          {course.title}
                        </h2>

                        <p className="mt-1 text-xs font-semibold text-slate-700">
                          {course.shortHighlight}
                        </p>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                          {course.shortTagline}
                        </p>

                        <div className="mt-5 border-t border-[#E5E0D8] pt-3.5">
                          <p className="text-xs font-medium text-slate-600">
                            Includes Soft Skills &amp; Domain Internship ·{" "}
                            <span className="font-semibold text-[#0B1B32]">
                              {course.handsOnProjects}
                            </span>
                          </p>

                          <div className="mt-4 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                            <Link
                              href={`/courses/${course.slug}`}
                              prefetch={true}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#0B1B32] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1B32] transition-colors hover:bg-[#0B1B32] hover:text-white"
                            >
                              View Course
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                openSyllabusModal(course);
                              }}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-coral px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98]"
                            >
                              <Download className="h-4 w-4" />
                              Download Syllabus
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
