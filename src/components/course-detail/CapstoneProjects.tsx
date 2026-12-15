import { CourseProject } from "@/data/courses";

export function CapstoneProjects({
  projects,
}: {
  projects: CourseProject[];
}) {
  return (
    <section className="mt-10" aria-labelledby="projects-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
            CAPSTONE PROJECTS
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-heading text-xl font-bold text-[#0D172A]"
          >
            What You Will Code From Scratch
          </h2>
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#64748B]">
          GitHub Repository Included
        </span>
      </div>

      <div className="mt-4 grid divide-y divide-[#DDDAD2] rounded-md border border-[#DDDAD2] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {projects.map((project, idx) => (
          <article
            key={project.title}
            className="flex flex-col justify-between p-5"
          >
            <div>
              <p className="font-mono text-xs font-bold text-[#B88928]">
                PROJECT 0{idx + 1}
              </p>
              <h3 className="mt-2 font-heading text-base font-bold text-[#0D172A]">
                {project.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                {project.summary}
              </p>
            </div>
            <p className="mt-4 border-t border-[#DDDAD2] pt-3 font-mono text-[11px] font-medium text-[#64748B]">
              {project.tech.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
