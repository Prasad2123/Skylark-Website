import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
    { label: "Duration", value: course.duration },
    { label: "Training Mode", value: course.mode },
    { label: "Practical Output", value: course.handsOnProjects },
    {
      label: "Communication Sessions",
      value: "Weekly spoken English, GDs & mock interviews included",
    },
    {
      label: "Internship & Credential",
      value: "Guided domain internship with verified certificate",
    },
  ];

  return (
    <div className="bg-[#F9F8F5] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/courses"
          prefetch={true}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F2040] transition-colors hover:text-[#9E731D]"
        >
          <ArrowLeft className="h-4 w-4 text-[#B88928]" />
          Back to Courses Catalog
        </Link>

        {/* Section 1: Clean 2-Column Course Header */}
        <div className="mt-6 rounded-md border border-[#DDDAD2] bg-white p-6 sm:p-8">
          <div className="grid items-center gap-8 border-b border-[#DDDAD2] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                {course.domain}
              </p>
              <h1 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                {course.shortTagline}
              </p>
              <p className="mt-4 font-mono text-xs text-[#64748B]">
                {course.duration} &nbsp;|&nbsp; {course.shortHighlight} &nbsp;|&nbsp;{" "}
                {course.handsOnProjects}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-1.5">
                <img
                  src={course.detailBannerImage}
                  alt={course.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Main Content Column */}
            <div className="min-w-0 lg:col-span-8">
              {/* Outcome Mini-Ledger */}
              <div className="grid grid-cols-3 divide-x divide-[#DDDAD2] border-y border-[#DDDAD2] bg-[#F9F8F5] py-4">
                <div className="px-4">
                  <p className="font-mono text-lg font-bold text-[#0D172A] sm:text-xl">
                    <AnimatedCounter target={10000} suffix="+" />
                  </p>
                  <p className="text-[11px] text-[#64748B] sm:text-xs">
                    Skylark Alumni
                  </p>
                </div>
                <div className="px-4">
                  <p className="font-mono text-lg font-bold text-[#0D172A] sm:text-xl">
                    <AnimatedCounter target={80} suffix="%" />
                  </p>
                  <p className="text-[11px] text-[#64748B] sm:text-xs">
                    Lab Practice
                  </p>
                </div>
                <div className="px-4">
                  <p className="font-mono text-lg font-bold text-[#9E731D] sm:text-xl">
                    <AnimatedCounter target={94} suffix="%" />
                  </p>
                  <p className="text-[11px] text-[#64748B] sm:text-xs">
                    Interview Ready
                  </p>
                </div>
              </div>

              {/* Key Program Highlights Ledger */}
              <section className="mt-8" aria-labelledby="highlights-heading">
                <h2
                  id="highlights-heading"
                  className="font-heading text-xl font-bold text-[#0D172A]"
                >
                  Program Specifications
                </h2>
                <dl className="mt-4 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2]">
                  {keyHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="grid gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline"
                    >
                      <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B] sm:col-span-4">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#0D172A] sm:col-span-8">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Section 2: Skill Transformation Matrix */}
              <SkillOutcomes outcomes={course.skillOutcomes} />

              {/* Section 3: Module-by-Module Syllabus Accordion */}
              <section className="mt-10" aria-labelledby="curriculum-heading">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                      DETAILED SYLLABUS
                    </p>
                    <h2
                      id="curriculum-heading"
                      className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
                    >
                      Course Curriculum &amp; Modules
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#64748B]">
                    {course.modules.length} Modules
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#334155]">
                  Expand any module below to review the exact topics and lab
                  assignments covered in batch sessions.
                </p>
                <div className="mt-5">
                  <CourseCurriculumAccordion modules={course.modules} />
                </div>
              </section>

              {/* Section 4: Capstone Projects */}
              <CapstoneProjects projects={course.projects} />

              {/* Section 5: Tools, IDEs & Environment Setup */}
              <section className="mt-10" aria-labelledby="tools-heading">
                <div className="rounded-md border border-[#23334F] bg-[#0A1628] p-6 text-white">
                  <h2
                    id="tools-heading"
                    className="font-heading text-base font-bold text-white"
                  >
                    Tools, IDEs &amp; Lab Environment
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    Installed and practiced directly inside our Nigdi computer
                    labs:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {course.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[#23334F] bg-[#0F2040] px-3 py-1.5 font-mono text-xs font-medium text-[#E5C36E]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Section 6: Target Job Roles */}
              <CareerRoles
                roles={course.careerRoles}
                tools={course.tools}
                shortHighlight={course.shortHighlight}
              />
            </div>

            {/* Sticky Sidebar Card */}
            <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
              <div className="rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-[#F9F8F5] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  ADMISSIONS &amp; SYLLABUS
                </p>
                <h2 className="mt-1 font-heading text-lg font-bold text-[#0D172A]">
                  Join the Next Batch
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                  Every cohort is taught at our Pradhikaran, Nigdi campus and in
                  hybrid lab mode.
                </p>

                <ul className="mt-5 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] text-xs font-medium text-[#0D172A]">
                  <li className="py-2.5">
                    Weekly communication &amp; GD practice included
                  </li>
                  <li className="py-2.5">
                    Guided domain internship &amp; verified certificate
                  </li>
                  <li className="py-2.5">
                    Code reviews &amp; mock technical/HR interviews
                  </li>
                </ul>

                <div className="mt-5 flex flex-col gap-3">
                  <DownloadSyllabusButton
                    course={course}
                    label="Download Course Syllabus"
                    variant="primary"
                  />
                  <Link
                    href={`/contact?course=${course.slug}#register`}
                    prefetch={true}
                    className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
                  >
                    <span>Register for Next Batch</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Section 7: Related Courses */}
        <section className="mt-14" aria-labelledby="related-courses-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                RELATED PROGRAMS
              </p>
              <h2
                id="related-courses-heading"
                className="mt-2 font-heading text-2xl font-bold text-[#0D172A]"
              >
                Other Tracks at Skylark
              </h2>
            </div>
            <Link
              href="/courses"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2040] hover:text-[#9E731D]"
            >
              View All Programs
              <ArrowRight className="h-4 w-4 text-[#B88928]" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCourses.map((related, idx) => (
              <Reveal key={related.slug} delayMs={idx * 40}>
                <article className="group flex h-full flex-col overflow-hidden rounded-md border border-[#DDDAD2] bg-white transition-colors duration-150 hover:border-[#B88928]">
                  <div className="aspect-video w-full overflow-hidden border-b border-[#DDDAD2] bg-[#F1EFEA]">
                    <img
                      src={related.thumbnailImage}
                      alt={related.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E731D]">
                      {related.domain}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0D172A]">
                      {related.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#64748B]">
                      {related.duration} | {related.shortHighlight}
                    </p>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#334155]">
                      {related.shortTagline}
                    </p>
                    <Link
                      href={`/courses/${related.slug}`}
                      prefetch={true}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2040] hover:text-[#9E731D]"
                    >
                      View Course
                      <ArrowRight className="h-4 w-4 text-[#B88928]" />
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
