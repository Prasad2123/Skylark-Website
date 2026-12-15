"use client";

import { Reveal } from "@/components/ui/MotionPrimitives";
import { CourseDomain } from "@/data/courses";

export type DomainFilter = "All Courses" | CourseDomain;

interface GoalOption {
  index: string;
  title: string;
  subtitle: string;
  domain: CourseDomain;
  tag: string;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    index: "01",
    title: "Enterprise Backend & Java",
    subtitle: "OOPs, Collections, JDBC, Spring, and Spring Boot APIs",
    domain: "Programming & Core",
    tag: "Core & Backend",
  },
  {
    index: "02",
    title: "Data Analytics & BI",
    subtitle: "Python, Pandas, Power BI DAX, and Tableau dashboards",
    domain: "Python & Data Analytics",
    tag: "Analytics & BI",
  },
  {
    index: "03",
    title: "Modern Web & Mobile Apps",
    subtitle: "HTML5, React.js, Angular SPA, and native Android Studio",
    domain: "Web & Mobile Engineering",
    tag: "Frontend & Mobile",
  },
  {
    index: "04",
    title: "Database Engineering",
    subtitle: "MySQL CLI, 3NF schemas, complex joins, and EXPLAIN tuning",
    domain: "Database Engineering",
    tag: "SQL Terminal",
  },
];

interface TrackFinderProps {
  selectedDomain: DomainFilter;
  onSelectDomain: (domain: DomainFilter) => void;
}

export function TrackFinder({
  selectedDomain,
  onSelectDomain,
}: TrackFinderProps) {
  const handleSelect = (domain: CourseDomain) => {
    const next = selectedDomain === domain ? "All Courses" : domain;
    onSelectDomain(next);
    const catalogEl = document.getElementById("catalog-explorer");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F9F8F5] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                02 / PICK BY GOAL
              </p>
              <h2 className="mt-2 font-heading text-xl font-extrabold text-[#0D172A] sm:text-2xl">
                Choose a Technical Direction
              </h2>
            </div>
            {selectedDomain !== "All Courses" && (
              <button
                type="button"
                onClick={() => onSelectDomain("All Courses")}
                className="self-start rounded-md border border-[#DDDAD2] bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#0F2040] transition-colors hover:border-[#B88928]"
              >
                Show All Courses
              </button>
            )}
          </div>
        </Reveal>

        <div className="mt-6 grid divide-y divide-[#DDDAD2] overflow-hidden rounded-md border border-[#DDDAD2] bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {GOAL_OPTIONS.map((goal) => {
            const isSelected = selectedDomain === goal.domain;
            return (
              <button
                key={goal.title}
                type="button"
                onClick={() => handleSelect(goal.domain)}
                className={`flex h-full w-full flex-col justify-between p-5 text-left transition-colors duration-150 ${
                  isSelected
                    ? "border-t-2 border-t-[#B88928] bg-[#F1EFEA]"
                    : "bg-white hover:bg-[#F9F8F5]"
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-lg font-bold text-[#B88928]">
                      {goal.index}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                      {goal.tag}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-base font-bold text-[#0D172A]">
                    {goal.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                    {goal.subtitle}
                  </p>
                </div>

                <span
                  className={`mt-4 inline-flex font-mono text-[11px] font-bold uppercase tracking-wider ${
                    isSelected ? "text-[#9E731D]" : "text-[#0F2040]"
                  }`}
                >
                  {isSelected ? "Filter Active ✓" : "Filter Track →"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
