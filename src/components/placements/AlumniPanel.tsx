"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  AlertCircle,
  Building2,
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
import { Reveal } from "@/components/ui/Reveal";
import { AlumniProfile } from "@/data/alumni";
import { courses } from "@/data/courses";
import { enquirySchema, requiredEmailSchema } from "@/lib/validation";

export function AlumniPanel({ alumniList }: { alumniList: AlumniProfile[] }) {
  const [selectedCompany, setSelectedCompany] = useState<string>("All");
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

  const companies = useMemo(() => {
    const unique = Array.from(new Set(alumniList.map((a) => a.company)));
    return ["All", ...unique];
  }, [alumniList]);

  const filteredAlumni = useMemo(() => {
    if (selectedCompany === "All") return alumniList;
    return alumniList.filter((a) => a.company === selectedCompany);
  }, [alumniList, selectedCompany]);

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
    <section className="mt-12" aria-labelledby="meet-alumni-heading">
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Users className="h-4 w-4 text-[#0B1B32]" />
            Interactive Mentorship Network
          </span>
          <h2
            id="meet-alumni-heading"
            className="mt-1.5 font-heading text-2xl font-bold text-[#0B1B32] sm:text-3xl"
          >
            Meet Our Alumni
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Filter placed graduates by MNC hiring partner, click any card to
            read their full journey, or join our monthly alumni Q&amp;A session.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-coral px-5 py-3 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98] lg:w-auto"
        >
          <CalendarClock className="h-4 w-4" />
          Request Alumni Interaction / Mentorship Session
        </button>
      </div>

      {/* Interactive Company Filter Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {companies.map((company) => {
          const active = selectedCompany === company;
          return (
            <button
              key={company}
              type="button"
              onClick={() => setSelectedCompany(company)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#0B1B32] text-white"
                  : "border border-[#E5E0D8] bg-white text-[#0B1B32] hover:bg-slate-50"
              }`}
            >
              {company === "All" ? `All Alumni (${alumniList.length})` : company}
            </button>
          );
        })}
      </div>

      {/* Alumni Grid with Pop-Up Hover & Click Detail Modal */}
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
              className="relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-6 transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.02] hover:border-[#0B1B32]/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#0B1B32]"
            >
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={person.portraitImage}
                    alt={person.name}
                    loading="lazy"
                    className="h-16 w-16 rounded-full border border-[#E5E0D8] object-cover shadow-sm"
                  />
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold text-[#0B1B32]">
                      {person.name}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-[#0B1B32]" />
                      {person.role} · {person.company}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Batch {person.batchYear}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600">
                  &ldquo;{person.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E5E0D8] pt-3.5 text-xs font-semibold text-[#0B1B32]">
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 shrink-0 text-slate-600" />
                  {person.courseCompleted}
                </span>
                <span className="text-[11px] font-semibold text-slate-600">
                  Read →
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Alumni Story Detail Modal */}
      <StoryDetailModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
      />

      {/* Alumni Q&A / Mentorship Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B1B32]/65 p-3 backdrop-blur-[2px] sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="alumni-modal-title"
        >
          <div className="my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0B1B32]">
                  Live Alumni Q&amp;A
                </span>
                <h2
                  id="alumni-modal-title"
                  className="mt-2 font-heading text-xl font-bold text-[#0B1B32]"
                >
                  Request Mentorship Session
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Join our upcoming Saturday alumni interaction at Nigdi campus
                  or online.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close mentorship modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0B1B32]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-cream p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#0B1B32]" />
                <h3 className="mt-3 font-heading text-lg font-bold text-[#0B1B32]">
                  Mentorship Seat Reserved!
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Thank you,{" "}
                  <span className="font-semibold text-[#0B1B32]">
                    {fullName}
                  </span>
                  . We&apos;ve registered you for the next alumni Q&amp;A
                  session on{" "}
                  <span className="font-semibold text-[#0B1B32]">
                    {preferredTrack}
                  </span>{" "}
                  and will send details to{" "}
                  <span className="font-semibold text-[#0B1B32]">{mobile}</span>
                  .
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-4 rounded-lg bg-[#0B1B32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#122645]"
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
                  <div className="flex items-start gap-2 rounded-lg border border-coral/40 bg-coral/10 px-3.5 py-2.5 text-xs font-medium text-[#0B1B32]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="alm-name"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-3.5 py-2.5 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="alm-mobile"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                      setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="9822054100"
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-3.5 py-2.5 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="alm-email"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-3.5 py-2.5 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="alm-track"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
                  >
                    Domain of Interest
                  </label>
                  <select
                    id="alm-track"
                    value={preferredTrack}
                    onChange={(e) => setPreferredTrack(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-3.5 py-2.5 text-sm text-[#0B1B32] transition-shadow focus:border-[#0B1B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1B32]/20"
                  >
                    {courses.map((c) => (
                      <option key={c.slug} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="alm-question"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B32]"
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
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0D8] bg-cream/40 px-3.5 py-2 text-sm text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-coral px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98] disabled:opacity-60"
                >
                  {submitting
                    ? "Reserving Seat..."
                    : "Sign Up for Alumni Q&A Session"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
