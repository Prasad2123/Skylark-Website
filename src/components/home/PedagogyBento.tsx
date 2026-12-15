import { Reveal } from "@/components/ui/MotionPrimitives";

const TEACHING_PILLARS = [
  {
    index: "01",
    title: "Daily Lab Practice",
    summary:
      "Four out of five training hours happen directly at workstations. Students write, compile, and debug C++, Java, SQL, or React code in front of faculty rather than copying slides.",
  },
  {
    index: "02",
    title: "Code Dry Runs on the Board",
    summary:
      "Before opening an editor, trainers trace loops, pointers, recursion, and object references line by line on the whiteboard so you understand how memory actually changes.",
  },
  {
    index: "03",
    title: "Communication & Mock Interviews",
    summary:
      "Weekly spoken English labs, group discussions, and technical demo walkthroughs are built into every course so you can defend your code calmly in interviews.",
  },
  {
    index: "04",
    title: "Small Batch Sizes & Doubt Desk",
    summary:
      "Limited seats per cohort mean trainers inspect your screen personally during class, and our Nigdi doubt desk stays open for daily logic and assignment help.",
  },
];

export function PedagogyBento() {
  return (
    <section className="border-b border-[#DDDAD2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Real Structured Editorial Prose + Classroom Photo */}
          <Reveal className="lg:col-span-5">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                03 / TEACHING METHOD
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                How We Teach at Skylark
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                Most freshers fail technical rounds not because they lack syntax
                notes, but because they have never traced a failing loop on
                paper or explained a SQL join out loud. Our classrooms in Nigdi
                are built to fix that habit early.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                Every concept moves from whiteboard dry runs to compiler
                execution, Git commits, and weekly viva checks before your
                batch advances to the next module.
              </p>

              <div className="mt-6 overflow-hidden rounded-md border border-[#DDDAD2] bg-[#F9F8F5] p-1.5">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80"
                  alt="Skylark mentor reviewing code with students in classroom"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Column: Crisp 4-Row Hairline Breakdown */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DDDAD2] border-y border-[#DDDAD2]">
              {TEACHING_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.index} delayMs={idx * 45}>
                  <div className="grid gap-3 py-6 sm:grid-cols-12 sm:items-start">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-2xl font-bold text-[#B88928]">
                        {pillar.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-heading text-lg font-bold text-[#0D172A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {pillar.summary}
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
