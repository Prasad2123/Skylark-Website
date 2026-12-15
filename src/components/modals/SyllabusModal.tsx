"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Download, X } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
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

  const showUnlockedView = isSessionUnlocked || downloadedNow;

  const handleClose = () => {
    setErrorMsg("");
    setDownloadedNow(false);
    closeSyllabusModal();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeCourse) return;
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
          data.error ?? "Unable to prepare syllabus. Please try again."
        );
        return;
      }

      markSessionUnlocked();
      setDownloadedNow(true);
      triggerSyllabusFileDownload(activeCourse.slug);
    } catch {
      setErrorMsg("Network error while preparing syllabus. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {activeCourse && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0A1628]/75 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-syllabus-modal-title"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white shadow-[0_20px_44px_-12px_rgba(10,22,40,0.3)]"
          >
            <div className="p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="border-l-2 border-[#B88928] pl-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    COURSE SYLLABUS PDF
                  </p>
                  <h2
                    id="global-syllabus-modal-title"
                    className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
                  >
                    {activeCourse.title}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-[#64748B]">
                    {activeCourse.domain} | {activeCourse.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close syllabus modal"
                  className="rounded p-1.5 text-[#64748B] transition-colors hover:bg-[#F1EFEA] hover:text-[#0D172A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {showUnlockedView ? (
                <div className="mt-6 rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-5 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#B88928]" />
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0D172A]">
                    Syllabus Ready &amp; Downloading
                  </h3>
                  <p className="mt-1.5 text-sm text-[#334155]">
                    Your PDF syllabus for{" "}
                    <span className="font-semibold text-[#0D172A]">
                      {activeCourse.title}
                    </span>{" "}
                    has started downloading. You can download any additional
                    course syllabus during this session.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        triggerSyllabusFileDownload(activeCourse.slug)
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#DDDAD2] bg-white px-4 py-2 text-sm font-semibold text-[#0F2040] transition-colors hover:border-[#B88928]"
                    >
                      <Download className="h-4 w-4 text-[#B88928]" />
                      Download Again
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-navy inline-flex items-center justify-center rounded-md px-5 py-2 text-sm font-semibold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <p className="text-sm text-[#334155]">
                    Enter your details once to download the complete
                    module-by-module PDF syllabus for this session.
                  </p>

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
                    <div className="rounded-md border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="syl-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
                      className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#0D172A] placeholder:text-[#64748B]/70 transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="syl-mobile"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
                      className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 font-mono text-sm text-[#0D172A] placeholder:text-[#64748B]/70 transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="syl-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
                      className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#0D172A] placeholder:text-[#64748B]/70 transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-navy inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold disabled:opacity-60"
                  >
                    <Download className="h-4 w-4 text-[#E5C36E]" />
                    {submitting
                      ? "Preparing Syllabus..."
                      : "Download Syllabus PDF"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
