"use client";

import { FormEvent, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import {
  StoryDetailData,
  StoryDetailModal,
} from "@/components/modals/StoryDetailModal";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { LUXURY_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { AlumniProfile } from "@/data/alumni";
import { courses } from "@/data/courses";
import { enquirySchema, requiredEmailSchema } from "@/lib/validation";

const DOMAIN_TABS = [
  "All Alumni",
  "Java & Spring",
  "Full-Stack Web",
  "Python & BI",
  "C++ & Core",
] as const;

const TRACK_OPTIONS = courses.map((c) => ({
  value: c.title,
  label: c.title,
  sublabel: `${c.domain} | ${c.duration}`,
}));

function matchesDomainTab(
  courseCompleted: string,
  tab: (typeof DOMAIN_TABS)[number]
): boolean {
  if (tab === "All Alumni") return true;
  const lower = courseCompleted.toLowerCase();
  if (tab === "Java & Spring") return lower.includes("java");
  if (tab === "Full-Stack Web")
    return (
      lower.includes("web") ||
      lower.includes("angular") ||
      lower.includes("android")
    );
  if (tab === "Python & BI")
    return lower.includes("python") || lower.includes("bi");
  if (tab === "C++ & Core")
    return lower.includes("c++") || lower.includes("mysql");
  return true;
}

export function AlumniPanel({ alumniList }: { alumniList: AlumniProfile[] }) {
  const [selectedDomain, setSelectedDomain] =
    useState<(typeof DOMAIN_TABS)[number]>("All Alumni");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<StoryDetailData | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [preferredTrack, setPreferredTrack] = useState(
    courses[0]?.title ?? "OOPs & Enterprise Java"
  );
  const [question, setQuestion] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const filteredAlumni = useMemo(() => {
    return alumniList.filter((a) =>
      matchesDomainTab(a.courseCompleted, selectedDomain)
    );
  }, [alumniList, selectedDomain]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const emailCheck = requiredEmailSchema.safeParse(email);
    if (!emailCheck.success) {
      setErrorMsg(emailCheck.error.issues[0]?.message ?? "Invalid email.");
      return;
    }

    const validation = enquirySchema.safeParse({
      formType: "alumni-connect",
      fullName,
      mobile,
      email: emailCheck.data,
      course: preferredTrack,
      message: question,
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
          data.error ?? "Unable to submit request. Please try again."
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
      setErrorMsg("Network error while reserving seat. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setErrorMsg("");
      setFullName("");
      setMobile("");
      setEmail("");
      setQuestion("");
      setHoneypot("");
    }, 200);
  };

  return (
    <section
      className="border-b border-[#DDDAD2] bg-[#F9F8F5] py-16 sm:py-20"
      aria-labelledby="meet-alumni-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DDDAD2] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              02 / ALUMNI DIRECTORY
            </p>
            <h2
              id="meet-alumni-heading"
              className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl"
            >
              Meet Placed Skylark Graduates
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#334155]">
              Filter graduates by domain, click any profile to read their full
              notes, or sign up for our monthly Saturday alumni Q&amp;A session.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-navy inline-flex w-full shrink-0 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold lg:w-auto"
          >
            Request Alumni Interaction Session
          </button>
        </div>

        {/* Domain Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {DOMAIN_TABS.map((tab) => {
            const active = selectedDomain === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedDomain(tab)}
                className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                  active
                    ? "border-[#0F2040] bg-[#0F2040] text-white"
                    : "border-[#DDDAD2] bg-white text-[#334155] hover:border-[#B88928] hover:text-[#0D172A]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Alumni Profile Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAlumni.map((person, idx) => (
            <Reveal key={person.id} delayMs={(idx % 3) * 40}>
              <article
                onClick={() =>
                  setActiveStory({
                    name: person.name,
                    roleOrPlacement: `${person.role} · ${person.company}`,
                    course: person.courseCompleted,
                    batchYear: person.batchYear,
                    portraitImage: person.portraitImage,
                    quote: person.quote,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveStory({
                      name: person.name,
                      roleOrPlacement: `${person.role} · ${person.company}`,
                      course: person.courseCompleted,
                      batchYear: person.batchYear,
                      portraitImage: person.portraitImage,
                      quote: person.quote,
                    });
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read alumni story of ${person.name}`}
                className="flex h-full cursor-pointer flex-col justify-between rounded-md border border-[#DDDAD2] border-t-2 border-t-[#B88928] bg-white p-6 transition-colors duration-150 hover:border-[#B88928] focus:outline-none focus:ring-2 focus:ring-[#B88928]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={person.portraitImage}
                      alt={person.name}
                      loading="lazy"
                      className="h-14 w-14 rounded-md border border-[#DDDAD2] object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                        {person.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#9E731D]">
                        {person.role} · {person.company}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                        Batch {person.batchYear}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                    &ldquo;{person.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#DDDAD2] pt-3.5 text-xs font-medium text-[#334155]">
                  <span className="truncate pr-2">{person.courseCompleted}</span>
                  <span className="shrink-0 font-mono text-[11px] font-bold text-[#0F2040]">
                    READ →
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Alumni Story Detail Modal */}
      <StoryDetailModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
      />

      {/* Alumni Q&A / Mentorship Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0A1628]/75 p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="alumni-modal-title"
            onClick={closeModal}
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
                      SATURDAY ALUMNI Q&amp;A
                    </p>
                    <h2
                      id="alumni-modal-title"
                      className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
                    >
                      Request Mentorship Session
                    </h2>
                    <p className="mt-1 text-xs text-[#334155]">
                      Join our upcoming Saturday alumni interaction at Nigdi
                      campus or online.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close mentorship modal"
                    className="rounded p-1.5 text-[#64748B] transition-colors hover:bg-[#F1EFEA] hover:text-[#0D172A]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-5 text-center">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#B88928]" />
                    <h3 className="mt-3 font-heading text-lg font-bold text-[#0D172A]">
                      Seat Reserved
                    </h3>
                    <p className="mt-1 text-sm text-[#334155]">
                      Thank you,{" "}
                      <span className="font-semibold text-[#0D172A]">
                        {fullName}
                      </span>
                      . We registered you for the next alumni Q&amp;A session on{" "}
                      <span className="font-semibold text-[#0D172A]">
                        {preferredTrack}
                      </span>{" "}
                      and will confirm details on{" "}
                      <span className="font-mono font-semibold text-[#0D172A]">
                        {mobile}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn-navy mt-4 rounded-md px-5 py-2.5 text-sm font-semibold"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="alm-website-url">Website URL</label>
                      <input
                        id="alm-website-url"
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
                        htmlFor="alm-name"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                      >
                        Full Name
                      </label>
                      <input
                        id="alm-name"
                        type="text"
                        required
                        maxLength={80}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Pranav Joshi"
                        className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#0D172A] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="alm-mobile"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                      >
                        10-Digit Mobile Number
                      </label>
                      <input
                        id="alm-mobile"
                        type="tel"
                        required
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        value={mobile}
                        onChange={(e) =>
                          setMobile(
                            e.target.value.replace(/\D/g, "").slice(0, 10)
                          )
                        }
                        placeholder="9822054100"
                        className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 font-mono text-sm text-[#0D172A] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="alm-email"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                      >
                        Email Address
                      </label>
                      <input
                        id="alm-email"
                        type="email"
                        required
                        maxLength={120}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#0D172A] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <CustomSelect
                      id="alm-track"
                      label="Domain of Interest"
                      value={preferredTrack}
                      onChange={setPreferredTrack}
                      options={TRACK_OPTIONS}
                    />

                    <div>
                      <label
                        htmlFor="alm-question"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
                      >
                        Questions for Alumni (Optional)
                      </label>
                      <textarea
                        id="alm-question"
                        rows={2}
                        maxLength={500}
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Interview rounds, project tips, career switch..."
                        className="mt-1.5 w-full rounded-md border border-[#DDDAD2] bg-[#F9F8F5] px-3.5 py-2 text-sm text-[#0D172A] transition-colors focus:border-[#0F2040] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-navy w-full rounded-md px-5 py-3 text-sm font-semibold disabled:opacity-60"
                    >
                      {submitting
                        ? "Reserving Seat..."
                        : "Sign Up for Alumni Q&A Session"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
