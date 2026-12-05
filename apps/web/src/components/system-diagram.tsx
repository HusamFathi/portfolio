import type { ArchLayer, Diagram, PipeStep } from "@portfolio/content";
import { cn } from "@portfolio/ui/lib/utils";

import { useContent } from "@/lib/content";
import { pad2 } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { endInView, useStory } from "@/lib/story";

/* The form follows the system: a layered architecture reads top to bottom,
   an event pipeline reads across on wide screens, in the page's reading direction. */

const node =
	"inline-flex h-7 items-center border border-border bg-card px-2 font-mono text-[0.8125rem] text-foreground";
const dot = "trace-dot size-2 rounded-full border border-border-strong bg-card";

/**
 * The direction a diagram note reads in. A note with Arabic in it reads right to left, even when it
 * opens with a Latin name ("webhooks من Adapty"): `bdi` alone picks its direction from the first
 * letter and would lay that one out left to right, swapping the two nouns. A note with no Arabic
 * ("200 OK < 50 ms") stays left to right so its symbols and numbers keep their order.
 */
const noteDir = (note: string) => (/[؀-ۿ]/.test(note) ? "rtl" : "ltr");

/**
 * Scroll story: as the diagram crosses the screen, a line traces the system one layer or step at
 * a time, the way the hero's stack traces on load. Each step the line has reached lights its dot
 * and the ones ahead wait with a hollow dot, so the visitor watches a request travel the
 * architecture. The text is never dimmed: it stays at full contrast while the line catches up. The
 * line runs across for a pipeline on wide screens and down otherwise. The rules for the lit state
 * are in index.css (`data-trace`); without the story the diagram is the plain figure.
 */
export function SystemDiagram({
	diagram,
	name,
}: {
	diagram: Diagram;
	name: string;
}) {
	const caption = useContent().ui.work.diagram[diagram.type];
	const ref = useStory<HTMLElement>(({ root, wide, rtl, all }) => {
		const steps = all("[data-trace-step]");
		const fills = all("[data-trace-fill]");
		const across = wide && diagram.type === "pipeline";

		root.dataset.trace = "on";
		const trace = gsap.timeline({
			defaults: { ease: "none" },
			scrollTrigger: {
				trigger: root,
				start: "top 90%",
				end: endInView(root),
				scrub: 0.25,
				invalidateOnRefresh: true,
			},
		});
		// One unit of time per line segment: the line reaches step i at time i.
		fills.forEach((fill, i) => {
			trace.fromTo(
				fill,
				across
					? { scaleX: 0, transformOrigin: rtl ? "100% 50%" : "0% 50%" }
					: { scaleY: 0, transformOrigin: "50% 0%" },
				across ? { scaleX: 1 } : { scaleY: 1 },
				i,
			);
		});
		trace.to({}, { duration: 0.6 }); // rest on the finished trace

		const light = () => {
			const time = trace.time();
			steps.forEach((step, i) => {
				step.classList.toggle("is-lit", time >= i - 0.001);
			});
		};
		trace.eventCallback("onUpdate", light);
		light();

		return () => {
			root.removeAttribute("data-trace");
			for (const step of steps) step.classList.remove("is-lit");
		};
	});
	return (
		<figure
			ref={ref}
			className="border-border bg-background border"
			aria-label={caption.ariaLabel(name)}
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
					data-trace-step
					className="trace-step relative grid grid-cols-[0.5rem_1fr] gap-x-4 pb-4 last:pb-0 sm:grid-cols-[4.5rem_0.5rem_1fr]"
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
							className="bg-border-strong absolute start-[calc(0.25rem-0.5px)] top-[calc(0.875rem+4px)] -bottom-[calc(0.875rem-4px)] w-px sm:start-[calc(4.5rem+1rem+0.25rem-0.5px)]"
						>
							<span
								data-trace-fill
								className="trace-fill bg-primary block size-full"
							/>
						</span>
					)}
					<span className="col-start-2 flex flex-wrap items-center gap-1.5 sm:col-start-3">
						{l.nodes.map((n) => (
							<span key={n} className={node}>
								{n}
							</span>
						))}
						{l.note && (
							<span className="text-primary text-sm">
								<span aria-hidden className="inline-block rtl:-scale-x-100">
									←
								</span>{" "}
								<bdi dir={noteDir(l.note)}>{l.note}</bdi>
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
			{steps.map((s, i) => (
				<li
					key={s.step}
					data-trace-step
					className="trace-step relative grid grid-cols-[0.5rem_1fr] gap-x-4 pb-4 last:pb-0 lg:block lg:pb-0"
				>
					{/* Each step owns the line to the next one: down the dots below lg, and across from
					    lg. It starts at this step's dot (label 1.75rem + dot margin 0.5rem + half a dot)
					    and ends at the next, a column and its gap away. The last step trails off. */}
					{i < steps.length - 1 ? (
						<span
							aria-hidden
							className="bg-border-strong absolute start-[calc(0.25rem-0.5px)] top-[calc(0.875rem+4px)] -bottom-[calc(0.875rem-4px)] w-px lg:start-1 lg:top-[calc(2.5rem-0.5px)] lg:bottom-auto lg:h-px lg:w-[calc(100%+0.75rem)]"
						>
							<span
								data-trace-fill
								className="trace-fill bg-primary block size-full"
							/>
						</span>
					) : (
						<span
							aria-hidden
							className="bg-border-strong absolute start-1 top-[calc(2.5rem-0.5px)] hidden h-px w-full lg:block"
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
					<span
						className={cn(
							node,
							"col-start-2 w-fit whitespace-nowrap",
							s.key && "trace-key",
						)}
					>
						{s.node}
					</span>
					{s.note && (
						<span
							className={cn(
								"col-start-2 mt-1.5 block text-sm",
								s.key ? "text-primary font-medium" : "t-label",
							)}
						>
							<bdi dir={noteDir(s.note)}>{s.note}</bdi>
						</span>
					)}
				</li>
			))}
		</ol>
	);
}
