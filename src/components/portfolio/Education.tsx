import { ExternalLink } from "lucide-react";
import { education, profile } from "@/content/profile";
import { Placeholder, Section } from "./Section";

export function Education() {
  const { current, previous } = education;
  return (
    <Section id="education" index="02" eyebrow="Education" title="Where I'm studying" tone="tinted">
      <ol className="relative max-w-3xl space-y-6 border-l-2 border-border pl-6 sm:pl-8">
        <li className="relative">
          <span aria-hidden="true" className="absolute -left-[calc(1.5rem+7px)] top-7 size-3 rounded-full bg-highlight ring-4 ring-secondary sm:-left-[calc(2rem+7px)]" />
          <article className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{current.status}</span>
              <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">{current.stage}</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-foreground">{current.degree}</h3>
            <p className="mt-1 text-base text-muted-foreground">{current.institution}</p>
            {current.period ? (
              <p className="mt-4 font-mono text-sm text-muted-foreground">{current.period}</p>
            ) : (
              <Placeholder className="mt-4">Start year and expected graduation year.</Placeholder>
            )}
            <a
              href={profile.universityUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Visit the Air University website
              <ExternalLink className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </article>
        </li>
        <li className="relative">
          <span aria-hidden="true" className="absolute -left-[calc(1.5rem+7px)] top-5 size-3 rounded-full bg-border ring-4 ring-secondary sm:-left-[calc(2rem+7px)]" />
          {previous ? (
            <article className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-display text-xl font-semibold leading-snug text-foreground">{previous.title}</h3>
              <p className="mt-1 text-muted-foreground">{previous.institution}</p>
              <p className="mt-3 font-mono text-sm text-muted-foreground">{previous.period}</p>
            </article>
          ) : (
            <Placeholder>Earlier education (school or college, and years).</Placeholder>
          )}
        </li>
      </ol>
    </Section>
  );
}
