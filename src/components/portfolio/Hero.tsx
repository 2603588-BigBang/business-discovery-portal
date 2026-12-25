import { ArrowRight, ShieldCheck } from "lucide-react";
import { profile } from "@/content/profile";

const facts = [
  { key: "program", value: profile.program },
  { key: "semester", value: profile.semester },
  { key: "university", value: `${profile.university}, ${profile.city}` },
  { key: "focus", value: profile.interests.join(", ") },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="hero-surface scroll-mt-20 text-deep-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:py-32">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-deep-border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-highlight">
            <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
            {profile.program} · {profile.semester}
          </p>
          <h1
            id="home-title"
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-deep-muted sm:text-xl">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-highlight px-5 py-3 text-sm font-semibold text-highlight-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
            >
              View my projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-deep-border px-5 py-3 text-sm font-semibold text-deep-foreground transition-colors hover:bg-deep-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-deep-border bg-deep-raised shadow-elevated">
          <div className="flex items-center gap-2 border-b border-deep-border px-5 py-3.5">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-highlight" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-deep-border" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-deep-border" />
            <p className="ml-2 truncate font-mono text-xs text-deep-muted">student-profile</p>
          </div>
          <dl className="divide-y divide-deep-border px-5">
            {facts.map((fact) => (
              <div key={fact.key} className="grid gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-deep-muted">{fact.key}</dt>
                <dd className="text-sm font-medium text-deep-foreground sm:text-base">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
