import { FolderGit2, GitBranch } from "lucide-react";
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
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
            <FolderGit2 className="h-3.5 w-3.5 text-[#C89B3C]" />
            PORTFOLIO &amp; CAPSTONE DELIVERABLES
          </span>
          <h2
            id="projects-heading"
            className="mt-1 font-heading text-xl font-bold text-[#0A162E]"
          >
            What You Will Build
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#64748B]">
          <GitBranch className="h-3.5 w-3.5 text-[#C89B3C]" />
          GITHUB PORTFOLIO READY
        </span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {projects.map((project, idx) => (
          <article
            key={project.title}
            className="card-editorial flex flex-col justify-between rounded-2xl border-t-2 border-t-[#C89B3C]/65 p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#0C1B3A]">
                  PROJECT 0{idx + 1}
                </span>
                <span className="rounded border border-[#E9D7AD] bg-[#FBF6E9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]">
                  VERIFIED BUILD
                </span>
              </div>
              <h3 className="mt-2 font-heading text-base font-bold text-[#0A162E]">
                {project.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3D4B63]">
                {project.summary}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F1EFEA] pt-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded border border-[#E9D7AD] bg-[#FBF6E9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7D5B14]"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
