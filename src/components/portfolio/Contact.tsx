import { ArrowUpRight, Github, Linkedin, Lock, Mail, type LucideIcon } from "lucide-react";
import { contactChannels, profile } from "@/content/profile";
import { SectionHeading } from "./Section";

const icons: Record<string, LucideIcon> = { Email: Mail, LinkedIn: Linkedin, GitHub: Github };

export function Contact({ index }: { index: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="hero-surface scroll-mt-20 text-deep-foreground">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              id="contact"
              index={index}
              eyebrow="Contact"
              title="Let's connect"
              lead="Instructors, classmates and internship reviewers are welcome to reach out through my public profiles once they are listed here."
              surface="deep"
            />
            <p className="mt-8 flex max-w-md items-start gap-3 rounded-lg border border-deep-border bg-deep-raised px-4 py-3 text-sm text-deep-muted">
              <Lock className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
              For privacy, personal phone numbers and home addresses are not shown on this site.
            </p>
          </div>
          <ul className="space-y-4">
            {contactChannels.map((channel) => {
              const Icon = icons[channel.label] ?? Mail;
              const body = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-deep-border text-highlight">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base font-semibold text-deep-foreground">{channel.label}</span>
                    <span className="block truncate text-sm text-deep-muted">
                      {channel.href ? channel.href.replace(/^(mailto:|https?:\/\/)/, "") : channel.placeholder}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={channel.label}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-deep-border bg-deep-raised p-5 transition-colors hover:border-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
                    >
                      {body}
                      <ArrowUpRight className="size-5 text-deep-muted" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-dashed border-deep-border p-5">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <footer className="border-t border-deep-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-deep-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            {profile.name} · {profile.program}, {profile.university}
          </p>
          <a href="#home" className="inline-flex min-h-11 items-center rounded-md font-medium text-deep-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
            Back to top
          </a>
        </div>
      </footer>
    </section>
  );
}
