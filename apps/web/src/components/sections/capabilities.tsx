import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@portfolio/ui/components/accordion";
import { Badge } from "@portfolio/ui/components/badge";
import { useMemo, useState } from "react";

import { Section, Track } from "@/components/section";
import {
	SkillSearchPanel,
	SkillSearchResults,
} from "@/components/skill-search";
import { useContent } from "@/lib/content";
import { gsap } from "@/lib/gsap";
import { searchSkills } from "@/lib/skill-search";
import { rise, useStory } from "@/lib/story";

export function Capabilities() {
	const content = useContent();
	const { coreCapabilities, sections, toolkit, ui } = content;
	const [query, setQuery] = useState("");
	const searching = query.trim() !== "";
	const result = useMemo(() => searchSkills(content, query), [content, query]);
	const toolCount = toolkit.reduce(
		(n, g) => n + g.primary.length + g.rest.length,
		0,
	);

	/*
	 * Scroll story. From lg the section pins and the four areas take the screen one after another:
	 * each rises into the middle as the one before lifts away, while a rail beside them shows how
	 * far through the four the visitor is. The same four list items, stacked in one cell and set
	 * larger (index.css, `cap-stage`). On narrower screens the grid stays a grid and its tiles rise
	 * in as they arrive. The page never scrolls sideways or snaps; the pin is just longer scroll.
	 */
	const stageRef = useStory<HTMLDivElement>(({ root, all, wide }) => {
		const items = all("[data-cap]");
		if (!wide) {
			rise(items, root, { y: 24, stagger: 0.1 });
			return;
		}

		const names = all("[data-cap-name]");
		const marker = all("[data-cap-marker]")[0];
		const count = items.length;

		root.dataset.stage = "on";
		const stage = gsap.timeline({
			defaults: { ease: "none" },
			scrollTrigger: {
				trigger: root,
				start: "center center",
				end: () => `+=${Math.round(window.innerHeight * 0.55 * count)}`,
				pin: true,
				scrub: 0.4,
				anticipatePin: 1,
				invalidateOnRefresh: true,
			},
		});
		// An area is wiped in from its top edge and wiped out the same way, never faded: at partial
		// opacity its text would sit under 4.5:1 for most of the scroll between two areas. Whatever
		// is shown is at full strength. The 10% beyond the box at the open end keeps ascenders and
		// descenders from being cut once the area has arrived.
		const OPEN = "inset(-10% -10% -10% -10%)";
		const NOT_YET = "inset(0% -10% 100% -10%)";
		const GONE = "inset(100% -10% 0% -10%)";
		items.forEach((item, i) => {
			if (i > 0) {
				stage.fromTo(
					item,
					{ clipPath: NOT_YET, y: 56 },
					{ clipPath: OPEN, y: 0, duration: 0.35, ease: "power2.out" },
					i - 0.2,
				);
			}
			if (i < count - 1) {
				// Starts from OPEN by name, and must not render that at once: the arrival above has
				// already set this area's closed state, and an immediate render would undo it.
				stage.fromTo(
					item,
					{ clipPath: OPEN },
					{
						clipPath: GONE,
						y: -56,
						duration: 0.25,
						ease: "power2.in",
						immediateRender: false,
					},
					i + 0.6,
				);
			}
		});
		if (marker) {
			stage.to(marker, { yPercent: (count - 1) * 100, duration: count - 1 }, 0);
		}
		stage.set({}, {}, count); // one unit of scroll per area, and the last one rests

		const light = () => {
			const active = Math.min(count - 1, Math.floor(stage.time() + 0.4));
			names.forEach((name, i) => {
				name.classList.toggle("is-on", i === active);
			});
		};
		stage.eventCallback("onUpdate", light);
		light();

		return () => {
			root.removeAttribute("data-stage");
			for (const name of names) name.classList.remove("is-on");
		};
	});

	return (
		<Section info={sections.capabilities}>
			<div ref={stageRef} className="cap-stage grid lg:grid-cols-12 lg:gap-x-8">
				<div aria-hidden className="cap-rail lg:col-span-3">
					<div className="relative h-full">
						<span className="bg-border absolute inset-y-0 start-0 w-px" />
						<span
							data-cap-marker
							className="bg-primary absolute start-0 top-0 w-0.5"
							style={{ height: `${100 / coreCapabilities.length}%` }}
						/>
						<ol className="text-muted-foreground flex h-full flex-col">
							{coreCapabilities.map((c) => (
								<li
									key={c.area}
									data-cap-name
									className="flex flex-1 items-center ps-5 text-[0.9375rem]"
								>
									{c.area}
								</li>
							))}
						</ol>
					</div>
				</div>
				<ul className="cap-list border-border bg-border grid gap-px border sm:grid-cols-2 lg:col-span-9 lg:col-start-4">
					{coreCapabilities.map((c) => (
						<li
							key={c.area}
							data-cap
							className="cap-item bg-background p-5 sm:p-6"
						>
							<p className="t-label">{c.area}</p>
							<h3 className="cap-lead mt-2 text-xl font-semibold tracking-tight">
								{c.lead}
							</h3>
							<p className="cap-text text-muted-foreground mt-2 text-[0.9375rem]">
								{c.description}
							</p>
						</li>
					))}
				</ul>
			</div>

			<Track className="mt-12">
				<SkillSearchPanel value={query} onChange={setQuery} />
			</Track>

			<Track className="mt-8">
				{/* Always mounted, so the result count is announced when it appears: a status message that
				    arrives together with its own live region is often missed (WCAG 4.1.3). */}
				<p role="status" className="sr-only">
					{searching
						? result.total === 0
							? ui.capabilities.search.noMatches(query.trim())
							: ui.capabilities.search.results(query.trim(), result.total)
						: ""}
				</p>
				{searching ? (
					<SkillSearchResults
						query={query}
						result={result}
						hrefs={{
							projects: `#${sections.work.id}`,
							roles: `#${sections.experience.id}`,
						}}
					/>
				) : (
					<Accordion className="border-border border-y">
						<AccordionItem value="toolkit">
							<AccordionTrigger className="min-h-16 items-center py-3 text-base hover:no-underline">
								<span>
									<span className="block text-[1.0625rem] font-medium">
										{ui.capabilities.fullToolkit}
									</span>
									<span className="t-label block font-normal">
										{ui.capabilities.toolkitSize(toolkit.length, toolCount)}
									</span>
								</span>
							</AccordionTrigger>
							<AccordionContent className="pb-6 text-base">
								<p className="t-label pb-4">{ui.capabilities.toolkitKey}</p>
								<dl>
									{toolkit.map((g) => (
										<div
											key={g.group}
											className="border-border grid gap-y-2 border-t py-3.5 sm:grid-cols-9 sm:gap-x-6"
										>
											<dt className="t-label sm:col-span-2 sm:pt-0.5">
												{g.group}
											</dt>
											<dd className="flex flex-wrap gap-1.5 sm:col-span-7">
												{g.primary.map((t) => (
													<Badge
														key={t}
														variant="secondary"
														className="h-7 px-2 font-mono text-[0.8125rem] font-normal"
													>
														{t}
													</Badge>
												))}
												{g.rest.map((t) => (
													<Badge
														key={t}
														variant="outline"
														className="text-muted-foreground h-7 px-2 font-mono text-[0.8125rem] font-normal"
													>
														{t}
													</Badge>
												))}
											</dd>
										</div>
									))}
								</dl>
							</AccordionContent>
						</AccordionItem>
					</Accordion>
				)}
			</Track>
		</Section>
	);
}
