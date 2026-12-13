import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FolderGit2,
  MapPin,
  MessageSquare,
  Terminal,
} from "lucide-react";
import { CapstoneProjects } from "@/components/course-detail/CapstoneProjects";
import { CareerRoles } from "@/components/course-detail/CareerRoles";
import { SkillOutcomes } from "@/components/course-detail/SkillOutcomes";
import { CourseCurriculumAccordion } from "@/components/courses/CourseCurriculumAccordion";
import { DownloadSyllabusButton } from "@/components/courses/DownloadSyllabusButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { courses, getCourseBySlug } from "@/data/courses";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found | Skylark Computer" };
  return {
    title: `${course.title} | Skylark Computer`,
    description: course.shortTagline,
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const sameDomain = courses.filter(
    (c) => c.domain === course.domain && c.slug !== course.slug
  );
  const otherCourses = courses.filter(
    (c) => c.domain !== course.domain && c.slug !== course.slug
  );
  const relatedCourses = [...sameDomain, ...otherCourses].slice(0, 3);

  const keyHighlights = [
    { label: "DURATION", value: course.duration, icon: Clock },
    { label: "TRAINING MODE", value: course.mode, icon: MapPin },
    { label: "HANDS-ON PROJECTS", value: course.handsOnProjects, icon: FolderGit2 },
    {
      label: "SOFT SKILLS MODULE",
      value: "Communication & Mock Interviews Included",
      icon: MessageSquare,
    },
    {
      label: "INTERNSHIP & CREDENTIAL",
      value: "Domain Internship with Verified Certificate",
      icon: Award,
    },
  ];

  return (
    <div className="bg-[#F8F7F4] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/courses"
          prefetch={true}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C1B3A] transition-colors hover:text-[#A97E24]"
        >
          <ArrowLeft className="h-4 w-4 text-[#C89B3C]" />
          Back to Courses Catalog
        </Link>

        {/* Section 1: High-Resolution Banner + Sticky Action Sidebar */}
        <div className="mt-6 rounded-3xl border border-[#E3E0D8] bg-white shadow-card">
          <div className="relative h-64 w-full overflow-hidden rounded-t-3xl bg-[#060E1F] sm:h-80">
            <img
              src={course.detailBannerImage}
              alt={course.title}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#060E1F]/95 via-[#060E1F]/60 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-8 sm:left-8 sm:right-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-block rounded-full border border-[#C89B3C]/45 bg-[#0C1B3A]/90 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E8C872] backdrop-blur-md">
                  {course.domain}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-slate-100 backdrop-blur-md">
                  {course.shortHighlight}
                </span>
              </div>
              <h1 className="mt-3 font-heading text-2xl font-extrabold leading-[1.1] text-white sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {course.shortTagline}
              </p>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-start">
            {/* Main Content Column */}
            <div className="min-w-0 lg:col-span-8">
              {/* Outcome Mini-Stats */}
              <div className="grid grid-cols-3 gap-3 rounded-2xl border border-[#E3E0D8] bg-[#F8F7F4] p-4">
                <div>
                  <p className="font-mono text-lg font-extrabold text-[#0A162E] sm:text-xl">
                    <AnimatedCounter target={10000} suffix="+" />
                  </p>
                  <p className="text-[11px] text-[#64748B] sm:text-xs">
                    Skylark Alumni
                  </p>
                </div>
                <div className="border-x border-[#E3E0D8] px-3">
                  <p className="font-mono text-lg font-extrabold text-[#0C1B3A] sm:text-xl">
                    <AnimatedCounter target={100} suffix="%" />
                  </p>
                  <p className="text-[11px] text-[#64748B] sm:text-xs">
                    Hands-On Labs
                  </p>
                </div>
                <div className="pl-2">
                  <p className="font-mono text-lg font-extrabold text-[#7D5B14] sm:text-xl">
                    <AnimatedCounter target={94} suffix="%" />
                  </p>
                  <p className="text-[11px] text-[#64748B] sm:text-xs">
                    Interview Ready
                  </p>
                </div>
              </div>

              {/* Key Program Highlights */}
              <section className="mt-8" aria-labelledby="highlights-heading">
                <h2
                  id="highlights-heading"
                  className="font-heading text-xl font-bold text-[#0A162E]"
                >
                  Program Key Highlights
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {keyHighlights.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="card-editorial flex items-start gap-3.5 rounded-xl bg-[#F8F7F4] p-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#0A162E]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Section 2: Skill Transformation Matrix (Before vs After) */}
              <SkillOutcomes outcomes={course.skillOutcomes} />

              {/* Section 3: Module-by-Module Syllabus Accordion */}
              <section className="mt-10" aria-labelledby="curriculum-heading">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="curriculum-heading"
                    className="font-heading text-xl font-bold text-[#0A162E]"
                  >
                    Course Curriculum &amp; Modules
                  </h2>
                  <span className="font-mono text-xs font-semibold text-[#64748B]">
                    {course.modules.length} STRUCTURED MODULES
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#3D4B63]">
                  Click any module below to inspect the detailed topics and lab
                  drills covered in class.
                </p>
                <div className="mt-5">
                  <CourseCurriculumAccordion modules={course.modules} />
                </div>
              </section>

              {/* Section 4: 3 Capstone Projects Showcase */}
              <CapstoneProjects projects={course.projects} />

              {/* Section 5: Tools, IDEs & Environment Setup Strip */}
              <section className="mt-10" aria-labelledby="tools-heading">
                <div className="bg-sovereign-band overflow-hidden rounded-2xl border border-[#C89B3C]/30 text-white shadow-dark-card">
                  <div
                    className="gold-hairline-top h-[1.5px] w-full"
                    aria-hidden="true"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-[#E8C872]" />
                      <h2
                        id="tools-heading"
                        className="font-heading text-base font-bold text-white"
                      >
                        Tools, IDEs &amp; Lab Environment Setup
                      </h2>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">
                      Configured and practiced daily inside Skylark computer
                      labs:
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {course.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-[#C89B3C]/30 bg-[#0C1B3A] px-3 py-1.5 font-mono text-xs font-medium text-[#E8C872]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 6: Target Job Roles & Career Progression Cards */}
              <CareerRoles
                roles={course.careerRoles}
                tools={course.tools}
                shortHighlight={course.shortHighlight}
              />
            </div>

            {/* Sticky Sidebar Card with 2px Burnished Gold Top Accent Strip */}
            <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-[#E3E0D8] bg-[#F8F7F4] shadow-card">
                <div
                  className="h-[2.5px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
                  aria-hidden="true"
                />
                <div className="space-y-5 p-6">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                      ENROLL &amp; BROCHURE
                    </span>
                    <h2 className="mt-1 font-heading text-lg font-bold text-[#0A162E]">
                      Start Your Skill Upgrade
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#3D4B63]">
                      Every batch is mentored by industry-exposed trainers at our
                      Pradhikaran, Nigdi campus and online hybrid labs.
                    </p>
                  </div>

                  <div className="space-y-2.5 border-y border-[#E3E0D8] py-4">
                    <div className="flex items-start gap-2.5 text-sm text-[#0A162E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                      <span>Communication &amp; Soft Skills module included</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm text-[#0A162E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                      <span>Domain Internship &amp; Verified Certificate</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm text-[#0A162E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                      <span>Weekly code reviews &amp; MNC mock interviews</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <DownloadSyllabusButton
                      course={course}
                      label="Download Course Syllabus"
                      variant="primary"
                    />
                    <Link
                      href={`/contact?course=${course.slug}#register`}
                      prefetch={true}
                      className="btn-gold btn-gold-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                    >
                      <span>Register for Next Batch</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Section 7: Related Courses in Adjacent Domains */}
        <section className="mt-14" aria-labelledby="related-courses-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                CONTINUE EXPLORING
              </span>
              <h2
                id="related-courses-heading"
                className="mt-1 font-heading text-2xl font-bold text-[#0A162E]"
              >
                Related Programs at Skylark
              </h2>
            </div>
            <Link
              href="/courses"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C1B3A] hover:text-[#A97E24]"
            >
              View All Programs
              <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCourses.map((related, idx) => (
              <Reveal key={related.slug} delayMs={idx * 60}>
                <article className="card-editorial group flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative aspect-video w-full overflow-hidden bg-[#F1EFEA]">
                    <img
                      src={related.thumbnailImage}
                      alt={related.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-[#C89B3C]/45 bg-[#0C1B3A]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#E8C872] backdrop-blur-md">
                      {related.domain}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-xs font-semibold text-[#7D5B14]">
                      {related.duration.toUpperCase()} · {related.shortHighlight}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0A162E] transition-colors group-hover:text-[#0C1B3A]">
                      {related.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3D4B63]">
                      {related.shortTagline}
                    </p>
                    <Link
                      href={`/courses/${related.slug}`}
                      prefetch={true}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C1B3A] hover:text-[#A97E24]"
                    >
                      View Course
                      <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
