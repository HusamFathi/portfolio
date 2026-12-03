import { Badge } from "@portfolio/ui/components/badge";
import { cn } from "@portfolio/ui/lib/utils";
import type { ReactNode } from "react";

import { CareerLine } from "@/components/career-line";
import { Section } from "@/components/section";
import { useContent } from "@/lib/content";
import { rise, useStory } from "@/lib/story";

/**
 * Scroll story: the career line draws itself first (career-line.tsx), then each role and the
 * education come up in turn, their points following one by one as they reach the screen.
 */
export function Experience() {
	const { education, experience, sections, ui } = useContent();
	const ref = useStory<HTMLDivElement>(({ all }) => {
		for (const row of all("[data-row]")) {
			rise(Array.from(row.children), row, { stagger: 0.12 });
			const points = all("[data-point]", row);
			if (points[0]) {
				rise(points, points[0], { y: 16, stagger: 0.09, delay: 0.1 });
			}
		}
	});
	return (
		<Section info={sections.experience}>
			<div ref={ref}>
				<CareerLine className="mb-12 lg:mb-16" />
				<ol>
					{experience.map((e) => (
						<li key={e.role}>
							<DatedRow
								date={`${e.period.start} - ${e.period.end}`}
								caption={e.period.length}
								className={e.primary ? "border-border-strong" : undefined}
							>
								<h3 className="t-h3">{e.role}</h3>
								<p className="mt-1.5 text-lg">
									{e.company}{" "}
									<span className="text-muted-foreground">/ {e.org}</span>
								</p>
								<p className="mt-5 max-w-[42rem]">{e.summary}</p>
								<ul className="mt-5 max-w-[42rem] space-y-2.5">
									{e.points.map((pt) => (
										<li
											key={pt}
											data-point
											className="text-muted-foreground grid grid-cols-[1.25rem_1fr] text-[0.9375rem] leading-relaxed"
										>
											<span
												aria-hidden
												className="bg-primary mt-[0.6em] size-1.5"
											/>
											{pt}
										</li>
									))}
								</ul>
								<ul
									aria-label={ui.experience.technologies}
									className="mt-6 flex flex-wrap gap-1.5"
								>
									{e.tech.map((t) => (
										<li key={t}>
											<Badge
												variant="secondary"
												className="h-6 px-2 font-mono text-[0.75rem] font-normal"
											>
												{t}
											</Badge>
										</li>
									))}
								</ul>
							</DatedRow>
						</li>
					))}
				</ol>

				<DatedRow date={education.year} caption={ui.experience.education}>
					<h3 className="text-xl font-semibold tracking-tight">
						{education.degree}
					</h3>
					<p className="mt-1.5 text-lg">{education.school}</p>
					<p className="t-label mt-4">
						{ui.experience.certification}:{" "}
						{education.certifications.join(ui.listSeparator)}
					</p>
				</DatedRow>
			</div>
		</Section>
	);
}

/** A row on the section grid with a date in the rail and the entry in the content column. */
function DatedRow({
	date,
	caption,
	className,
	children,
}: {
	date: string;
	caption: string;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			data-row
			className={cn(
				"border-border grid gap-y-4 border-t pt-8 pb-14 lg:grid-cols-12 lg:gap-x-8",
				className,
			)}
		>
			<p className="lg:col-span-3">
				<span className="block font-medium tabular-nums">{date}</span>
				<span className="t-label block">{caption}</span>
			</p>
			<div className="lg:col-span-9">{children}</div>
		</div>
	);
}
