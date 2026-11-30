import type { ReactNode } from "react";
import type { SectionInfo } from "@/data/profile";

/** Link that opens in a new tab. */
export function Ext({
  href,
  children,
  className = "",
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}

/** The "opens elsewhere" arrow that trails external links. */
export function Arrow({ className }: { className?: string }) {
  return (
    <span aria-hidden className={className ? `arrow ${className}` : "arrow"}>
      ↗
    </span>
  );
}

/* The page runs on one grid: a 3-column rail for labels & metadata, 9 columns for content. */
export function Row({ rail, children, className = "" }: { rail?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-y-4 lg:grid-cols-12 lg:gap-x-8 ${className}`}>
      {rail && <div className="lg:col-span-3">{rail}</div>}
      <div className={`lg:col-span-9 ${rail ? "" : "lg:col-start-4"}`}>{children}</div>
    </div>
  );
}

/** Rail content for dated rows (experience, education): the date, then a quieter caption. */
export function DateRail({ date, caption }: { date: ReactNode; caption: ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 lg:block" data-reveal>
      <p className="font-mono text-[0.8125rem] text-fg">{date}</p>
      <p className="t-meta lg:mt-1">{caption}</p>
    </div>
  );
}

/** A standard page section: label in the rail, heading and optional intro, then content. */
export function Section({ info, children }: { info: SectionInfo; children: ReactNode }) {
  const { id, label, title, intro } = info;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="container-x py-20 sm:py-24 lg:py-28">
        <header className="grid gap-y-3 lg:grid-cols-12 lg:gap-x-8" data-reveal>
          <p className="t-label text-accent lg:col-span-3 lg:pt-2">{label}</p>
          <div className="lg:col-span-9">
            <h2 id={`${id}-title`} className="t-h2 max-w-[24ch] text-balance">
              {title}
            </h2>
            {intro && <p className="t-body mt-4 max-w-[40rem]">{intro}</p>}
          </div>
        </header>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}
