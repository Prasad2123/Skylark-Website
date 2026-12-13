"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";
import { courses } from "@/data/courses";
import { enquirySchema, requiredEmailSchema } from "@/lib/validation";

const BATCH_MODES = [
  "Classroom — Morning (8:30 AM – 11:30 AM)",
  "Classroom — Afternoon (12:00 PM – 3:00 PM)",
  "Classroom — Evening (6:00 PM – 8:00 PM)",
  "Hybrid (Live Online + Weekend Nigdi Lab)",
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
  const [batchTiming, setBatchTiming] = useState(BATCH_MODES[0]);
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
    <div className="rounded-2xl border border-[#E5E0D8] bg-white p-7 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            No Login Required
          </span>
          <h2 className="mt-1 font-heading text-2xl font-bold text-[#0B1B32]">
            Student Batch Registration
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0B1B32]">
          <ShieldCheck className="h-4 w-4 text-slate-600" />
          Free Demo Lecture Included
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-600">
        Fill in your details below to reserve your seat for the upcoming batch
        or request a one-on-one counseling call.
      </p>

      {submitted ? (
        <div className="mt-7 rounded-xl border border-[#E5E0D8] bg-cream p-7 text-center">
          <CheckCircle2 className="mx-auto h-11 w-11 text-[#0B1B32]" />
          <h3 className="mt-3 font-heading text-xl font-bold text-[#0B1B32]">
            Registration Request Confirmed!
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Thank you,{" "}
            <span className="font-semibold text-[#0B1B32]">{fullName}</span>.
            Our Nigdi campus admissions counselor will reach out to{" "}
            <span className="font-semibold text-[#0B1B32]">{mobile}</span>{" "}
            regarding{" "}
            <span className="font-semibold text-[#0B1B32]">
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
            className="mt-5 rounded-lg bg-[#0B1B32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#122645]"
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
            <div className="flex items-start gap-2 rounded-lg border border-coral/40 bg-coral/10 px-4 py-3 text-xs font-medium text-[#0B1B32]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
              className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-4 py-3 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-mobile"
                className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-4 py-3 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-4 py-3 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-course"
              className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
            >
              Select Course
            </label>
            <select
              id="reg-course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-4 py-3 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
            >
              {courses.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title} ({c.duration})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-timing"
              className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
            >
              Preferred Mode / Batch Timing
            </label>
            <select
              id="reg-timing"
              value={batchTiming}
              onChange={(e) => setBatchTiming(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-4 py-3 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
            >
              {BATCH_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-coral px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98] disabled:opacity-60"
          >
            {submitting
              ? "Submitting Registration..."
              : "Register for Next Batch"}
          </button>
        </form>
      )}
    </div>
  );
}
