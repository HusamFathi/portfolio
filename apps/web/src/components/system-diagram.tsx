import type { ArchLayer, Diagram, PipeStep } from "@portfolio/content";
import { cn } from "@portfolio/ui/lib/utils";

import { pad2 } from "@/lib/format";

/* The form follows the system: a layered architecture reads top to bottom,
   an event pipeline reads left to right on wide screens. */

const captions = {
	layers: {
		label: "Architecture",
		note: "Request path, top to bottom",
		aria: "architecture",
	},
	pipeline: {
		label: "Event flow",
		note: "Per incoming event",
		aria: "event flow",
	},
} as const;

const node =
	"inline-flex h-7 items-center border border-border bg-card px-2 font-mono text-[0.8125rem] text-foreground";
const dot = "size-2 rounded-full border border-border-strong bg-card";

export function SystemDiagram({
	diagram,
	name,
}: {
	diagram: Diagram;
	name: string;
}) {
	const caption = captions[diagram.type];
	return (
		<figure
			className="border-border bg-background border"
			aria-label={`${name} ${caption.aria}`}
		>
			<figcaption className="border-border flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b px-4 py-3 sm:px-5">
				<span className="text-sm font-medium">{caption.label}</span>
				<span className="t-label">{caption.note}</span>
			</figcaption>
			{diagram.type === "layers" ? (
				<Layers layers={diagram.layers} />
			) : (
				<Pipeline steps={diagram.steps} />
			)}
		</figure>
	);
}

function Layers({ layers }: { layers: ArchLayer[] }) {
	return (
		<ol className="px-4 py-5 sm:px-5">
			{layers.map((l, i) => (
				<li
					key={l.layer}
					className="relative grid grid-cols-[0.5rem_1fr] gap-x-4 pb-4 last:pb-0 sm:grid-cols-[4.5rem_0.5rem_1fr]"
				>
					<span className="t-label col-start-2 leading-7 sm:col-start-1">
						{l.layer}
					</span>
					<span
						aria-hidden
						className="row-span-2 row-start-1 flex h-7 items-center sm:col-start-2 sm:row-span-1"
					>
						<span className={dot} />
					</span>
					{i < layers.length - 1 && (
						<span
							aria-hidden
							className="bg-border-strong absolute top-[calc(0.875rem+4px)] -bottom-[calc(0.875rem-4px)] left-[calc(0.25rem-0.5px)] w-px sm:left-[calc(4.5rem+1rem+0.25rem-0.5px)]"
						/>
					)}
					<span className="col-start-2 flex flex-wrap items-center gap-1.5 sm:col-start-3">
						{l.nodes.map((n) => (
							<span key={n} className={node}>
								{n}
							</span>
						))}
						{l.note && (
							<span className="text-primary text-sm">
								<span aria-hidden>← </span>
								{l.note}
							</span>
						)}
					</span>
				</li>
			))}
		</ol>
	);
}

function Pipeline({ steps }: { steps: PipeStep[] }) {
	return (
		<ol className="relative px-4 py-5 sm:px-5 lg:grid lg:grid-cols-6 lg:gap-x-3 lg:py-6">
			{/* Horizontal connector through the step dots on wide screens: padding 1.5rem + label 1.75rem + dot margin 0.5rem + half a dot. */}
			<span
				aria-hidden
				className="bg-border-strong absolute top-[calc(4rem-0.5px)] right-5 left-5 hidden h-px lg:block"
			/>
			{steps.map((s, i) => (
				<li
					key={s.step}
					className="relative grid grid-cols-[0.5rem_1fr] gap-x-4 pb-4 last:pb-0 lg:block lg:pb-0"
				>
					{i < steps.length - 1 && (
						<span
							aria-hidden
							className="bg-border-strong absolute top-[calc(0.875rem+4px)] -bottom-[calc(0.875rem-4px)] left-[calc(0.25rem-0.5px)] w-px lg:hidden"
						/>
					)}
					<span
						aria-hidden
						className="row-span-3 flex h-7 items-center lg:hidden"
					>
						<span className={dot} />
					</span>
					<span className="t-label leading-7 lg:block">
						<span className="text-foreground tabular-nums">{pad2(i + 1)}</span>{" "}
						{s.step}
					</span>
					<span aria-hidden className="relative z-10 my-2 hidden h-2 lg:flex">
						<span className={dot} />
					</span>
					<span className={cn(node, "col-start-2 w-fit whitespace-nowrap")}>
						{s.node}
					</span>
					{s.note && (
						<span
							className={cn(
								"col-start-2 mt-1.5 block text-sm",
								s.key ? "text-primary font-medium" : "t-label",
							)}
						>
							{s.note}
						</span>
					)}
				</li>
			))}
		</ol>
	);
}
