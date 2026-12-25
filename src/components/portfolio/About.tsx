import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { Placeholder, Section } from "./Section";

const highlights = [
  { icon: GraduationCap, label: "Studying", value: `${profile.program}, ${profile.semester}` },
  { icon: MapPin, label: "Based at", value: `${profile.university}, ${profile.city}` },
  { icon: Sparkles, label: "Interested in", value: profile.interests.join(", ") },
];

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About me" title="A student at the start of the journey">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-foreground sm:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {profile.goals ? <p>{profile.goals}</p> : <Placeholder>A short note on my goals and what I hope to do after my degree.</Placeholder>}
        </div>
        <ul className="space-y-3">
          {highlights.map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                <p className="mt-1 font-medium text-foreground">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
