import type { Project } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">کارها</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">چیزهایی که ساختم</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.id ?? project.title}
              delay={i * 70}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <a
                href={project.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-raised/40 p-6 transition-colors hover:border-accent/50 hover:bg-surface-raised/70"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -end-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="text-xs text-muted">{project.kicker}</span>
                  {project.featured ? (
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[11px] text-accent">
                      شاخص
                    </span>
                  ) : null}
                </div>

                <h3 className="relative mt-3 text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="relative mt-2 flex-1 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="relative mt-5 flex flex-wrap gap-1.5">
                  {(project.tags ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/80 px-2 py-0.5 text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
