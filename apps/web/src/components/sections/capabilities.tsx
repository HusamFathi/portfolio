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
import { searchSkills } from "@/lib/skill-search";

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
	return (
		<Section info={sections.capabilities}>
			<Track>
				<ul className="border-border bg-border grid gap-px border sm:grid-cols-2">
					{coreCapabilities.map((c) => (
						<li key={c.area} className="bg-background p-5 sm:p-6">
							<p className="t-label">{c.area}</p>
							<h3 className="mt-2 text-xl font-semibold tracking-tight">
								{c.lead}
							</h3>
							<p className="text-muted-foreground mt-2 text-[0.9375rem]">
								{c.description}
							</p>
						</li>
					))}
				</ul>
			</Track>

			<Track className="mt-12">
				<SkillSearchPanel value={query} onChange={setQuery} />
			</Track>

			<Track className="mt-8">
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
