"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Download, Search } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { COURSE_DOMAINS, CourseDomain, courses } from "@/data/courses";

type DomainFilter = "All Programs" | CourseDomain;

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
    <section
      id="course-explorer"
      className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                01 / ACADEMIC PROGRAMS
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Structured Courses Built Around Live Code
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#334155] sm:text-base">
                Filter by domain or search a technology. Every track includes
                weekly communication practice and a guided domain internship.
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
                className="w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] py-2.5 pl-10 pr-4 text-sm text-[#0D172A] placeholder:text-[#64748B] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <aside className="min-w-0 lg:col-span-3" aria-label="Course Domains">
            <div className="rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-3">
              <p className="px-2.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Domains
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
            {filteredCourses.length === 0 ? (
              <div className="rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-12 text-center">
                <p className="font-heading text-lg font-bold text-[#0D172A]">
                  No matching courses found
                </p>
                <p className="mt-1 text-sm text-[#334155]">
                  Try clearing your search or switching back to All Programs.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomain("All Programs");
                    setSearchQuery("");
                  }}
                  className="btn-navy mt-4 rounded-md px-4 py-2 text-sm font-semibold"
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
                          {course.duration} &nbsp;|&nbsp; Classroom &amp; Hybrid
                          &nbsp;|&nbsp; Nigdi Campus
                        </p>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#334155]">
                          {course.shortTagline}
                        </p>

                        <div className="mt-5 border-t border-[#DDDAD2] pt-4">
                          <p className="text-xs text-[#64748B]">
                            Includes Soft Skills &amp; Internship &nbsp;|&nbsp;{" "}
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
                              View Details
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
