import type { Content } from "@portfolio/content";

export type ToolHit = { name: string; primary: boolean };
export type ToolGroupHit = { group: string; tools: ToolHit[] };
/** A project or role that mentions the keyword, with the proof to show for it. */
export type WorkHit = {
	title: string;
	meta: string;
	/** Technologies that match. */
	tags: string[];
	/** The first sentence that matches, when no technology does or to add context. */
	snippet?: string;
};
export type SkillSearchResult = {
	tools: ToolGroupHit[];
	projects: WorkHit[];
	roles: WorkHit[];
	/** Tools plus projects plus roles. */
	total: number;
};

export const normalize = (text: string) =>
	text.trim().toLowerCase().replace(/\s+/g, " ");

/** Searches the toolkit, projects and jobs for a keyword. Empty when the query is blank. */
export function searchSkills(
	content: Pick<Content, "toolkit" | "projects" | "experience">,
	rawQuery: string,
): SkillSearchResult {
	const q = normalize(rawQuery);
	const empty = { tools: [], projects: [], roles: [], total: 0 };
	if (!q) return empty;
	const has = (text: string) => text.toLowerCase().includes(q);

	const tools = content.toolkit.flatMap((g): ToolGroupHit[] => {
		// A group's name matches ("mobile") → show the whole group.
		const all = g.group.toLowerCase().includes(q);
		const tools = [
			...g.primary.map((name) => ({ name, primary: true })),
			...g.rest.map((name) => ({ name, primary: false })),
		].filter((t) => all || has(t.name));
		return tools.length ? [{ group: g.group, tools }] : [];
	});

	const projects = content.projects.flatMap((p): WorkHit[] => {
		const tags = p.stack.filter(has);
		const snippet = [...p.built, p.summary, p.outcome].find(has);
		return tags.length || snippet || has(p.name) || has(p.kind)
			? [{ title: p.name, meta: `${p.kind} / ${p.period}`, tags, snippet }]
			: [];
	});

	const roles = content.experience.flatMap((j): WorkHit[] => {
		const tags = j.tech.filter(has);
		const snippet = [...j.points, j.summary].find(has);
		return tags.length || snippet || has(j.role)
			? [
					{
						title: j.role,
						meta: `${j.company} / ${j.period.start} - ${j.period.end}`,
						tags,
						snippet,
					},
				]
			: [];
	});

	const toolCount = tools.reduce((n, g) => n + g.tools.length, 0);
	return {
		tools,
		projects,
		roles,
		total: toolCount + projects.length + roles.length,
	};
}
