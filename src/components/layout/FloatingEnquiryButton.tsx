"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Headset,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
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
  sublabel: `${c.domain} · ${c.duration}`,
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
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="fixed bottom-20 left-4 right-4 z-40 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-[#E3E0D8] bg-white shadow-[0_24px_48px_-12px_rgba(6,14,31,0.22)] sm:bottom-24 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
            role="region"
            aria-label="Course enquiry assistant"
          >
            <div
              className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    ADMISSIONS DESK · NIGDI
                  </span>
                  <h2 className="mt-2 font-heading text-base font-bold text-[#0A162E]">
                    Have questions about courses or batches?
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#3D4B63]">
                    Register now or talk to our academic counselor.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Dismiss assistant popup"
                  className="rounded-lg p-1 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#0A162E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setMode("form")}
                  className="btn-navy btn-gold-sheen w-full rounded-xl px-4 py-2.5 text-xs font-semibold"
                >
                  Quick Registration / Callback
                </button>
                <a
                  href={`tel:${SITE_INFO.mobile.replace(/\s+/g, "")}`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#0C1B3A]/20 bg-[#F8F7F4] px-4 py-2.5 font-mono text-xs font-semibold text-[#0C1B3A] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C89B3C]" />
                  Call us @ {SITE_INFO.mobile}
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {mode === "form" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="fixed bottom-20 left-4 right-4 z-50 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-[#E3E0D8] bg-white shadow-[0_24px_54px_-12px_rgba(6,14,31,0.28)] sm:bottom-24 sm:left-auto sm:right-6 sm:w-full sm:max-w-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-enquiry-title"
          >
            <div
              className="h-[3px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                    QUICK ENQUIRY
                  </span>
                  <h2
                    id="quick-enquiry-title"
                    className="mt-2 font-heading text-xl font-bold text-[#0A162E]"
                  >
                    Request a Callback
                  </h2>
                  <p className="mt-1 text-sm text-[#3D4B63]">
                    Speak with an academic counselor at Skylark Computer, Nigdi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Quick Enquiry"
                  className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#0A162E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] p-5 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#C89B3C]" />
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0A162E]">
                    Enquiry Captured
                  </h3>
                  <p className="mt-1 text-sm text-[#3D4B63]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#0A162E]">
                      {name}
                    </span>
                    . Our counseling team will contact you shortly on{" "}
                    <span className="font-mono font-semibold text-[#0A162E]">
                      {mobile}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-navy mt-4 inline-flex items-center justify-center rounded-xl px-5 py-2 text-sm font-semibold"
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
                    <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="qe-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                      className="mt-1 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A162E] placeholder:text-[#64748B]/60 transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="qe-phone"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                      className="mt-1 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-sm text-[#0A162E] placeholder:text-[#64748B]/60 transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                    />
                  </div>

                  <CustomSelect
                    id="qe-course"
                    label="Course of Interest"
                    value={courseSlug}
                    onChange={setCourseSlug}
                    options={COURSE_OPTIONS}
                    leadingIcon={<BookOpen className="h-4 w-4" />}
                  />

                  <div>
                    <label
                      htmlFor="qe-message"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                      className="mt-1 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#0A162E] placeholder:text-[#64748B]/60 transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-navy btn-gold-sheen w-full rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
                  >
                    {submitting
                      ? "Sending Enquiry..."
                      : "Submit Quick Enquiry"}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#E3E0D8] pt-3">
                    <a
                      href={`tel:${SITE_INFO.mobile.replace(/\s+/g, "")}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3 py-2 text-xs font-semibold text-[#0A162E] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#C89B3C]" />
                      Call Campus
                    </a>
                    <a
                      href={`https://wa.me/${cleanPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3 py-2 text-xs font-semibold text-[#0A162E] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6E9]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#C89B3C]" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Bottom-Right Circular Deep Sovereign Navy Button with Burnished Gold Ring */}
      <button
        type="button"
        onClick={handleToggleButton}
        aria-label={isOpen ? "Close enquiry assistant" : "Open Quick Enquiry"}
        aria-expanded={isOpen}
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C89B3C] bg-[#0C1B3A] text-[#E8C872] shadow-[0_12px_28px_-4px_rgba(6,14,31,0.48)] transition-all duration-200 hover:scale-105 hover:border-[#E8C872] hover:bg-[#152952] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Headset className="h-6 w-6" />}
      </button>
    </>
  );
}
