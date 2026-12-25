import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "plain" | "tinted";
  children: ReactNode;
};

type SectionHeadingProps = Pick<SectionProps, "id" | "index" | "eyebrow" | "title" | "lead"> & {
  /** "deep" is for headings sitting on the dark navy surface */
  surface?: "light" | "deep";
  className?: string;
};

/** The one heading style used by every section: numbered eyebrow, title, optional lead. */
export function SectionHeading({ id, index, eyebrow, title, lead, surface = "light", className }: SectionHeadingProps) {
  const deep = surface === "deep";
  return (
    <header className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em]",
          deep ? "text-highlight" : "text-primary",
        )}
      >
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-highlight" />
        <span>
          {index} · {eyebrow}
        </span>
      </p>
      <h2
        id={`${id}-title`}
        className={cn(
          "mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl",
          deep ? "text-deep-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-4 text-pretty text-base leading-relaxed sm:text-lg",
            deep ? "text-deep-muted" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}

/** Shared wrapper: consistent spacing, numbered eyebrow and heading for every section. */
export function Section({ id, index, eyebrow, title, lead, tone = "plain", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-20 py-16 sm:py-20 lg:py-24", tone === "tinted" && "bg-secondary")}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id={id}
          index={index}
          eyebrow={eyebrow}
          title={title}
          {...(lead ? { lead } : {})}
          className="mb-10 sm:mb-12"
        />
        {children}
      </div>
    </section>
  );
}

/** Dashed note marking information the owner has not supplied yet. */
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "rounded-lg border border-dashed border-border bg-background/60 px-4 py-3 text-sm text-muted-foreground",
        className,
      )}
    >
      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-primary">To be added · </span>
      {children}
    </p>
  );
}
