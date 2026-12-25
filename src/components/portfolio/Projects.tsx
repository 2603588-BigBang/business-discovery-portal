import { BrainCircuit, ExternalLink, Fingerprint, Radar, type LucideIcon } from "lucide-react";
import { projects } from "@/content/profile";
import { Section } from "./Section";

const icons: Record<string, LucideIcon> = {
  "digital-forensics": Fingerprint,
  aegisai: BrainCircuit,
  "net-scanning": Radar,
};

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title="Things I'm working on"
      lead="Early learning projects from my first semester. Full write-ups will be added as each one develops."
      tone="tinted"
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const Icon = icons[project.id] ?? Radar;
          return (
            <li key={project.id} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated">
                <div className="project-banner relative flex h-32 items-end justify-between p-5 text-deep-foreground">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-deep-border bg-deep-raised text-highlight">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span aria-hidden="true" className="font-mono text-4xl font-semibold text-deep-border">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">{project.area}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description ?? project.topic}</p>
                  {project.description ? null : (
                    <p className="mt-4 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
                      Description, tools used and results to be added.
                    </p>
                  )}
                  <div className="mt-auto pt-4">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        View project
                        <ExternalLink className="size-4" aria-hidden="true" />
                        <span className="sr-only">: {project.title} (opens in a new tab)</span>
                      </a>
                    ) : (
                      <p className="flex min-h-11 items-center text-sm text-muted-foreground">Project link coming soon</p>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
