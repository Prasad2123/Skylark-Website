"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface TechItem {
  name: string;
  category: "Core & Backend" | "Data & BI" | "Web & Mobile" | "Database & Tools";
  proficiency: string;
  useCase: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "C++",
    category: "Core & Backend",
    proficiency: "Logic Foundation",
    useCase: "Pointers, stack/heap layout, STL, and dry-run problem solving",
  },
  {
    name: "Core Java",
    category: "Core & Backend",
    proficiency: "Production Base",
    useCase: "OOP architecture, Collections, Multithreading, and JDBC",
  },
  {
    name: "Spring",
    category: "Core & Backend",
    proficiency: "Enterprise Core",
    useCase: "Dependency injection, IoC containers, and layered beans",
  },
  {
    name: "Spring Boot",
    category: "Core & Backend",
    proficiency: "Backend Standard",
    useCase: "REST APIs, Spring Data JPA, validation, and services",
  },
  {
    name: "Python",
    category: "Data & BI",
    proficiency: "Applied Analytics",
    useCase: "Data cleaning, NumPy/Pandas pipelines, and automation scripts",
  },
  {
    name: "Power BI",
    category: "Data & BI",
    proficiency: "BI Reporting",
    useCase: "Power Query ETL, star schema modeling, and DAX KPI measures",
  },
  {
    name: "Tableau",
    category: "Data & BI",
    proficiency: "Visual Reporting",
    useCase: "Interactive executive workbooks and regional trend sheets",
  },
  {
    name: "HTML5 / CSS3",
    category: "Web & Mobile",
    proficiency: "Responsive UI",
    useCase: "Semantic markup, Flexbox, CSS Grid, and responsive layouts",
  },
  {
    name: "JavaScript",
    category: "Web & Mobile",
    proficiency: "ES6+ Core",
    useCase: "Async/Await, DOM state, closures, and Fetch API flows",
  },
  {
    name: "React.js",
    category: "Web & Mobile",
    proficiency: "Frontend UI",
    useCase: "Hooks, component composition, routing, and state handling",
  },
  {
    name: "Angular",
    category: "Web & Mobile",
    proficiency: "Enterprise SPA",
    useCase: "TypeScript modules, RxJS observables, and reactive forms",
  },
  {
    name: "Android SDK",
    category: "Web & Mobile",
    proficiency: "Native Mobile",
    useCase: "Activities, RecyclerView, Room/SQLite, and Retrofit APIs",
  },
  {
    name: "MySQL CLI",
    category: "Database & Tools",
    proficiency: "Terminal Mastery",
    useCase: "3NF normalization, multi-table joins, views, and EXPLAIN tuning",
  },
  {
    name: "Git & GitHub",
    category: "Database & Tools",
    proficiency: "Daily Workflow",
    useCase: "Branching, pull requests, trainer reviews, and project history",
  },
];

const CATEGORIES = [
  "All Stack",
  "Core & Backend",
  "Data & BI",
  "Web & Mobile",
  "Database & Tools",
] as const;

export function TechMatrix() {
  const [activeCat, setActiveCat] =
    useState<(typeof CATEGORIES)[number]>("All Stack");

  const items =
    activeCat === "All Stack"
      ? TECH_ITEMS
      : TECH_ITEMS.filter((item) => item.category === activeCat);

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                03 / TECHNOLOGIES COVERED
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                14 Languages, Frameworks &amp; Tools Taught in Lab
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#334155] sm:text-base">
                Filter by category to inspect the exact tools students practice
                on campus machines.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = activeCat === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCat(category)}
                    className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? "border-[#0F2040] bg-[#0F2040] text-white"
                        : "border-[#DDDAD2] bg-white text-[#334155] hover:border-[#B88928] hover:text-[#0D172A]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 overflow-hidden rounded-md border border-[#DDDAD2] bg-white">
          <div className="grid divide-y divide-[#DDDAD2] sm:grid-cols-2 lg:grid-cols-3">
            {items.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col justify-between border-[#DDDAD2] p-5 sm:border-r"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                      {tech.name}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#9E731D]">
                      {tech.proficiency}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
                    {tech.category}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#334155]">
                    {tech.useCase}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
