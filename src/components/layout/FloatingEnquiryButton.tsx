"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Headset,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { courses } from "@/data/courses";
import { SITE_INFO } from "@/data/site";
import { enquirySchema } from "@/lib/validation";

type WidgetMode = "closed" | "prompt" | "form";

const AUTO_POPUP_INTERVAL_MS = 60_000;
const ENQUIRY_SUBMITTED_KEY = "skylark_enquiry_submitted";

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
      // Do not interrupt if user already submitted in this session
      try {
        if (window.sessionStorage.getItem(ENQUIRY_SUBMITTED_KEY) === "true") {
          return;
        }
      } catch {
        // Ignore storage errors
      }

      // Do not interrupt if user is inside another modal or actively typing in an input
      const hasOpenDialog = Boolean(document.querySelector('[role="dialog"]'));
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const isTyping =
        activeTag === "input" ||
        activeTag === "textarea" ||
        activeTag === "select";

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
      {/* 60-Second Auto-Popup Registration Assistant Card */}
      {mode === "prompt" && (
        <div
          className="fixed bottom-20 left-4 right-4 z-40 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-2xl sm:bottom-24 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
          role="region"
          aria-label="Course enquiry assistant"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1B32]">
                Admissions Desk · Nigdi, Pune
              </span>
              <h2 className="mt-2 font-heading text-base font-bold text-[#0B1B32]">
                Have questions about courses or batches?
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Register now or talk to our academic counselor.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Dismiss assistant popup"
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-[#0B1B32]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setMode("form")}
              className="w-full rounded-xl bg-[#0B1B32] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#122645]"
            >
              Quick Registration / Callback
            </button>
            <a
              href={`tel:${SITE_INFO.mobile.replace(/\s+/g, "")}`}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-cream px-4 py-2.5 text-xs font-semibold text-[#0B1B32] transition-colors hover:border-[#0B1B32] hover:bg-white"
            >
              <Phone className="h-3.5 w-3.5" />
              Call us @ {SITE_INFO.mobile}
            </a>
          </div>
        </div>
      )}

      {/* Full Quick Registration / Callback Modal Form */}
      {mode === "form" && (
        <div
          className="fixed bottom-20 left-4 right-4 z-50 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-2xl sm:bottom-24 sm:left-auto sm:right-6 sm:w-full sm:max-w-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0B1B32]">
                Quick Enquiry
              </span>
              <h2
                id="quick-enquiry-title"
                className="mt-2 font-heading text-xl font-bold text-[#0B1B32]"
              >
                Request a Callback
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Speak with an academic counselor at Skylark Computer, Nigdi.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Quick Enquiry"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0B1B32]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-cream p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#0B1B32]" />
              <h3 className="mt-3 font-heading text-lg font-semibold text-[#0B1B32]">
                Enquiry Captured
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Thank you,{" "}
                <span className="font-medium text-[#0B1B32]">{name}</span>. Our
                counseling team will contact you shortly on{" "}
                <span className="font-medium text-[#0B1B32]">{mobile}</span>.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0B1B32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#122645]"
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
                <div className="flex items-start gap-2 rounded-lg border border-coral/40 bg-coral/10 px-3.5 py-2.5 text-xs font-medium text-[#0B1B32]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="qe-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                  className="mt-1 w-full rounded-lg border border-[#E5E0D8] bg-cream/50 px-3.5 py-2.5 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="qe-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                  className="mt-1 w-full rounded-lg border border-[#E5E0D8] bg-cream/50 px-3.5 py-2.5 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="qe-course"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
                >
                  Course of Interest
                </label>
                <select
                  id="qe-course"
                  value={courseSlug}
                  onChange={(e) => setCourseSlug(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#E5E0D8] bg-cream/50 px-3.5 py-2.5 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                >
                  {courses.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="qe-message"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                  className="mt-1 w-full rounded-lg border border-[#E5E0D8] bg-cream/50 px-3.5 py-2 text-sm text-[#0B1B32] placeholder:text-slate-400 transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-coral px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98] disabled:opacity-60"
              >
                {submitting ? "Sending Enquiry..." : "Submit Quick Enquiry"}
              </button>

              <div className="grid grid-cols-2 gap-2.5 border-t border-[#E5E0D8] pt-3">
                <a
                  href={`tel:${SITE_INFO.mobile.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E0D8] bg-cream px-3 py-2 text-xs font-semibold text-[#0B1B32] transition-colors hover:border-[#0B1B32] hover:bg-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Campus
                </a>
                <a
                  href={`https://wa.me/${cleanPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E0D8] bg-cream px-3 py-2 text-xs font-semibold text-[#0B1B32] transition-colors hover:border-[#0B1B32] hover:bg-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Fixed Bottom-Right Circular Button (Switches to X while popup is open) */}
      <button
        type="button"
        onClick={handleToggleButton}
        aria-label={isOpen ? "Close enquiry assistant" : "Open Quick Enquiry"}
        aria-expanded={isOpen}
        className={`fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 ${
          isOpen
            ? "bg-[#0B1B32] hover:bg-[#122645] focus:ring-[#0B1B32]"
            : "bg-coral hover:bg-coral-hover focus:ring-coral"
        }`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Headset className="h-6 w-6" />}
      </button>
    </>
  );
}
