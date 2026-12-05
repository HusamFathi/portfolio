import { Badge } from "@portfolio/ui/components/badge";
import { Button } from "@portfolio/ui/components/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@portfolio/ui/components/card";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@portfolio/ui/components/input-group";
import { SearchIcon, XIcon } from "lucide-react";
import { Fragment } from "react";

import { useContent } from "@/lib/content";
import {
	normalize,
	type SkillSearchResult,
	type WorkHit,
} from "@/lib/skill-search";

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Wraps each occurrence of the query in <mark>. */
function Highlight({ text, query }: { text: string; query: string }) {
	const q = normalize(query);
	if (!q) return text;
	const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "gi"));
	return parts.map((part, i) =>
		i % 2 ? (
			<mark key={i} className="bg-primary/25 text-foreground rounded-xs">
				{part}
			</mark>
		) : (
			<Fragment key={i}>{part}</Fragment>
		),
	);
}

const PANEL_ID = "skill-search";
const INPUT_ID = "skill-search-input";

/** Scrolls to the search panel and puts the cursor in the box, for the header button. */
export function focusSkillSearch() {
	const panel = document.getElementById(PANEL_ID);
	const input = document.getElementById(INPUT_ID);
	if (!panel || !input) return;
	const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
	panel.scrollIntoView({
		block: "start",
		behavior: reduce ? "auto" : "smooth",
	});
	input.focus({ preventScroll: true });
}

/** The search box with the reason to use it and a few keywords to try. */
export function SkillSearchPanel({
	value,
	onChange,
}: {
	value: string;
	onChange: (value: string) => void;
}) {
	const { ui } = useContent();
	const { search } = ui.capabilities;
	return (
		<Card
			id={PANEL_ID}
			className="[--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]"
		>
			<CardHeader>
				<CardTitle className="text-xl font-semibold tracking-tight">
					{search.title}
				</CardTitle>
				<CardDescription className="max-w-[40rem] text-[0.9375rem]">
					{search.hint}
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<InputGroup className="h-12">
					<InputGroupAddon>
						<SearchIcon aria-hidden />
					</InputGroupAddon>
					<InputGroupInput
						id={INPUT_ID}
						type="search"
						value={value}
						onChange={(e) => onChange(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Escape") onChange("");
						}}
						aria-label={search.label}
						placeholder={search.placeholder}
						autoComplete="off"
						spellCheck={false}
						className="text-base md:text-base [&::-webkit-search-cancel-button]:appearance-none"
					/>
					{value && (
						<InputGroupAddon align="inline-end">
							<InputGroupButton
								size="icon-sm"
								aria-label={search.clear}
								onClick={() => onChange("")}
							>
								<XIcon aria-hidden />
							</InputGroupButton>
						</InputGroupAddon>
					)}
				</InputGroup>
				<div className="flex flex-wrap items-center gap-2">
					<span className="t-label">{search.tryLabel}</span>
					{search.suggestions.map((s) => (
						<Button
							key={s}
							variant="outline"
							size="sm"
							className="font-mono font-normal"
							onClick={() => onChange(s)}
						>
							{s}
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
}

export function SkillSearchResults({
	query,
	result,
	hrefs,
}: {
	query: string;
	result: SkillSearchResult;
	/** Section anchors the project and role hits link to. */
	hrefs: { projects: string; roles: string };
}) {
	const { ui } = useContent();
	const { search } = ui.capabilities;
	const shown = query.trim();
	return (
		<div>
			{/* The count is announced by the live region in Capabilities, which is on the page before the
			    first keystroke so screen readers are already listening when it changes. */}
			{result.total === 0 ? (
				<p className="text-muted-foreground border-border border-y py-8">
					{search.noMatches(shown)}
				</p>
			) : (
				<div className="space-y-10">
					<p className="t-label">{search.results(shown, result.total)}</p>
					{result.tools.length > 0 && (
						<section aria-label={search.tools}>
							<h3 className="t-label pb-3">{search.tools}</h3>
							<dl>
								{result.tools.map((g) => (
									<div
										key={g.group}
										className="border-border grid gap-y-2 border-t py-3.5 sm:grid-cols-9 sm:gap-x-6"
									>
										<dt className="t-label sm:col-span-2 sm:pt-0.5">
											<Highlight text={g.group} query={query} />
										</dt>
										<dd className="flex flex-wrap gap-1.5 sm:col-span-7">
											{g.tools.map((t) => (
												<Badge
													dir="ltr"
													key={t.name}
													variant={t.primary ? "secondary" : "outline"}
													className={
														t.primary
															? "h-7 px-2 font-mono text-[0.8125rem] font-normal"
															: "text-muted-foreground h-7 px-2 font-mono text-[0.8125rem] font-normal"
													}
												>
													<Highlight text={t.name} query={query} />
												</Badge>
											))}
										</dd>
									</div>
								))}
							</dl>
						</section>
					)}

					<WorkHits
						title={search.projects}
						hits={result.projects}
						query={query}
						href={hrefs.projects}
					/>
					<WorkHits
						title={search.roles}
						hits={result.roles}
						query={query}
						href={hrefs.roles}
					/>
				</div>
			)}
		</div>
	);
}

function WorkHits({
	title,
	hits,
	query,
	href,
}: {
	title: string;
	hits: WorkHit[];
	query: string;
	href: string;
}) {
	if (!hits.length) return null;
	return (
		<section aria-label={title}>
			<h3 className="t-label pb-3">{title}</h3>
			<ul>
				{hits.map((h) => (
					<li key={h.title} className="border-border border-t py-4">
						<a
							href={href}
							className="hover:text-primary inline-block text-lg font-semibold tracking-tight transition-colors"
						>
							<Highlight text={h.title} query={query} />
						</a>
						<p className="text-muted-foreground mt-0.5 text-sm">{h.meta}</p>
						{h.tags.length > 0 && (
							<ul className="mt-3 flex flex-wrap gap-1.5">
								{h.tags.map((t) => (
									<li key={t}>
										<Badge
											dir="ltr"
											variant="secondary"
											className="h-6 px-2 font-mono text-[0.75rem] font-normal"
										>
											<Highlight text={t} query={query} />
										</Badge>
									</li>
								))}
							</ul>
						)}
						{h.snippet && (
							<p className="text-muted-foreground mt-3 max-w-[42rem] text-[0.9375rem] leading-relaxed">
								<Highlight text={h.snippet} query={query} />
							</p>
						)}
					</li>
				))}
			</ul>
		</section>
	);
}
