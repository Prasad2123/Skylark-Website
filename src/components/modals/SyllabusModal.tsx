"use client";

import { FormEvent, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Download, Lock, X } from "lucide-react";
import {
  triggerSyllabusFileDownload,
  useSyllabusModal,
} from "@/context/SyllabusContext";
import { syllabusLeadSchema } from "@/lib/validation";

export function SyllabusModal() {
  const {
    activeCourse,
    isSessionUnlocked,
    closeSyllabusModal,
    markSessionUnlocked,
  } = useSyllabusModal();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [downloadedNow, setDownloadedNow] = useState(false);

  useEffect(() => {
    setErrorMsg("");
    setDownloadedNow(false);
  }, [activeCourse]);

  if (!activeCourse) return null;

  const showUnlockedView = isSessionUnlocked || downloadedNow;

  const handleClose = () => {
    setErrorMsg("");
    setDownloadedNow(false);
    closeSyllabusModal();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const validation = syllabusLeadSchema.safeParse({
      fullName,
      mobile,
      email,
      courseSlug: activeCourse.slug,
      website_url: honeypot,
    });

    if (!validation.success) {
      setErrorMsg(
        validation.error.issues[0]?.message ?? "Please check your details."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/syllabus-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ?? "Unable to unlock syllabus. Please try again."
        );
        return;
      }

      markSessionUnlocked();
      setDownloadedNow(true);
      triggerSyllabusFileDownload(activeCourse.slug);
    } catch {
      setErrorMsg("Network error while unlocking syllabus. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/70 p-3 backdrop-blur-[2px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-syllabus-modal-title"
    >
      <div className="my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-borderSoft bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0B1B32]">
              <Lock className="h-3.5 w-3.5 text-slate-600" />
              Course Syllabus PDF
            </span>
            <h2
              id="global-syllabus-modal-title"
              className="mt-2.5 font-heading text-xl font-bold text-[#0B1B32]"
            >
              {activeCourse.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-600">
              {activeCourse.domain} · {activeCourse.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close syllabus modal"
            className="rounded-lg p-1.5 text-slate-body hover:bg-cream hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {showUnlockedView ? (
          <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-cream p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#0B1B32]" />
            <h3 className="mt-3 font-heading text-lg font-bold text-navy">
              Syllabus Ready &amp; Downloading
            </h3>
            <p className="mt-1.5 text-sm text-slate-body">
              Your PDF syllabus for{" "}
              <span className="font-semibold text-navy">
                {activeCourse.title}
              </span>{" "}
              has started downloading. You can now download any additional
              course syllabus in this session.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => triggerSyllabusFileDownload(activeCourse.slug)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B1B32] bg-white px-4 py-2 text-sm font-semibold text-[#0B1B32] hover:bg-[#0B1B32] hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download Again
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center rounded-lg bg-coral px-5 py-2 text-sm font-semibold text-white hover:bg-coral-hover"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <p className="text-sm text-slate-body">
              Enter your details once to unlock and download the complete
              module-by-module PDF syllabus for this session.
            </p>

            {/* Anti-bot Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="syl-website-url">Website URL</label>
              <input
                id="syl-website-url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-lg border border-coral/40 bg-coral/10 px-3.5 py-2.5 text-xs font-medium text-navy">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="syl-name"
                className="block text-xs font-semibold uppercase tracking-wide text-navy"
              >
                Full Name *
              </label>
              <input
                id="syl-name"
                type="text"
                required
                maxLength={80}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rohan Patil"
                className="mt-1.5 w-full rounded-lg border border-borderSoft bg-cream/40 px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-body/60 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
              />
            </div>

            <div>
              <label
                htmlFor="syl-mobile"
                className="block text-xs font-semibold uppercase tracking-wide text-navy"
              >
                10-Digit Mobile Number *
              </label>
              <input
                id="syl-mobile"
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
                className="mt-1.5 w-full rounded-lg border border-borderSoft bg-cream/40 px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-body/60 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
              />
            </div>

            <div>
              <label
                htmlFor="syl-email"
                className="block text-xs font-semibold uppercase tracking-wide text-navy"
              >
                Email Address (Optional)
              </label>
              <input
                id="syl-email"
                type="email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-borderSoft bg-cream/40 px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-body/60 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-coral px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98] disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {submitting
                ? "Unlocking Syllabus..."
                : "Unlock & Download Syllabus (PDF)"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
