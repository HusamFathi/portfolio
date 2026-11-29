import type { CSSProperties } from "react";
import type { ArchLayer, Diagram, PipeStep } from "@/data/profile";
import { pad2 } from "@/lib/format";

/* Diagrams: the form follows the system. A layered architecture reads top to
   bottom; an event pipeline reads left to right on desktop. */

const captions = {
  layers: { label: "Architecture", note: "request path, top to bottom", aria: "architecture" },
  pipeline: { label: "Event flow", note: "per incoming event", aria: "event flow" },
} as const;

const dot = "absolute h-[7px] w-[7px] rounded-full border border-fg-3 bg-raised";

export function SystemDiagram({ diagram, name }: { diagram: Diagram; name: string }) {
  const caption = captions[diagram.type];
  return (
    <figure className="rounded-[6px] border border-line bg-raised" aria-label={`${name} ${caption.aria}`}>
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <span className="t-label">{caption.label}</span>
        <span className="t-meta">{caption.note}</span>
      </figcaption>
      {diagram.type === "layers" ? <Layers layers={diagram.layers} /> : <Pipeline steps={diagram.steps} />}
    </figure>
  );
}

function Layers({ layers }: { layers: ArchLayer[] }) {
  return (
    <ol className="relative px-4 py-4 sm:px-5">
      <span
        aria-hidden
        className="trace absolute bottom-7 left-[calc(1rem+3px)] top-7 w-px bg-line-strong sm:left-[calc(1.25rem+5.75rem)]"
      />
      {layers.map((l) => (
        <li key={l.layer} className="relative py-2 pl-6 sm:min-h-11 sm:pl-[6.75rem]">
          <span className="t-meta mb-1.5 block sm:absolute sm:left-0 sm:top-1/2 sm:mb-0 sm:-translate-y-1/2">
            {l.layer}
          </span>
          <span
            aria-hidden
            className={`${dot} left-0 top-[0.95rem] sm:left-[calc(5.75rem-3px)] sm:top-1/2 sm:-translate-y-1/2`}
          />
          <span className="flex flex-wrap items-center gap-1.5">
            {l.nodes.map((n) => (
              <span
                key={n}
                className="rounded-[3px] border border-line-strong bg-bg px-2 py-1 font-mono text-xs text-fg-2"
              >
                {n}
              </span>
            ))}
            {l.note && <span className="t-meta text-accent">← {l.note}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Pipeline({ steps }: { steps: PipeStep[] }) {
  return (
    <ol className="relative px-4 py-4 sm:px-5 lg:grid lg:grid-cols-6 lg:py-6">
      {/* vertical connector (mobile/tablet) */}
      <span
        aria-hidden
        className="trace absolute bottom-7 left-[calc(1rem+3px)] top-7 w-px bg-line-strong sm:left-[calc(1.25rem+3px)] lg:hidden"
      />
      {/* horizontal connector (desktop) */}
      <span aria-hidden className="trace-x absolute left-5 right-5 top-[3.85rem] hidden h-px bg-line-strong lg:block" />
      {steps.map((s, i) => (
        <li
          key={s.step}
          className="relative flex flex-wrap items-center gap-x-3 py-1.5 pl-6 lg:block lg:py-0 lg:pl-0 lg:pr-3"
          style={{ "--i": i } as CSSProperties}
        >
          <span aria-hidden className={`${dot} left-0 top-[1.05rem] lg:hidden`} />
          <span className="t-meta w-[5.5rem] shrink-0 lg:block lg:w-auto">
            <span className="text-fg-3">{pad2(i + 1)}</span> {s.step}
          </span>
          <span className="step relative inline-block whitespace-nowrap rounded-[3px] border bg-raised px-2 py-1.5 font-mono text-xs lg:mt-2.5">
            {s.node}
          </span>
          {s.note && (
            <span className={`t-meta basis-full pl-[6.25rem] lg:mt-2 lg:block lg:pl-0 ${s.key ? "text-accent" : ""}`}>
              {s.note}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
