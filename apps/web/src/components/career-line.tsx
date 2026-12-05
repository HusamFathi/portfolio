import { cn } from "@portfolio/ui/lib/utils";

import { useContent } from "@/lib/content";
import { gsap } from "@/lib/gsap";
import { endInView, useStory } from "@/lib/story";

type Lane = {
	key: string;
	label: string;
	meta: string;
	/** First year, and the last one, or `null` while it's still going. */
	from: number;
	to: number | null;
	kind: "job" | "product";
};

const yearOf = (text: string) => Number(text.match(/\d{4}/)?.[0]);

/**
 * The career at a glance: every job and product on one time axis, drawn from the same periods
 * the rows below state. It repeats those rows, so screen readers skip it.
 *
 * Scroll story: as it comes into view the years and names settle into place and each bar grows
 * from its first year to today, oldest first, so the visitor watches the work stack up without a
 * gap. The bars grow from the reading start, so they run right to left in Arabic. Only the year
 * lines and the bars fade or scale: the words move and keep their contrast.
 */
export function CareerLine({ className }: { className?: string }) {
	const { experience, projects, ui } = useContent();

	const today = new Date();
	const thisYear = today.getFullYear();
	// How far through this year it is, so "now" sits where it really is and not at the year's end.
	const yearDone = Math.max(
		0.05,
		(today.getTime() - new Date(thisYear, 0, 1).getTime()) / (365.25 * 864e5),
	);

	const lanes: Lane[] = [
		...experience.map<Lane>((e) => ({
			key: e.role,
			label: e.role,
			meta: e.period.length,
			from: yearOf(e.period.start),
			to: Number.isNaN(yearOf(e.period.end)) ? null : yearOf(e.period.end),
			kind: "job",
		})),
		...projects.map<Lane>((p) => ({
			key: p.name,
			label: p.name,
			meta: p.kind,
			from: yearOf(p.period),
			to: null,
			kind: "product",
		})),
	].sort((a, b) => a.from - b.from);

	const first = Math.min(...lanes.map((l) => l.from));
	const years = Array.from(
		{ length: thisYear - first + 1 },
		(_, i) => first + i,
	);
	const span = years.length;
	const pct = (units: number) => `${(units / span) * 100}%`;
	const nowAt = thisYear - first + yearDone;
	const columns = { gridTemplateColumns: `repeat(${span}, minmax(0, 1fr))` };

	const ref = useStory<HTMLElement>(({ root, all, rtl }) => {
		const origin = rtl ? "100% 50%" : "0% 50%";
		const timeline = gsap.timeline({
			defaults: { ease: "none" },
			scrollTrigger: {
				trigger: root,
				start: "top 90%",
				end: endInView(root),
				scrub: 0.3,
				invalidateOnRefresh: true,
			},
		});
		timeline
			.from(
				all("[data-year]"),
				{ y: 10, stagger: 0.06, duration: 0.3, ease: "power2.out" },
				0,
			)
			.from(
				all("[data-grid]"),
				{ opacity: 0, stagger: 0.06, duration: 0.3 },
				0,
			);

		const labels = all("[data-lane]");
		const bars = all("[data-bar]");
		bars.forEach((bar, i) => {
			const at = 0.45 + i * 0.55;
			timeline
				.from(labels[i], { y: 12, duration: 0.35, ease: "power2.out" }, at)
				.from(
					bar,
					{
						scaleX: 0,
						transformOrigin: origin,
						duration: 0.9,
						ease: "power2.inOut",
					},
					at,
				);
		});
		// Today's line draws down from the top; its name, which is text, is wiped in with it from
		// the top and settles into place, so the word never shows before its line or at partial
		// opacity.
		timeline
			.from(
				all("[data-now]"),
				{ scaleY: 0, transformOrigin: "50% 0%", duration: 0.5 },
				">-0.3",
			)
			.from(
				all("[data-now-label]"),
				{
					clipPath: "inset(0% -10% 100% -10%)",
					y: -8,
					duration: 0.5,
					clearProps: "clipPath",
				},
				"<",
			);
	});

	return (
		<figure
			ref={ref}
			aria-hidden
			className={cn("border-border bg-background border", className)}
		>
			<div className="px-4 pt-5 pb-10 sm:px-5 sm:pt-6">
				<div className="relative">
					{/* The year lines run behind every row. */}
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 grid"
						style={columns}
					>
						{years.map((y) => (
							<span key={y} data-grid className="border-border border-s" />
						))}
					</div>

					<ol className="relative grid" style={columns}>
						{years.map((y) => (
							<li
								key={y}
								data-year
								className="t-label ps-2 text-[0.8125rem] tabular-nums max-sm:even:invisible"
							>
								{y}
							</li>
						))}
					</ol>

					<ul className="relative mt-6 space-y-6">
						{lanes.map((l) => {
							const start = l.from - first;
							const end = l.to === null ? nowAt : l.to - first + 1;
							return (
								<li key={l.key}>
									<p
										data-lane
										className="flex flex-wrap items-baseline gap-x-3 ps-2"
									>
										<span className="font-medium">{l.label}</span>
										<span className="t-label">{l.meta}</span>
									</p>
									<div className="relative mt-2 h-2.5">
										<span
											data-bar
											className={cn(
												"absolute inset-y-0",
												l.kind === "job" ? "bg-primary" : "bg-primary/45",
											)}
											style={{
												insetInlineStart: pct(start),
												width: pct(end - start),
											}}
										/>
									</div>
								</li>
							);
						})}
					</ul>

					{/* Today: a line down through every row, named below. The line and its name are separate
					    pieces, so the story can draw the line and only move the name: a fade on the line
					    would fade the name with it. */}
					<span
						className="absolute -top-1 -bottom-2 w-px"
						style={{ insetInlineStart: pct(nowAt) }}
					>
						<span data-now className="bg-primary absolute inset-0" />
						<span
							data-now-label
							className="text-primary absolute end-1 top-full mt-1 text-sm font-medium whitespace-nowrap"
						>
							{ui.hero.now}
						</span>
					</span>
				</div>
			</div>
		</figure>
	);
}
