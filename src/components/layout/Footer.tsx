import Link from "next/link";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { courses } from "@/data/courses";
import { NAV_LINKS, SITE_INFO } from "@/data/site";
import { LogoSlot } from "./LogoSlot";

export function Footer() {
  return (
    <footer className="w-full bg-[#0B1B32] text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <LogoSlot variant="dark" />
            <p className="text-sm leading-relaxed text-cream/80">
              Empowering students and graduates since 2007 with industry-exposed
              trainers, hands-on engineering labs, and structured MNC placement
              support.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-[#122645] px-3 py-1 text-xs font-medium text-cream">
                <CheckCircle2 className="h-3.5 w-3.5 text-cream/80" />
                Phone Verified
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-[#122645] px-3 py-1 text-xs font-medium text-cream">
                <CheckCircle2 className="h-3.5 w-3.5 text-cream/80" />
                Email Verified
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-cream">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={true}
                    className="text-sm text-cream/80 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-cream">
              Career Programs
            </h3>
            <ul className="mt-4 space-y-2.5">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    prefetch={true}
                    className="text-sm text-cream/80 transition-colors hover:text-white hover:underline"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-cream">
              Pune Campus
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cream/75" />
                <span className="leading-relaxed">{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cream/75" />
                <span>{SITE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cream/75" />
                <span>{SITE_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-8 md:flex-row md:items-center">
          <SocialLinks variant="dark" />
          <p className="text-xs text-cream/70">
            Established 2007 · 10,000+ Candidates Trained · Nigdi, Pune
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-cream/10 pt-6 text-xs text-cream/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
          </p>
          <p>{SITE_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
