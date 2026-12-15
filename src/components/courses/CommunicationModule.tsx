import { Reveal } from "@/components/ui/MotionPrimitives";

const COMMUNICATION_PILLARS = [
  {
    code: "01",
    title: "Technical Articulation",
    description:
      "Explain OOP hierarchies, database joins, and API architecture clearly in plain English during technical rounds.",
  },
  {
    code: "02",
    title: "Group Discussion Labs",
    description:
      "Structured 8-student campus GDs practicing active listening, structured opening statements, and calm rebuttals.",
  },
  {
    code: "03",
    title: "Resume & GitHub Cleanup",
    description:
      "Write clear single-page resumes backed by working GitHub repositories, measured internship scope, and honest skills.",
  },
  {
    code: "04",
    title: "HR & Managerial Mock Panels",
    description:
      "Realistic one-on-one behavioral interviews covering project trade-offs, career switch questions, and role readiness.",
  },
];

export function CommunicationModule() {
  return (
    <section className="bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                05 / INCLUDED IN EVERY COURSE
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Communication &amp; Interview Practice Built In
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                Writing working code gets your resume shortlisted; explaining
                your logic clearly gets you selected. Every Skylark student
                attends weekly speaking, GD, and mock panel sessions at no extra
                fee.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white px-5 sm:px-6">
              {COMMUNICATION_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.code} delayMs={idx * 40}>
                  <div className="grid gap-3 py-5 sm:grid-cols-12 sm:items-start">
                    <span className="font-mono text-xl font-bold text-[#B88928] sm:col-span-2">
                      {pillar.code}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-heading text-base font-bold text-[#0D172A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
