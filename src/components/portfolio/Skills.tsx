import { Plus, TerminalSquare } from "lucide-react";
import { skillPlaceholders, skills } from "@/content/profile";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Technical skills"
      title="What I'm currently learning"
      lead="These are skills in progress, not finished expertise. The list grows as my semester does."
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <li key={skill.name} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <TerminalSquare className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-highlight-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-highlight-ink">
                Learning
              </span>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-foreground">{skill.name}</h3>
            {skill.note ? <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.note}</p> : null}
          </li>
        ))}
        {Array.from({ length: skillPlaceholders }, (_, i) => (
          <li
            key={`slot-${i}`}
            className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-6 text-center"
          >
            <span className="flex size-10 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground">
              <Plus className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm text-muted-foreground">Next skill to be added</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
