import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { courses } from "@/data/courses";
import { NAV_LINKS, SITE_INFO } from "@/data/site";
import { LogoSlot } from "./LogoSlot";

export function Footer() {
  return (
    <footer className="w-full border-t border-[#23334F] bg-[#0A1628] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <LogoSlot variant="dark" />
            <p className="text-sm leading-relaxed text-slate-300">
              Teaching software engineering fundamentals, terminal databases,
              and technical communication in Pradhikaran, Nigdi since 2007.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E5C36E]">
              10,000+ Trained | Est. 2007
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={true}
                    className="text-sm text-slate-300 transition-colors duration-150 hover:text-[#E5C36E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    prefetch={true}
                    className="text-sm text-slate-300 transition-colors duration-150 hover:text-[#E5C36E]"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C36E]">
              Nigdi Campus
            </h3>
            <dl className="mt-4 space-y-3 text-sm text-slate-300">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Address
                </dt>
                <dd className="mt-0.5 leading-relaxed">{SITE_INFO.address}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Phone
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-white">
                  {SITE_INFO.phone} | {SITE_INFO.mobile}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Email
                </dt>
                <dd className="mt-0.5 text-xs text-white sm:text-sm">
                  {SITE_INFO.email}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#23334F] pt-8 md:flex-row md:items-center">
          <SocialLinks variant="dark" />
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-400">
            SECTOR-26, PRADHIKARAN, NIGDI, PUNE
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#23334F] pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
          </p>
          <p>{SITE_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
