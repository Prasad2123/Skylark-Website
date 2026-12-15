"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { courses } from "@/data/courses";
import { enquirySchema, requiredEmailSchema } from "@/lib/validation";

const COURSE_OPTIONS = courses.map((c) => ({
  value: c.slug,
  label: `${c.title} (${c.duration})`,
  sublabel: `${c.domain} | ${c.shortHighlight}`,
}));

const BATCH_MODE_OPTIONS = [
  {
    value: "Classroom | Morning (8:30 AM - 11:30 AM)",
    label: "Classroom | Morning (8:30 AM - 11:30 AM)",
    sublabel: "Weekday Lab Cohort · Nigdi Campus",
  },
  {
    value: "Classroom | Afternoon (12:00 PM - 3:00 PM)",
    label: "Classroom | Afternoon (12:00 PM - 3:00 PM)",
    sublabel: "College-Friendly Slot · Nigdi Campus",
  },
  {
    value: "Classroom | Evening (6:00 PM - 8:00 PM)",
    label: "Classroom | Evening (6:00 PM - 8:00 PM)",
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
    <div className="overflow-visible rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DDDAD2] pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              NO LOGIN REQUIRED
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-[#0D172A]">
              Student Batch Registration
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold text-[#9E731D]">
            Free Demo Lecture Included
          </span>
        </div>
        <p className="mt-3 text-sm text-[#334155]">
          Fill in your details below to book a demo lecture or reserve a seat
          for the next cohort.
        </p>

        {submitted ? (
          <div className="mt-7 rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-7 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#B88928]" />
            <h3 className="mt-3 font-heading text-xl font-bold text-[#0D172A]">
              Registration Request Confirmed
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">
              Thank you,{" "}
              <span className="font-semibold text-[#0D172A]">{fullName}</span>.
              Our Nigdi campus admissions counselor will reach out to{" "}
              <span className="font-mono font-semibold text-[#0D172A]">
                {mobile}
              </span>{" "}
              regarding{" "}
              <span className="font-semibold text-[#0D172A]">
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
              className="btn-navy mt-5 rounded-md px-5 py-2.5 text-sm font-semibold"
            >
              Submit Another Registration
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
              <div className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-900">
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="reg-name"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
                className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-4 py-3 text-sm text-[#0D172A] placeholder:text-[#64748B] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-mobile"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
                  className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-4 py-3 font-mono text-sm text-[#0D172A] placeholder:text-[#64748B] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
                  className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-4 py-3 text-sm text-[#0D172A] placeholder:text-[#64748B] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <CustomSelect
              id="reg-course"
              label="Select Course"
              value={selectedCourse}
              onChange={setSelectedCourse}
              options={COURSE_OPTIONS}
            />

            <CustomSelect
              id="reg-timing"
              label="Preferred Mode / Batch Timing"
              value={batchTiming}
              onChange={setBatchTiming}
              options={BATCH_MODE_OPTIONS}
            />

            <button
              type="submit"
              disabled={submitting}
              className="btn-navy w-full rounded-md px-6 py-3.5 text-sm font-semibold disabled:opacity-60"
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
