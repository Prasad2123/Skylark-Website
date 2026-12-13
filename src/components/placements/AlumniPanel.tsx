"use client";

import { FormEvent, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Users,
  X,
} from "lucide-react";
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
  sublabel: `${c.domain} · ${c.duration}`,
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
      className="border-b border-[#E3E0D8] bg-white py-16 sm:py-20"
      aria-labelledby="meet-alumni-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E3E0D8] bg-[#F8F7F4] p-6 shadow-card sm:p-8 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              <Users className="h-4 w-4 text-[#C89B3C]" />
              INTERACTIVE MENTORSHIP DIRECTORY
            </span>
            <h2
              id="meet-alumni-heading"
              className="mt-1.5 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl"
            >
              Meet Our Placed Alumni
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#3D4B63]">
              Filter placed graduates by course domain, click any card to read
              their full transition story, or register for our monthly alumni
              Q&amp;A session.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-navy btn-gold-sheen inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-semibold lg:w-auto"
          >
            <CalendarClock className="h-4 w-4 text-[#E8C872]" />
            Request Alumni Interaction Session
          </button>
        </div>

        {/* Domain Filter Tabs (Active Tab in Deep Navy with Gold Indicator) */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {DOMAIN_TABS.map((tab) => {
            const active = selectedDomain === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedDomain(tab)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "border border-[#E3E0D8] bg-[#F8F7F4] text-[#3D4B63] hover:border-[#C89B3C] hover:text-[#0A162E]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="alumni-domain-pill"
                    transition={{ duration: 0.22, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full border border-[#C89B3C]/65 bg-[#0C1B3A]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Alumni Grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAlumni.map((person, idx) => (
            <Reveal key={person.id} delayMs={(idx % 3) * 60}>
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
                className="card-editorial relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-6 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={person.portraitImage}
                      alt={person.name}
                      loading="lazy"
                      className="h-16 w-16 rounded-full border border-[#C89B3C]/40 object-cover shadow-sm"
                    />
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-bold text-[#0A162E]">
                        {person.name}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#7D5B14]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        {person.role} · {person.company}
                      </span>
                      <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                        BATCH {person.batchYear}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#3D4B63]">
                    &ldquo;{person.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F1EFEA] pt-3.5 text-xs font-semibold text-[#0A162E]">
                  <span className="inline-flex min-w-0 items-center gap-2 pr-2">
                    <GraduationCap className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                    <span className="truncate">{person.courseCompleted}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#7D5B14]">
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#060E1F]/70 p-3 backdrop-blur-sm sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="alumni-modal-title"
            onClick={closeModal}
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
                    <span className="inline-block rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                      LIVE ALUMNI Q&amp;A
                    </span>
                    <h2
                      id="alumni-modal-title"
                      className="mt-2 font-heading text-xl font-bold text-[#0A162E]"
                    >
                      Request Mentorship Session
                    </h2>
                    <p className="mt-1 text-xs text-[#3D4B63]">
                      Join our upcoming Saturday alumni interaction at Nigdi
                      campus or online.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close mentorship modal"
                    className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#0A162E]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] p-5 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#C89B3C]" />
                    <h3 className="mt-3 font-heading text-lg font-bold text-[#0A162E]">
                      Mentorship Seat Reserved!
                    </h3>
                    <p className="mt-1 text-sm text-[#3D4B63]">
                      Thank you,{" "}
                      <span className="font-semibold text-[#0A162E]">
                        {fullName}
                      </span>
                      . We&apos;ve registered you for the next alumni Q&amp;A
                      session on{" "}
                      <span className="font-semibold text-[#0A162E]">
                        {preferredTrack}
                      </span>{" "}
                      and will send details to{" "}
                      <span className="font-mono font-semibold text-[#0A162E]">
                        {mobile}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn-navy mt-4 rounded-xl px-5 py-2.5 text-sm font-semibold"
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
                      <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="alm-name"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                        className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A162E] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="alm-mobile"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                        className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-sm text-[#0A162E] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="alm-email"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                        className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A162E] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                      />
                    </div>

                    <CustomSelect
                      id="alm-track"
                      label="Domain of Interest"
                      value={preferredTrack}
                      onChange={setPreferredTrack}
                      options={TRACK_OPTIONS}
                      leadingIcon={<BookOpen className="h-4 w-4" />}
                    />

                    <div>
                      <label
                        htmlFor="alm-question"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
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
                        className="mt-1.5 w-full rounded-xl border border-[#E3E0D8] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#0A162E] transition-all focus:border-[#0C1B3A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C89B3C]/15"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-navy btn-gold-sheen w-full rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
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
