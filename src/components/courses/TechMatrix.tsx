"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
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
    proficiency: "Mastery Level",
    useCase: "Pointers, memory layout, STL & dry-run problem solving",
  },
  {
    name: "Core Java",
    category: "Core & Backend",
    proficiency: "Production Grade",
    useCase: "OOP design, Collections, Multithreading & JDBC connectivity",
  },
  {
    name: "Spring",
    category: "Core & Backend",
    proficiency: "Enterprise Core",
    useCase: "Dependency injection, IoC containers & layered beans",
  },
  {
    name: "Spring Boot",
    category: "Core & Backend",
    proficiency: "Industry Standard",
    useCase: "REST APIs, Spring Data JPA & scalable microservices",
  },
  {
    name: "Python",
    category: "Data & BI",
    proficiency: "Applied Analytics",
    useCase: "Data cleaning, NumPy/Pandas pipelines & automation scripts",
  },
  {
    name: "Power BI",
    category: "Data & BI",
    proficiency: "BI Reporting",
    useCase: "Power Query ETL, Star Schema modeling & DAX KPI measures",
  },
  {
    name: "Tableau",
    category: "Data & BI",
    proficiency: "Visual Stories",
    useCase: "Interactive executive dashboards & regional trend maps",
  },
  {
    name: "HTML5 / CSS3",
    category: "Web & Mobile",
    proficiency: "Responsive UI",
    useCase: "Semantic layout, Flexbox, Grid & mobile-first breakpoints",
  },
  {
    name: "JavaScript",
    category: "Web & Mobile",
    proficiency: "ES6+ Deep Dive",
    useCase: "Async/Await, DOM state, Closures & REST API integration",
  },
  {
    name: "React.js",
    category: "Web & Mobile",
    proficiency: "Full-Stack UI",
    useCase: "Hooks, component architecture & single-page web apps",
  },
  {
    name: "Angular",
    category: "Web & Mobile",
    proficiency: "Enterprise SPA",
    useCase: "TypeScript modules, RxJS streams & reactive forms",
  },
  {
    name: "Android SDK",
    category: "Web & Mobile",
    proficiency: "Native Mobile",
    useCase: "Activities, RecyclerView, Room/SQLite & Retrofit APIs",
  },
  {
    name: "MySQL CLI",
    category: "Database & Tools",
    proficiency: "Terminal Mastery",
    useCase: "Schema normalization, complex joins, views & query tuning",
  },
  {
    name: "Git & GitHub",
    category: "Database & Tools",
    proficiency: "Daily Workflow",
    useCase: "Branching, pull requests, code reviews & portfolio releases",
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
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const items =
    activeCat === "All Stack"
      ? TECH_ITEMS
      : TECH_ITEMS.filter((item) => item.category === activeCat);

  return (
    <section className="border-b border-[#E3E0D8] bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                <Layers className="h-3.5 w-3.5 text-[#C89B3C]" />
                TECHNOLOGY STACK MATRIX
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
                14 Core Technologies Mastered Across Skylark
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#3D4B63] sm:text-base">
                Hover or tap any stack card to view its proficiency standard
                and real-world engineering use case.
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
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "border-[#C89B3C]/60 bg-[#0C1B3A] text-white"
                        : "border-[#E3E0D8] bg-white text-[#3D4B63] hover:border-[#C89B3C] hover:text-[#0A162E]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((tech, idx) => {
            const isActive = hoveredTech === tech.name;
            return (
              <Reveal key={tech.name} delayMs={(idx % 4) * 35}>
                <div
                  onMouseEnter={() => setHoveredTech(tech.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  onClick={() =>
                    setHoveredTech((prev) =>
                      prev === tech.name ? null : tech.name
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setHoveredTech((prev) =>
                        prev === tech.name ? null : tech.name
                      );
                    }
                  }}
                  className={`card-editorial flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 transition-all ${
                    isActive
                      ? "border-[#C89B3C] ring-2 ring-[#C89B3C]/20"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-[#0A162E]">
                        {tech.name}
                      </h3>
                      <span className="rounded-md border border-[#E9D7AD] bg-[#FBF6E9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]">
                        {tech.proficiency}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      {tech.category}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-[#F1EFEA] pt-3 text-xs leading-relaxed text-[#3D4B63]">
                    {tech.useCase}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
