import { FileText, MessageSquare, Mic, Users } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const COMMUNICATION_PILLARS = [
  {
    code: "PILLAR 01",
    title: "Technical Articulation",
    description:
      "Explain OOP hierarchies, database joins, and API architecture clearly in plain English during technical rounds.",
    icon: Mic,
  },
  {
    code: "PILLAR 02",
    title: "Group Discussion Labs",
    description:
      "Structured 8-student campus GDs practicing active listening, structured opening statements, and confident rebuttals.",
    icon: Users,
  },
  {
    code: "PILLAR 03",
    title: "Resume & LinkedIn Engineering",
    description:
      "Build ATS-friendly single-page resumes backed by real GitHub repositories, live metrics, and quantified internship impact.",
    icon: FileText,
  },
  {
    code: "PILLAR 04",
    title: "HR & Managerial Mock Panels",
    description:
      "Realistic one-on-one behavioral interviews covering project challenges, career transition questions, and salary readiness.",
    icon: MessageSquare,
  },
];

export function CommunicationModule() {
  return (
    <section className="bg-[#F8F7F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                INCLUDED FREE WITH EVERY TECHNICAL COURSE
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0A162E] sm:text-3xl">
                4-Pillar Communication &amp; Soft-Skills Curriculum
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D4B63] sm:text-base">
                Coding gets you shortlisted; communication gets you selected.
                Every Skylark student completes weekly speaking and interview
                clinics alongside coding labs.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNICATION_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.code} delayMs={idx * 60}>
                <div className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D7AD] bg-[#FBF6E9] text-[#C89B3C]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#7D5B14]">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0A162E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4B63]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
