import { SkillTransformation } from "@/data/courses";

export function SkillOutcomes({
  outcomes,
}: {
  outcomes: SkillTransformation[];
}) {
  return (
    <section className="mt-10" aria-labelledby="skill-outcomes-heading">
      <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
        BEFORE VS. AFTER
      </p>
      <h2
        id="skill-outcomes-heading"
        className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
      >
        What Changes by the End of This Track
      </h2>

      <div className="mt-4 overflow-hidden rounded-md border border-[#DDDAD2] bg-white">
        <div className="hidden grid-cols-2 border-b border-[#DDDAD2] bg-[#F1EFEA] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] sm:grid">
          <div className="border-r border-[#DDDAD2] px-5 py-3">
            Where Most Beginners Start
          </div>
          <div className="px-5 py-3 text-[#0D172A]">
            What You Do After Skylark Labs
          </div>
        </div>

        <div className="divide-y divide-[#DDDAD2]">
          {outcomes.map((item, idx) => (
            <div
              key={item.before}
              className="grid divide-y divide-[#DDDAD2] sm:grid-cols-2 sm:divide-x sm:divide-y-0"
            >
              <div className="p-4 sm:p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] sm:hidden">
                  Before · 0{idx + 1}
                </p>
                <p className="mt-1 text-sm text-[#334155] sm:mt-0">
                  {item.before}
                </p>
              </div>
              <div className="bg-[#F9F8F5] p-4 sm:p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9E731D] sm:hidden">
                  After Skylark Labs
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0D172A] sm:mt-0">
                  {item.after}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
