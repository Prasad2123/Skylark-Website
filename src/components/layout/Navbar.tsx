"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
import { courses } from "@/data/courses";
import { NAV_LINKS } from "@/data/site";
import { LogoSlot } from "./LogoSlot";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    <header className="sticky top-0 z-50 w-full border-b border-[#DDDAD2] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <LogoSlot variant="light" />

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
                    className={`relative inline-flex items-center gap-1 py-2 text-sm transition-colors duration-150 ${
                      active
                        ? "font-semibold text-[#0D172A]"
                        : "font-medium text-[#334155] hover:text-[#0D172A]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        coursesMenuOpen ? "rotate-180 text-[#B88928]" : ""
                      }`}
                    />
                    {active && (
                      <span
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#B88928]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {coursesMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15, ease: LUXURY_EASE }}
                        className="absolute left-1/2 top-full z-50 w-[680px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3"
                        onMouseEnter={openCoursesMenu}
                        onMouseLeave={scheduleCloseCoursesMenu}
                      >
                        <div className="overflow-hidden rounded-md border border-[#DDDAD2] border-t-2 border-t-[#B88928] bg-white shadow-[0_14px_34px_-8px_rgba(10,22,40,0.16)]">
                          <div className="grid grid-cols-2 divide-x divide-[#DDDAD2]">
                            <div className="p-5">
                              <p className="border-l-2 border-[#B88928] pl-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                                Core Programming &amp; Databases
                              </p>
                              <div className="mt-3 divide-y divide-[#DDDAD2]">
                                {leftColumnCourses.map((course) => (
                                  <Link
                                    key={course.slug}
                                    href={`/courses/${course.slug}`}
                                    prefetch={true}
                                    onClick={() => setCoursesMenuOpen(false)}
                                    className="group block py-2.5 transition-colors duration-150 hover:bg-[#F9F8F5]"
                                  >
                                    <span className="block font-heading text-sm font-bold text-[#0D172A] group-hover:text-[#9E731D]">
                                      {course.title}
                                    </span>
                                    <span className="mt-0.5 block truncate font-mono text-[11px] text-[#64748B]">
                                      {course.duration} · {course.shortHighlight}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div className="p-5">
                              <p className="border-l-2 border-[#B88928] pl-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                                Analytics, Web &amp; Mobile
                              </p>
                              <div className="mt-3 divide-y divide-[#DDDAD2]">
                                {rightColumnCourses.map((course) => (
                                  <Link
                                    key={course.slug}
                                    href={`/courses/${course.slug}`}
                                    prefetch={true}
                                    onClick={() => setCoursesMenuOpen(false)}
                                    className="group block py-2.5 transition-colors duration-150 hover:bg-[#F9F8F5]"
                                  >
                                    <span className="block font-heading text-sm font-bold text-[#0D172A] group-hover:text-[#9E731D]">
                                      {course.title}
                                    </span>
                                    <span className="mt-0.5 block truncate font-mono text-[11px] text-[#64748B]">
                                      {course.duration} · {course.shortHighlight}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-[#DDDAD2] bg-[#F9F8F5] px-5 py-3">
                            <p className="text-xs text-[#334155]">
                              All programs include communication sessions and a domain internship.
                            </p>
                            <Link
                              href="/courses"
                              prefetch={true}
                              onClick={() => setCoursesMenuOpen(false)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2040] transition-colors hover:text-[#9E731D]"
                            >
                              <span>All Courses</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className={`relative py-2 text-sm transition-colors duration-150 ${
                  active
                    ? "font-semibold text-[#0D172A]"
                    : "font-medium text-[#334155] hover:text-[#0D172A]"
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#B88928]"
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
            className="btn-navy inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold"
          >
            <span>Register Now</span>
            <ArrowRight className="h-4 w-4 text-[#E5C36E]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#DDDAD2] bg-white p-2.5 text-[#0D172A] transition-colors hover:border-[#B88928] lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[#DDDAD2] bg-white lg:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col divide-y divide-[#DDDAD2] px-4 py-2 sm:px-6"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);

              if (link.href === "/courses") {
                return (
                  <div key={link.href} className="py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href="/courses"
                        prefetch={true}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 py-2.5 text-sm ${
                          active
                            ? "font-bold text-[#0D172A] underline decoration-[#B88928] decoration-2 underline-offset-8"
                            : "font-medium text-[#334155]"
                        }`}
                      >
                        Courses
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCoursesOpen((prev) => !prev)}
                        aria-label="Toggle courses list"
                        aria-expanded={mobileCoursesOpen}
                        className="p-2.5 text-[#334155]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileCoursesOpen ? "rotate-180 text-[#B88928]" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileCoursesOpen && (
                      <div className="mb-2 ml-2 space-y-1 border-l-2 border-[#B88928] pl-3">
                        {courses.map((course) => (
                          <Link
                            key={course.slug}
                            href={`/courses/${course.slug}`}
                            prefetch={true}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-xs text-[#334155]"
                          >
                            <span className="block font-semibold text-[#0D172A]">
                              {course.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#64748B]">
                              {course.duration} · {course.shortHighlight}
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
                  className={`py-3 text-sm transition-colors ${
                    active
                      ? "font-bold text-[#0D172A] underline decoration-[#B88928] decoration-2 underline-offset-8"
                      : "font-medium text-[#334155]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="py-4">
              <Link
                href="/contact#register"
                prefetch={true}
                onClick={() => setMobileOpen(false)}
                className="btn-navy flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold"
              >
                <span>Register Now</span>
                <ArrowRight className="h-4 w-4 text-[#E5C36E]" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
