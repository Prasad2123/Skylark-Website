"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Headset, X } from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { courses } from "@/data/courses";
import { SITE_INFO } from "@/data/site";
import { enquirySchema } from "@/lib/validation";

type WidgetMode = "closed" | "prompt" | "form";

const AUTO_POPUP_INTERVAL_MS = 60_000;
const ENQUIRY_SUBMITTED_KEY = "skylark_enquiry_submitted";

const COURSE_OPTIONS = courses.map((c) => ({
  value: c.slug,
  label: c.title,
  sublabel: `${c.domain} | ${c.duration}`,
}));

export function FloatingEnquiryButton() {
  const { activeCourse } = useSyllabusModal();
  const [mode, setMode] = useState<WidgetMode>("closed");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [courseSlug, setCourseSlug] = useState(courses[0]?.slug ?? "");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoPopup = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    timerRef.current = setTimeout(() => {
      try {
        if (window.sessionStorage.getItem(ENQUIRY_SUBMITTED_KEY) === "true") {
          return;
        }
      } catch {
        // Ignore storage errors
      }

      const hasOpenDialog = Boolean(document.querySelector('[role="dialog"]'));
      const activeEl = document.activeElement;
      const activeTag = activeEl?.tagName.toLowerCase();
      const isTyping =
        activeTag === "input" ||
        activeTag === "textarea" ||
        activeEl?.getAttribute("aria-haspopup") === "listbox";

      if (hasOpenDialog || isTyping) {
        scheduleAutoPopup();
        return;
      }

      setMode((prev) => (prev === "closed" ? "prompt" : prev));
    }, AUTO_POPUP_INTERVAL_MS);
  }, []);

  useEffect(() => {
    if (mode === "closed" && !activeCourse) {
      scheduleAutoPopup();
    } else if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [mode, activeCourse, scheduleAutoPopup]);

  const handleClose = () => {
    setMode("closed");
    setErrorMsg("");
    if (submitted) {
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setMobile("");
        setMessage("");
        setHoneypot("");
      }, 200);
    }
    scheduleAutoPopup();
  };

  const handleToggleButton = () => {
    if (mode !== "closed") {
      handleClose();
    } else {
      setMode("form");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const validation = enquirySchema.safeParse({
      formType: "quick-enquiry",
      fullName: name,
      mobile,
      email: "",
      course: courseSlug,
      message,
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
          data.error ?? "Unable to submit enquiry. Please try again."
        );
        return;
      }
      try {
        window.sessionStorage.setItem(ENQUIRY_SUBMITTED_KEY, "true");
      } catch {
        // Ignore storage errors
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const cleanPhone = SITE_INFO.mobile.replace(/\D/g, "");
  const isOpen = mode !== "closed";

  return (
    <>
      <AnimatePresence>
        {mode === "prompt" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            className="fixed bottom-20 left-4 right-4 z-40 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white shadow-[0_14px_34px_-8px_rgba(10,22,40,0.2)] sm:bottom-24 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
            role="region"
            aria-label="Course enquiry assistant"
          >
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="border-l-2 border-[#B88928] pl-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    ADMISSIONS DESK · NIGDI
                  </p>
                  <h2 className="mt-2 font-heading text-base font-bold text-[#0D172A]">
                    Questions about courses or batch timings?
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                    Request a callback or speak with an academic advisor directly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Dismiss assistant popup"
                  className="rounded p-1 text-[#64748B] transition-colors hover:bg-[#F1EFEA] hover:text-[#0D172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setMode("form")}
                  className="btn-navy w-full rounded-md px-4 py-2.5 text-xs font-semibold"
                >
                  Quick Registration / Callback
                </button>
                <a
                  href={`tel:${SITE_INFO.mobile.replace(/\s+/g, "")}`}
                  className="inline-flex w-full items-center justify-center rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-4 py-2.5 font-mono text-xs font-semibold text-[#0F2040] transition-colors hover:border-[#B88928]"
                >
                  Call {SITE_INFO.mobile}
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {mode === "form" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            className="fixed bottom-20 left-4 right-4 z-50 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-md border border-[#DDDAD2] border-t-[3px] border-t-[#B88928] bg-white shadow-[0_18px_40px_-10px_rgba(10,22,40,0.24)] sm:bottom-24 sm:left-auto sm:right-6 sm:w-full sm:max-w-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-enquiry-title"
          >
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="border-l-2 border-[#B88928] pl-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    QUICK ENQUIRY
                  </p>
                  <h2
                    id="quick-enquiry-title"
                    className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
                  >
                    Request a Callback
                  </h2>
                  <p className="mt-1 text-sm text-[#334155]">
                    Speak with an academic counselor at Skylark Computer, Nigdi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Quick Enquiry"
                  className="rounded p-1.5 text-[#64748B] transition-colors hover:bg-[#F1EFEA] hover:text-[#0D172A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-5 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#B88928]" />
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0D172A]">
                    Enquiry Received
                  </h3>
                  <p className="mt-1 text-sm text-[#334155]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#0D172A]">
                      {name}
                    </span>
                    . Our admissions desk will call you shortly on{" "}
                    <span className="font-mono font-semibold text-[#0D172A]">
                      {mobile}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-navy mt-4 inline-flex items-center justify-center rounded-md px-5 py-2 text-sm font-semibold"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="qe-website-url">Website URL</label>
                    <input
                      id="qe-website-url"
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
                      htmlFor="qe-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="qe-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Deshmukh"
                      className="mt-1 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#0D172A] placeholder:text-[#64748B]/70 transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="qe-phone"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                    >
                      10-Digit Mobile Number
                    </label>
                    <input
                      id="qe-phone"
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
                      className="mt-1 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 font-mono text-sm text-[#0D172A] placeholder:text-[#64748B]/70 transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <CustomSelect
                    id="qe-course"
                    label="Course of Interest"
                    value={courseSlug}
                    onChange={setCourseSlug}
                    options={COURSE_OPTIONS}
                  />

                  <div>
                    <label
                      htmlFor="qe-message"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                    >
                      Preferred Batch / Question (Optional)
                    </label>
                    <textarea
                      id="qe-message"
                      rows={2}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Morning or evening batch inquiry..."
                      className="mt-1 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2 text-sm text-[#0D172A] placeholder:text-[#64748B]/70 transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-navy w-full rounded-md px-5 py-3 text-sm font-semibold disabled:opacity-60"
                  >
                    {submitting ? "Sending Enquiry..." : "Submit Quick Enquiry"}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#DDDAD2] pt-3">
                    <a
                      href={`tel:${SITE_INFO.mobile.replace(/\s+/g, "")}`}
                      className="inline-flex items-center justify-center rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3 py-2 text-xs font-semibold text-[#0D172A] transition-colors hover:border-[#B88928]"
                    >
                      Call Campus
                    </a>
                    <a
                      href={`https://wa.me/${cleanPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3 py-2 text-xs font-semibold text-[#0D172A] transition-colors hover:border-[#B88928]"
                    >
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleToggleButton}
        aria-label={isOpen ? "Close enquiry assistant" : "Open Quick Enquiry"}
        aria-expanded={isOpen}
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#B88928] bg-[#0F2040] text-[#E5C36E] shadow-[0_8px_20px_-4px_rgba(10,22,40,0.35)] transition-colors duration-150 hover:bg-[#182F59] focus:outline-none focus:ring-2 focus:ring-[#B88928] focus:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Headset className="h-6 w-6" />}
      </button>
    </>
  );
}
