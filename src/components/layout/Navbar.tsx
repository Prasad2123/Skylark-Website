"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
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
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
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
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
      className={`sticky top-0 z-50 w-full border-b border-[#E3E0D8]/80 bg-white/90 backdrop-blur-xl transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_-6px_rgba(6,14,31,0.12)]" : ""
      }`}
    >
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
                    className={`relative inline-flex items-center gap-1 py-2 text-sm transition-colors ${
                      active
                        ? "font-semibold text-[#0C1B3A]"
                        : "font-medium text-[#3D4B63] hover:text-[#0C1B3A]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        coursesMenuOpen ? "rotate-180 text-[#C89B3C]" : ""
                      }`}
                    />
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.25, ease: LUXURY_EASE }}
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#C89B3C]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {coursesMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: LUXURY_EASE }}
                        className="absolute left-1/2 top-full z-50 w-[700px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3"
                        onMouseEnter={openCoursesMenu}
                        onMouseLeave={scheduleCloseCoursesMenu}
                      >
                        <div className="overflow-hidden rounded-2xl border border-[#E3E0D8] bg-white shadow-[0_24px_54px_-12px_rgba(6,14,31,0.2)]">
                          <div
                            className="h-[2px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
                            aria-hidden="true"
                          />
                          <div className="grid grid-cols-2 gap-6 p-6">
                            <div>
                              <p className="mb-3 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0C1B3A]">
                                CORE PROGRAMMING &amp; DATABASES
                              </p>
                              <div className="space-y-1">
                                {leftColumnCourses.map((course) => {
                                  const Icon =
                                    COURSE_ICONS[course.slug] ?? Code2;
                                  return (
                                    <Link
                                      key={course.slug}
                                      href={`/courses/${course.slug}`}
                                      prefetch={true}
                                      onClick={() => setCoursesMenuOpen(false)}
                                      className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F8F7F4]"
                                    >
                                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C] transition-colors group-hover:border-[#0C1B3A] group-hover:bg-[#0C1B3A] group-hover:text-[#E8C872]">
                                        <Icon className="h-4 w-4" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block font-heading text-sm font-bold text-[#0A162E] transition-colors group-hover:text-[#0C1B3A]">
                                          {course.title}
                                        </span>
                                        <span className="mt-0.5 block truncate text-xs text-[#64748B]">
                                          {course.shortHighlight}
                                        </span>
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>

                            <div>
                              <p className="mb-3 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0C1B3A]">
                                ANALYTICS, WEB &amp; MOBILE
                              </p>
                              <div className="space-y-1">
                                {rightColumnCourses.map((course) => {
                                  const Icon =
                                    COURSE_ICONS[course.slug] ?? Globe;
                                  return (
                                    <Link
                                      key={course.slug}
                                      href={`/courses/${course.slug}`}
                                      prefetch={true}
                                      onClick={() => setCoursesMenuOpen(false)}
                                      className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F8F7F4]"
                                    >
                                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C] transition-colors group-hover:border-[#0C1B3A] group-hover:bg-[#0C1B3A] group-hover:text-[#E8C872]">
                                        <Icon className="h-4 w-4" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block font-heading text-sm font-bold text-[#0A162E] transition-colors group-hover:text-[#0C1B3A]">
                                          {course.title}
                                        </span>
                                        <span className="mt-0.5 block truncate text-xs text-[#64748B]">
                                          {course.shortHighlight}
                                        </span>
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-[#E3E0D8] bg-[#F8F7F4] px-6 py-3.5">
                            <p className="text-xs font-medium text-[#3D4B63]">
                              Hands-on coding labs, soft skills &amp; verified
                              domain internships
                            </p>
                            <Link
                              href="/courses"
                              prefetch={true}
                              onClick={() => setCoursesMenuOpen(false)}
                              className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#0C1B3A] transition-colors hover:text-[#A97E24]"
                            >
                              <span>Explore all courses</span>
                              <ArrowRight className="h-3.5 w-3.5 text-[#C89B3C] transition-transform group-hover:translate-x-0.5" />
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
                className={`relative py-2 text-sm transition-colors ${
                  active
                    ? "font-semibold text-[#0C1B3A]"
                    : "font-medium text-[#3D4B63] hover:text-[#0C1B3A]"
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#C89B3C]"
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
            className="btn-navy btn-gold-sheen group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <span>Register Now</span>
            <ArrowRight className="h-4 w-4 text-[#E8C872] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E3E0D8] bg-white p-2.5 text-[#0A162E] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9] lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Scroll Progress Hairline Bar in Brushed Gold */}
      {!prefersReduced && (
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#E8C872]"
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[#E3E0D8] bg-white lg:hidden">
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
                            ? "font-bold text-[#0C1B3A] underline decoration-[#C89B3C] decoration-2 underline-offset-8"
                            : "font-medium text-[#3D4B63] hover:bg-[#F8F7F4]"
                        }`}
                      >
                        Courses
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCoursesOpen((prev) => !prev)}
                        aria-label="Toggle courses list"
                        aria-expanded={mobileCoursesOpen}
                        className="rounded-lg p-2.5 text-[#3D4B63] hover:bg-[#F8F7F4]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileCoursesOpen ? "rotate-180 text-[#C89B3C]" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileCoursesOpen && (
                      <div className="ml-3 space-y-1 border-l border-[#E9D7AD] pb-2 pl-3">
                        {courses.map((course) => (
                          <Link
                            key={course.slug}
                            href={`/courses/${course.slug}`}
                            prefetch={true}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2.5 py-2 text-xs font-medium text-[#3D4B63] hover:bg-[#FBF6E9] hover:text-[#0A162E]"
                          >
                            <span className="block font-semibold text-[#0A162E]">
                              {course.title}
                            </span>
                            <span className="text-[11px] text-[#64748B]">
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
                      ? "font-bold text-[#0C1B3A] underline decoration-[#C89B3C] decoration-2 underline-offset-8"
                      : "font-medium text-[#3D4B63] hover:bg-[#F8F7F4]"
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
              className="btn-navy btn-gold-sheen mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <span>Register Now</span>
              <ArrowRight className="h-4 w-4 text-[#E8C872]" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
