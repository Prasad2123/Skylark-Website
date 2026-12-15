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
      <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
        JOB ROLES PREPARED FOR
      </p>
      <h2
        id="career-roles-heading"
        className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
      >
        Target Roles After Completion
      </h2>

      <div className="mt-4 divide-y divide-[#DDDAD2] rounded-md border border-[#DDDAD2] bg-white">
        {roles.map((role, idx) => (
          <div
            key={role}
            className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-bold text-[#B88928]">
                0{idx + 1}
              </span>
              <h3 className="font-heading text-base font-bold text-[#0D172A]">
                {role}
              </h3>
            </div>
            <p className="font-mono text-xs text-[#64748B]">
              {shortHighlight} | {tools.slice(0, 2).join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
