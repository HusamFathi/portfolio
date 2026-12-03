import { Fragment } from "react";

import { Section, Track } from "@/components/section";
import { useContent } from "@/lib/content";
import { gsap } from "@/lib/gsap";
import { endInView, rise, useStory } from "@/lib/story";

/**
 * Scroll story: the lead paragraph is read along. Its words start dim and brighten one by one
 * as the visitor scrolls, so the pace of the scroll is the pace of the reading. The facts beside
 * it then come up in turn.
 */
export function About() {
	const { aboutLead, facts, sections, ui } = useContent();
	const words = aboutLead.split(" ").filter(Boolean);
	const ref = useStory<HTMLDivElement>(({ all }) => {
		const lead = all("[data-lead]")[0];
		if (lead) {
			gsap.fromTo(
				all("[data-word]", lead),
				{ opacity: 0.18 },
				{
					opacity: 1,
					ease: "none",
					stagger: 0.1,
					duration: 0.3,
					scrollTrigger: {
						trigger: lead,
						start: "top 88%",
						end: endInView(lead, { bottom: 0.65 }),
						scrub: 0.3,
						invalidateOnRefresh: true,
					},
				},
			);
		}
		const list = all("[data-facts]")[0];
		if (list) rise(all("[data-fact]", list), list, { y: 18, stagger: 0.09 });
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
