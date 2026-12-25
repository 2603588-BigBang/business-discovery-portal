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

/** Shared wrapper: consistent spacing, numbered eyebrow and heading for every section. */
export function Section({ id, index, eyebrow, title, lead, tone = "plain", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-20 py-16 sm:py-20 lg:py-24", tone === "tinted" && "bg-secondary")}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-highlight" />
            <span>
              {index} · {eyebrow}
            </span>
          </p>
          <h2
            id={`${id}-title`}
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          {lead ? <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p> : null}
        </header>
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
