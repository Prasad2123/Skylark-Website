"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { courses } from "@/data/courses";
import { enquirySchema, requiredEmailSchema } from "@/lib/validation";

const COURSE_OPTIONS = courses.map((c) => ({
  value: c.slug,
  label: `${c.title} (${c.duration})`,
  sublabel: `${c.domain} · ${c.shortHighlight}`,
}));

const BATCH_MODE_OPTIONS = [
  {
    value: "Classroom — Morning (8:30 AM – 11:30 AM)",
    label: "Classroom — Morning (8:30 AM – 11:30 AM)",
    sublabel: "Weekday Lab Cohort · Nigdi Campus",
  },
  {
    value: "Classroom — Afternoon (12:00 PM – 3:00 PM)",
    label: "Classroom — Afternoon (12:00 PM – 3:00 PM)",
    sublabel: "College-Friendly Slot · Nigdi Campus",
  },
  {
    value: "Classroom — Evening (6:00 PM – 8:00 PM)",
    label: "Classroom — Evening (6:00 PM – 8:00 PM)",
    sublabel: "Working & Final-Year Slot · Nigdi Campus",
  },
  {
    value: "Hybrid (Live Online + Weekend Nigdi Lab)",
    label: "Hybrid (Live Online + Weekend Nigdi Lab)",
    sublabel: "Live Stream + Saturday/Sunday Mentorship",
  },
];

export function StudentRegistrationForm() {
  const searchParams = useSearchParams();
  const initialCourseSlug = searchParams.get("course");

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.slug ?? "");
  const [batchTiming, setBatchTiming] = useState(BATCH_MODE_OPTIONS[0].value);
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    if (
      initialCourseSlug &&
      courses.some((c) => c.slug === initialCourseSlug)
    ) {
      setSelectedCourse(initialCourseSlug);
    }
  }, [initialCourseSlug]);

  const selectedCourseTitle =
    courses.find((c) => c.slug === selectedCourse)?.title ?? selectedCourse;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const emailCheck = requiredEmailSchema.safeParse(email);
    if (!emailCheck.success) {
      setErrorMsg(emailCheck.error.issues[0]?.message ?? "Invalid email.");
      return;
    }

    const validation = enquirySchema.safeParse({
      formType: "registration",
      fullName,
      mobile,
      email: emailCheck.data,
      course: selectedCourse,
      batchTiming,
      website_url: honeypot,
    });

    if (!validation.success) {
      setErrorMsg(
        validation.error.issues[0]?.message ?? "Please check your inputs."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ?? "Unable to submit registration. Please try again."
        );
        return;
      }
      try {
        window.sessionStorage.setItem("skylark_enquiry_submitted", "true");
      } catch {
        // Ignore storage errors
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error while submitting registration.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="overflow-visible rounded-2xl border border-[#E3E0D8] bg-white shadow-card">
      <div
        className="h-[3px] w-full rounded-t-2xl bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
        aria-hidden="true"
      />
      <div className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
              NO LOGIN REQUIRED
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-[#0A162E]">
              Student Batch Registration
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 text-xs font-semibold text-[#7D5B14]">
            <ShieldCheck className="h-4 w-4 text-[#C89B3C]" />
            Free Demo Lecture Included
          </span>
        </div>
        <p className="mt-2 text-sm text-[#3D4B63]">
          Fill in your details below to reserve your seat for the upcoming
          batch or request a one-on-one counseling call.
        </p>

        {submitted ? (
          <div className="mt-7 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] p-7 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-[#C89B3C]" />
            <h3 className="mt-3 font-heading text-xl font-bold text-[#0A162E]">
              Registration Request Confirmed!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
              Thank you,{" "}
              <span className="font-semibold text-[#0A162E]">{fullName}</span>.
              Our Nigdi campus admissions counselor will reach out to{" "}
              <span className="font-mono font-semibold text-[#0A162E]">
                {mobile}
              </span>{" "}
              regarding{" "}
              <span className="font-semibold text-[#0A162E]">
                {selectedCourseTitle}
              </span>{" "}
              ({batchTiming}).
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setErrorMsg("");
                setFullName("");
                setMobile("");
                setEmail("");
                setHoneypot("");
              }}
              className="btn-navy mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              Submit Another Registration
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="reg-website-url">Website URL</label>
              <input
                id="reg-website-url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="reg-name"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
              >
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                maxLength={80}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Snehal Kulkarni"
                className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-4 py-3 text-sm text-[#0A162E] placeholder:text-[#64748B] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-mobile"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
                >
                  10-Digit Mobile Number
                </label>
                <input
                  id="reg-mobile"
                  type="tel"
                  required
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="9822054100"
                  className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-4 py-3 font-mono text-sm text-[#0A162E] placeholder:text-[#64748B] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
                >
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-4 py-3 text-sm text-[#0A162E] placeholder:text-[#64748B] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                />
              </div>
            </div>

            <CustomSelect
              id="reg-course"
              label="Select Course"
              value={selectedCourse}
              onChange={setSelectedCourse}
              options={COURSE_OPTIONS}
              leadingIcon={<BookOpen className="h-4 w-4" />}
            />

            <CustomSelect
              id="reg-timing"
              label="Preferred Mode / Batch Timing"
              value={batchTiming}
              onChange={setBatchTiming}
              options={BATCH_MODE_OPTIONS}
              leadingIcon={<Clock className="h-4 w-4" />}
            />

            <button
              type="submit"
              disabled={submitting}
              className="btn-navy btn-gold-sheen w-full rounded-xl px-6 py-3.5 text-sm font-semibold disabled:opacity-60"
            >
              {submitting
                ? "Submitting Registration..."
                : "Register for Next Batch"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
