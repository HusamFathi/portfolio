import { aboutLead, facts, sections } from "@portfolio/content";

import { Section, Track } from "@/components/section";

export function About() {
	return (
		<Section info={sections.about}>
			<Track>
				<div className="grid gap-12 md:grid-cols-9 md:gap-x-8">
					<p className="t-lead text-pretty md:col-span-5">{aboutLead}</p>
					<dl className="md:col-span-4" aria-label="At a glance">
						{facts.map((f) => (
							<div
								key={f.label}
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
