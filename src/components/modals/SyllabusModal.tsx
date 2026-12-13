"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Download, Lock, X } from "lucide-react";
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
    <AnimatePresence>
      {activeCourse && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#060E1F]/70 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-syllabus-modal-title"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E3E0D8] bg-white shadow-2xl"
          >
            <div
              className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />
            <div className="p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                    <Lock className="h-3 w-3 text-[#C89B3C]" />
                    COURSE SYLLABUS PDF
                  </span>
                  <h2
                    id="global-syllabus-modal-title"
                    className="mt-2.5 font-heading text-xl font-bold text-[#0A162E]"
                  >
                    {activeCourse.title}
                  </h2>
                  <p className="mt-1 font-mono text-xs font-medium text-[#64748B]">
                    {activeCourse.domain} ·{" "}
                    {activeCourse.duration.toUpperCase()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close syllabus modal"
                  className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#0A162E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {showUnlockedView ? (
                <div className="mt-6 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] p-5 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#C89B3C]" />
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0A162E]">
                    Syllabus Ready &amp; Downloading
                  </h3>
                  <p className="mt-1.5 text-sm text-[#3D4B63]">
                    Your PDF syllabus for{" "}
                    <span className="font-semibold text-[#0A162E]">
                      {activeCourse.title}
                    </span>{" "}
                    has started downloading. You can now download any
                    additional course syllabus in this session.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        triggerSyllabusFileDownload(activeCourse.slug)
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0C1B3A]/25 bg-white px-4 py-2 text-sm font-semibold text-[#0C1B3A] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
                    >
                      <Download className="h-4 w-4 text-[#C89B3C]" />
                      Download Again
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-navy btn-gold-sheen inline-flex items-center justify-center rounded-xl px-5 py-2 text-sm font-semibold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <p className="text-sm text-[#3D4B63]">
                    Enter your details once to unlock and download the complete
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
                    <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="syl-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                      className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A162E] placeholder:text-[#64748B]/60 transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="syl-mobile"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                      className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-sm text-[#0A162E] placeholder:text-[#64748B]/60 transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="syl-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                      className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A162E] placeholder:text-[#64748B]/60 transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-navy btn-gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
                  >
                    <Download className="h-4 w-4 text-[#E8C872]" />
                    {submitting
                      ? "Unlocking Syllabus..."
                      : "Unlock & Download PDF"}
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
