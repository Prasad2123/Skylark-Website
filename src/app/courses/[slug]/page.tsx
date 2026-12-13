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
} from "lucide-react";
import { CourseCurriculumAccordion } from "@/components/courses/CourseCurriculumAccordion";
import { DownloadSyllabusButton } from "@/components/courses/DownloadSyllabusButton";
import { Reveal } from "@/components/ui/Reveal";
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
    {
      label: "Duration",
      value: course.duration,
      icon: Clock,
    },
    {
      label: "Training Mode",
      value: course.mode,
      icon: MapPin,
    },
    {
      label: "Hands-On Projects",
      value: course.handsOnProjects,
      icon: FolderGit2,
    },
    {
      label: "Soft Skills Module",
      value: "Communication & Mock Interviews Included",
      icon: MessageSquare,
    },
    {
      label: "Internship & Credential",
      value: "Domain Internship with Verified Certificate",
      icon: Award,
    },
  ];

  return (
    <div className="bg-cream py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/courses"
          prefetch={true}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B32] transition-colors hover:text-slate-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses Catalog
        </Link>

        {/* High-Resolution Banner + Overview Header */}
        <div className="mt-6 rounded-2xl border border-[#E5E0D8] bg-white">
          <div className="relative h-64 w-full overflow-hidden rounded-t-2xl sm:h-80">
            <img
              src={course.detailBannerImage}
              alt={course.title}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B1B32]/90 via-[#0B1B32]/45 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-8 sm:left-8 sm:right-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-block rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#0B1B32]">
                  {course.domain}
                </span>
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-cream backdrop-blur-sm">
                  {course.shortHighlight}
                </span>
              </div>
              <h1 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-cream/90 sm:text-base">
                {course.shortTagline}
              </p>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-start">
            {/* Main Content Column */}
            <div className="min-w-0 lg:col-span-8">
              <section aria-labelledby="highlights-heading">
                <h2
                  id="highlights-heading"
                  className="font-heading text-xl font-bold text-[#0B1B32]"
                >
                  Program Key Highlights
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {keyHighlights.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-3.5 rounded-xl border border-[#E5E0D8] bg-cream/60 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0B1B32]/25 hover:shadow-md"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D8] bg-white text-[#0B1B32]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#0B1B32]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="mt-10" aria-labelledby="curriculum-heading">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="curriculum-heading"
                    className="font-heading text-xl font-bold text-[#0B1B32]"
                  >
                    Course Curriculum &amp; Modules
                  </h2>
                  <span className="text-xs font-semibold text-slate-500">
                    {course.modules.length} Structured Modules
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">
                  Click any module below to inspect the detailed topics and lab
                  drills covered in class.
                </p>
                <div className="mt-5">
                  <CourseCurriculumAccordion modules={course.modules} />
                </div>
              </section>
            </div>

            {/* Sticky Sidebar Card on Desktop */}
            <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
              <div className="space-y-5 rounded-2xl border border-[#E5E0D8] bg-cream p-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Enroll &amp; Brochure
                  </span>
                  <h2 className="mt-1 font-heading text-lg font-bold text-[#0B1B32]">
                    Start Your Skill Upgrade
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Every batch is mentored by industry-exposed trainers at our
                    Pradhikaran, Nigdi campus and online hybrid labs.
                  </p>
                </div>

                <div className="space-y-2.5 border-y border-[#E5E0D8] py-4">
                  <div className="flex items-start gap-2.5 text-sm text-[#0B1B32]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1B32]" />
                    <span>Communication &amp; Soft Skills module included</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-[#0B1B32]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1B32]" />
                    <span>Domain Internship &amp; Verified Certificate</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-[#0B1B32]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1B32]" />
                    <span>Weekly code reviews &amp; MNC mock interviews</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <DownloadSyllabusButton
                    course={course}
                    label="Download Course Syllabus"
                    variant="coral"
                  />
                  <Link
                    href={`/contact?course=${course.slug}#register`}
                    prefetch={true}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#0B1B32] bg-white px-5 py-3 text-sm font-semibold text-[#0B1B32] transition-colors hover:bg-[#0B1B32] hover:text-white"
                  >
                    Register for Next Batch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Related Courses Section */}
        <section className="mt-14" aria-labelledby="related-courses-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Continue Exploring
              </span>
              <h2
                id="related-courses-heading"
                className="mt-1 font-heading text-2xl font-bold text-[#0B1B32]"
              >
                Related Programs at Skylark
              </h2>
            </div>
            <Link
              href="/courses"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] hover:underline"
            >
              View All Programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCourses.map((related, idx) => (
              <Reveal key={related.slug} delayMs={idx * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0B1B32]/25 hover:shadow-lg">
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                    <img
                      src={related.thumbnailImage}
                      alt={related.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-slate-200/80 bg-white/95 px-3 py-1 text-xs font-semibold text-[#0B1B32]">
                      {related.domain}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold text-slate-600">
                      {related.duration} · {related.shortHighlight}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0B1B32]">
                      {related.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {related.shortTagline}
                    </p>
                    <Link
                      href={`/courses/${related.slug}`}
                      prefetch={true}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] hover:underline"
                    >
                      View Course
                      <ArrowRight className="h-4 w-4" />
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
