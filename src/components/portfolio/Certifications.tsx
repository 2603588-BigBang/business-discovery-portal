import { Award } from "lucide-react";
import { certifications } from "@/content/profile";
import { Section } from "./Section";

/** Renders nothing until genuine entries are added to the content file. */
export function Certifications() {
  if (certifications.length === 0) return null;
  return (
    <Section id="certifications" index="05" eyebrow="Certifications" title="Certifications and achievements">
      <ul className="grid gap-6 sm:grid-cols-2">
        {certifications.map((item) => (
          <li key={`${item.title}-${item.issuer}`} className="flex items-start gap-4 rounded-xl border border-border bg-card p-6 shadow-card">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <Award className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold leading-snug text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.issuer} · {item.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
