"use client";

import { BarChart3, Code2, Compass, Database, Globe } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CourseDomain } from "@/data/courses";

export type DomainFilter = "All Courses" | CourseDomain;

interface GoalOption {
  title: string;
  subtitle: string;
  domain: CourseDomain;
  badge: string;
  icon: typeof Code2;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    title: "Enterprise Backend & Java",
    subtitle: "OOPs, Collections, JDBC, Spring & Spring Boot APIs",
    domain: "Programming & Core",
    badge: "MNC BACKEND",
    icon: Code2,
  },
  {
    title: "Data Analytics & BI",
    subtitle: "Python, Pandas, Power BI DAX & Tableau Dashboards",
    domain: "Python & Data Analytics",
    badge: "ANALYTICS",
    icon: BarChart3,
  },
  {
    title: "Modern Web & Mobile Apps",
    subtitle: "HTML5, React.js, Angular SPA & Native Android Studio",
    domain: "Web & Mobile Engineering",
    badge: "FRONTEND & APP",
    icon: Globe,
  },
  {
    title: "Core Programming & Database",
    subtitle: "C++ Logic Building, MySQL CLI Joins, Indexing & Views",
    domain: "Database Engineering",
    badge: "FOUNDATION & SQL",
    icon: Database,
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
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                <Compass className="h-3.5 w-3.5 text-[#C89B3C]" />
                TRACK RECOMMENDER
              </span>
              <h2 className="mt-1.5 font-heading text-xl font-extrabold text-[#0A162E] sm:text-2xl">
                Find Your Ideal Career Track
              </h2>
            </div>
            {selectedDomain !== "All Courses" && (
              <button
                type="button"
                onClick={() => onSelectDomain("All Courses")}
                className="self-start rounded-lg border border-[#E3E0D8] bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#0C1B3A] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
              >
                Show All Courses
              </button>
            )}
          </div>
        </Reveal>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GOAL_OPTIONS.map((goal, idx) => {
            const Icon = goal.icon;
            const isSelected = selectedDomain === goal.domain;
            return (
              <Reveal key={goal.title} delayMs={idx * 45}>
                <button
                  type="button"
                  onClick={() => handleSelect(goal.domain)}
                  className={`flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#C89B3C] bg-[#FBF6E9] shadow-card-hover"
                      : "border-[#E3E0D8] bg-white shadow-card hover:-translate-y-0.5 hover:border-[#C89B3C]/60 hover:shadow-card-hover"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isSelected
                            ? "border-[#C89B3C] bg-[#0C1B3A] text-[#E8C872]"
                            : "border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-[#E9D7AD] bg-[#FBF6E9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]">
                        {goal.badge}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-heading text-base font-bold text-[#0A162E]">
                      {goal.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#3D4B63]">
                      {goal.subtitle}
                    </p>
                  </div>

                  <span
                    className={`mt-4 inline-flex font-mono text-[11px] font-semibold ${
                      isSelected ? "text-[#0C1B3A]" : "text-[#64748B]"
                    }`}
                  >
                    {isSelected ? "FILTER ACTIVE ✓" : "FILTER TRACK →"}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
