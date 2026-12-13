"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Menu,
  Smartphone,
  X,
} from "lucide-react";
import { courses } from "@/data/courses";
import { NAV_LINKS } from "@/data/site";
import { LogoSlot } from "./LogoSlot";

const COURSE_ICONS: Record<string, typeof Code2> = {
  "logic-building-with-cpp": Cpu,
  "oops-and-enterprise-java": Code2,
  "database-mastery-with-mysql-cli": Database,
  "python-and-bi-analytics-suite": BarChart3,
  "full-stack-web-development": Globe,
  "frontend-engineering-with-angular": Layers,
  "android-app-development": Smartphone,
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setCoursesMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const openCoursesMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setCoursesMenuOpen(true);
  };

  const scheduleCloseCoursesMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setCoursesMenuOpen(false);
    }, 120);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const leftColumnCourses = courses.filter(
    (c) =>
      c.domain === "Programming & Core" || c.domain === "Database Engineering"
  );
  const rightColumnCourses = courses.filter(
    (c) =>
      c.domain === "Python & Data Analytics" ||
      c.domain === "Web & Mobile Engineering"
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <LogoSlot variant="light" />

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            if (link.href === "/courses") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={openCoursesMenu}
                  onMouseLeave={scheduleCloseCoursesMenu}
                >
                  <Link
                    href="/courses"
                    prefetch={true}
                    aria-expanded={coursesMenuOpen}
                    onClick={() => setCoursesMenuOpen(false)}
                    className={`relative inline-flex items-center gap-1 py-2 text-sm transition-colors ${
                      active
                        ? "font-bold text-[#0B1B32]"
                        : "font-medium text-slate-600 hover:text-[#0B1B32]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        coursesMenuOpen ? "rotate-180 text-[#0B1B32]" : ""
                      }`}
                    />
                    {active && (
                      <span
                        className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#0B1B32]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {/* 2-Column Ledgerflow-Style Hover Mega-Menu with Hover Bridge */}
                  {coursesMenuOpen && (
                    <div
                      className="absolute left-1/2 top-full z-50 w-[680px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3"
                      onMouseEnter={openCoursesMenu}
                      onMouseLeave={scheduleCloseCoursesMenu}
                    >
                      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl">
                        <div className="grid grid-cols-2 gap-6 p-6">
                          {/* Left Column: Programming & Core + Database Engineering */}
                          <div>
                            <p className="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Core Programming &amp; Databases
                            </p>
                            <div className="space-y-1.5">
                              {leftColumnCourses.map((course) => {
                                const Icon =
                                  COURSE_ICONS[course.slug] ?? Code2;
                                return (
                                  <Link
                                    key={course.slug}
                                    href={`/courses/${course.slug}`}
                                    prefetch={true}
                                    onClick={() => setCoursesMenuOpen(false)}
                                    className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B1B32] transition-colors group-hover:bg-[#0B1B32] group-hover:text-white">
                                      <Icon className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block font-heading text-sm font-bold text-[#0B1B32]">
                                        {course.title}
                                      </span>
                                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                                        {course.shortHighlight}
                                      </span>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          {/* Right Column: Python & Data Analytics + Web & Mobile */}
                          <div>
                            <p className="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Analytics, Web &amp; Mobile Engineering
                            </p>
                            <div className="space-y-1.5">
                              {rightColumnCourses.map((course) => {
                                const Icon =
                                  COURSE_ICONS[course.slug] ?? Globe;
                                return (
                                  <Link
                                    key={course.slug}
                                    href={`/courses/${course.slug}`}
                                    prefetch={true}
                                    onClick={() => setCoursesMenuOpen(false)}
                                    className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B1B32] transition-colors group-hover:bg-[#0B1B32] group-hover:text-white">
                                      <Icon className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block font-heading text-sm font-bold text-[#0B1B32]">
                                        {course.title}
                                      </span>
                                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                                        {course.shortHighlight}
                                      </span>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Bottom Footer Strip */}
                        <div className="flex items-center justify-between border-t border-slate-200/80 bg-cream/70 px-6 py-3.5">
                          <p className="text-xs font-medium text-slate-600">
                            Hands-on coding labs, soft skills &amp; verified
                            domain internships
                          </p>
                          <Link
                            href="/courses"
                            prefetch={true}
                            onClick={() => setCoursesMenuOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B32] transition-colors hover:text-coral"
                          >
                            Explore all courses
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className={`relative py-2 text-sm transition-colors ${
                  active
                    ? "font-bold text-[#0B1B32]"
                    : "font-medium text-slate-600 hover:text-[#0B1B32]"
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#0B1B32]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#register"
            prefetch={true}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-coral px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-coral-hover hover:shadow-md"
          >
            <span>Register Now</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-[#0B1B32] transition-colors hover:bg-slate-50 lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);

              if (link.href === "/courses") {
                return (
                  <div key={link.href} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href="/courses"
                        prefetch={true}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 rounded-lg px-3 py-2.5 text-sm ${
                          active
                            ? "font-bold text-[#0B1B32] underline decoration-2 underline-offset-8"
                            : "font-medium text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Courses
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCoursesOpen((prev) => !prev)}
                        aria-label="Toggle courses list"
                        aria-expanded={mobileCoursesOpen}
                        className="rounded-lg p-2.5 text-slate-600 hover:bg-slate-50"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileCoursesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileCoursesOpen && (
                      <div className="ml-3 space-y-1 border-l border-slate-200 pl-3 pb-2">
                        {courses.map((course) => (
                          <Link
                            key={course.slug}
                            href={`/courses/${course.slug}`}
                            prefetch={true}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1B32]"
                          >
                            <span className="block font-semibold text-[#0B1B32]">
                              {course.title}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {course.shortHighlight}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    active
                      ? "font-bold text-[#0B1B32] underline decoration-2 underline-offset-8"
                      : "font-medium text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact#register"
              prefetch={true}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-coral px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-coral-hover"
            >
              <span>Register Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
