import { Fragment } from "react";

import { Section, Track } from "@/components/section";
import { useContent } from "@/lib/content";
import { ScrollTrigger } from "@/lib/gsap";
import { endInView, rise, useStory } from "@/lib/story";

/**
 * Scroll story: the lead paragraph is read along. Its words start in the muted color and take the
 * full text color one by one as the visitor scrolls, so the pace of the scroll is the pace of the
 * reading. The facts beside it then come up in turn.
 *
 * The words are recolored, not faded: a word at low opacity would sit under 4.5:1 for as long as
 * the visitor reads. Muted text is AA, so every word is legible before and after it is "read". The
 * rules are in index.css (`data-read`); GSAP can't tween the oklch colors, so progress toggles
 * `.is-read` and CSS fades the color.
 */
export function About() {
	const { aboutLead, facts, sections, ui } = useContent();
	const words = aboutLead.split(" ").filter(Boolean);
	const ref = useStory<HTMLDivElement>(({ all }) => {
		const lead = all("[data-lead]")[0];
		const spans = lead ? all("[data-word]", lead) : [];
		if (lead && spans.length) {
			// Word i is read once the scroll has passed i of the n equal parts of the run.
			const paint = (progress: number) => {
				spans.forEach((word, i) => {
					word.classList.toggle("is-read", progress * spans.length > i);
				});
			};
			lead.dataset.read = "on";
			const trigger = ScrollTrigger.create({
				trigger: lead,
				start: "top 88%",
				end: endInView(lead, { bottom: 0.65 }),
				invalidateOnRefresh: true,
				onUpdate: (self) => paint(self.progress),
				onRefresh: (self) => paint(self.progress),
			});
			paint(trigger.progress);
		}
		const list = all("[data-facts]")[0];
		if (list) rise(all("[data-fact]", list), list, { y: 18, stagger: 0.09 });

		return () => {
			lead?.removeAttribute("data-read");
			for (const word of spans) word.classList.remove("is-read");
		};
	});
	return (
		<Section info={sections.about}>
			<Track>
				<div ref={ref} className="grid gap-12 md:grid-cols-9 md:gap-x-8">
					<p
						data-lead
						className="t-lead text-pretty md:col-span-5 md:self-start"
					>
						{words.map((word, i) => (
							// Words can repeat, so the index keeps keys unique.
							<Fragment key={`${i}-${word}`}>
								<span data-word>{word}</span>
								{i < words.length - 1 && " "}
							</Fragment>
						))}
					</p>
					<dl
						data-facts
						className="md:col-span-4"
						aria-label={ui.about.atAGlance}
					>
						{facts.map((f) => (
							<div
								key={f.label}
								data-fact
								className="border-border first:border-border-strong border-t py-3.5"
							>
								<dt className="t-label">{f.label}</dt>
								<dd className="mt-0.5 text-[0.9375rem]">{f.value}</dd>
							</div>
						))}
					</dl>
				</div>
			</Track>
		</Section>
	);
}
