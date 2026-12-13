import { Briefcase, CheckCircle2 } from "lucide-react";

export function CareerRoles({
  roles,
  tools,
  shortHighlight,
}: {
  roles: string[];
  tools: string[];
  shortHighlight: string;
}) {
  return (
    <section className="mt-10" aria-labelledby="career-roles-heading">
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
        <Briefcase className="h-3.5 w-3.5 text-[#C89B3C]" />
        HIRING OUTCOMES &amp; ROLES
      </span>
      <h2
        id="career-roles-heading"
        className="mt-1 font-heading text-xl font-bold text-[#0A162E]"
      >
        Target Job Roles &amp; Career Progression
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {roles.map((role, idx) => (
          <div
            key={role}
            className="card-editorial flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <span className="rounded-md border border-[#E9D7AD] bg-[#FBF6E9] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                TRACK ROLE 0{idx + 1}
              </span>
              <h3 className="mt-3 font-heading text-base font-bold text-[#0A162E]">
                {role}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">{shortHighlight}</p>
            </div>

            <ul className="mt-4 space-y-1.5 border-t border-[#F1EFEA] pt-3 text-xs text-[#3D4B63]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
                <span>Core stack ({tools.slice(0, 2).join(", ")})</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
                <span>Portfolio + Domain Internship ready</span>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
