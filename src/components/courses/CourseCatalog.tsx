"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Download, Search } from "lucide-react";
import {
  DomainFilter,
  TrackFinder,
} from "@/components/courses/TrackFinder";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { COURSE_DOMAINS, courses } from "@/data/courses";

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
        ...course.tools,
        ...course.modules.flatMap((m) => [m.title, ...m.topics]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedDomain, searchQuery]);

  const domainOptions: DomainFilter[] = ["All Courses", ...COURSE_DOMAINS];

  return (
    <>
      <TrackFinder
        selectedDomain={selectedDomain}
        onSelectDomain={setSelectedDomain}
      />

      <section
        id="catalog-explorer"
        className="border-b border-[#DDDAD2] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses like C++, Java, Python, React, MySQL, Power BI..."
              aria-label="Search full courses catalog"
              className="w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] py-3.5 pl-12 pr-4 text-sm text-[#0D172A] placeholder:text-[#64748B] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none sm:text-base"
            />
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <aside className="min-w-0 lg:col-span-3" aria-label="Course Domains">
              <div className="rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-3 lg:sticky lg:top-24">
                <p className="px-2.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Filter by Domain
                </p>
                <div className="mt-1 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                  {domainOptions.map((domain) => {
                    const active = selectedDomain === domain;
                    return (
                      <button
                        key={domain}
                        type="button"
                        onClick={() => setSelectedDomain(domain)}
                        className={`flex shrink-0 items-center justify-between gap-3 rounded px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                          active
                            ? "border-l-2 border-l-[#B88928] bg-white font-bold text-[#0D172A]"
                            : "font-medium text-[#334155] hover:bg-white hover:text-[#0D172A]"
                        }`}
                      >
                        <span>{domain}</span>
                        <span
                          className={`font-mono text-xs ${
                            active ? "font-bold text-[#9E731D]" : "text-[#64748B]"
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
              <div className="mb-4 flex items-center justify-between text-xs text-[#64748B]">
                <span>
                  Showing{" "}
                  <strong className="font-mono text-[#0D172A]">
                    {filteredCourses.length}
                  </strong>{" "}
                  {filteredCourses.length === 1 ? "course" : "courses"}
                </span>
                {selectedDomain !== "All Courses" && (
                  <button
                    type="button"
                    onClick={() => setSelectedDomain("All Courses")}
                    className="font-mono font-semibold text-[#9E731D] hover:underline"
                  >
                    Clear filter
                  </button>
                )}
              </div>

              {filteredCourses.length === 0 ? (
                <div className="rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-12 text-center">
                  <p className="font-heading text-lg font-bold text-[#0D172A]">
                    No courses matched &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-[#334155]">
                    Try another keyword or reset to All Courses.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDomain("All Courses");
                      setSearchQuery("");
                    }}
                    className="btn-navy mt-4 rounded-md px-5 py-2.5 text-sm font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {filteredCourses.map((course, idx) => (
                    <Reveal key={course.slug} delayMs={(idx % 4) * 40}>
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
                        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-[#DDDAD2] bg-white transition-colors duration-150 hover:border-[#B88928] focus:outline-none focus:ring-2 focus:ring-[#B88928]"
                      >
                        <div className="aspect-video w-full overflow-hidden border-b border-[#DDDAD2] bg-[#F1EFEA]">
                          <img
                            src={course.thumbnailImage}
                            alt={course.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E731D]">
                            {course.domain}
                          </p>
                          <h3 className="mt-1.5 font-heading text-xl font-bold text-[#0D172A] transition-colors group-hover:text-[#0F2040]">
                            {course.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#334155]">
                            {course.shortHighlight}
                          </p>

                          <p className="mt-3 font-mono text-xs text-[#64748B]">
                            {course.duration} &nbsp;|&nbsp;{" "}
                            {course.modules.length} Modules &nbsp;|&nbsp;
                            Classroom / Hybrid
                          </p>

                          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#334155]">
                            {course.shortTagline}
                          </p>

                          <div className="mt-5 border-t border-[#DDDAD2] pt-4">
                            <p className="text-xs text-[#64748B]">
                              Soft Skills &amp; Internship Included &nbsp;|&nbsp;{" "}
                              <span className="font-semibold text-[#0D172A]">
                                {course.handsOnProjects}
                              </span>
                            </p>

                            <div className="mt-4 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                              <Link
                                href={`/courses/${course.slug}`}
                                prefetch={true}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#DDDAD2] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2040] transition-colors duration-150 hover:border-[#B88928]"
                              >
                                View Course
                                <ArrowRight className="h-4 w-4 text-[#B88928]" />
                              </Link>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                  openSyllabusModal(course);
                                }}
                                className="btn-navy inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold"
                              >
                                <Download className="h-4 w-4 text-[#E5C36E]" />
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
    </>
  );
}
