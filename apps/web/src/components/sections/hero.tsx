import type { ArchLayer, Project } from "@portfolio/content";
import { Button, buttonVariants } from "@portfolio/ui/components/button";
import { Separator } from "@portfolio/ui/components/separator";
import { cn } from "@portfolio/ui/lib/utils";
import { FileDownIcon } from "lucide-react";
import { type CSSProperties, Fragment } from "react";

import { BookMeeting } from "@/components/book-meeting";
import { LightRays } from "@/components/light-rays";
import { LocalTime } from "@/components/local-time";
import { focusSkillSearch } from "@/components/skill-search";
import { useContent } from "@/lib/content";
import { newTab } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { useStory } from "@/lib/story";

type LayeredProject = Project & {
	diagram: { type: "layers"; layers: ArchLayer[] };
};

export function Hero() {
	const { now, profile, projects, sections, ui } = useContent();
	// The hero draws the first project with a layered architecture: the stack the headline claims.
	const stackProject = projects.find(
		(p): p is LayeredProject => p.diagram.type === "layers",
	);
	// Scroll story: the way out. As the hero leaves, its content drifts down more slowly than the
	// page and dims, and the light rays fade, so the first screen recedes instead of just scrolling off.
	const ref = useStory<HTMLElement>(({ root, all }) => {
		const leave = {
			trigger: root,
			start: "top top",
			end: "bottom top",
			scrub: true,
		};
		const content = all(".shell", root)[0];
		const rays = all("canvas", root)[0];
		if (content) {
			gsap.to(content, {
				y: 72,
				opacity: 0.4,
				ease: "none",
				scrollTrigger: leave,
			});
		}
		if (rays) gsap.to(rays, { opacity: 0, ease: "none", scrollTrigger: leave });
	});
	return (
		<section
			ref={ref}
			aria-labelledby="hero-title"
			className="relative isolate overflow-hidden"
		>
			<LightRays />
			<div className="shell pt-24 pb-16 sm:pt-28 lg:pb-20">
				<div className="text-muted-foreground flex items-center justify-between gap-4 text-sm">
					<p className="flex items-center gap-2.5">
						<span
							aria-hidden
							className="bg-primary size-1.5 shrink-0 rounded-full"
						/>
						<span>
							{profile.status.short}
							<span className="hidden sm:inline">{profile.status.more}</span>
						</span>
					</p>
					<p className="shrink-0">
						{/* Reads "14:05 in Libya (UTC+2)". Phones drop the offset; "in Libya" keeps the time from reading as the visitor's own. */}
						<LocalTime timeZone={profile.timeZone} />
						{profile.location}
						<span className="hidden sm:inline"> ({profile.utcOffset})</span>
					</p>
				</div>
				<Separator className="mt-4" />

				{/* Phones read top to bottom: who, the claim, then the stack. From lg the claim takes the
			    left two rows and the portrait and stack frame it on the right. */}
				<div className="mt-10 grid gap-y-8 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-10">
					<div className="flex items-center gap-4 lg:col-span-5 lg:col-start-8 lg:row-start-1">
						<img
							src={profile.photo}
							alt={ui.hero.portraitAlt(profile.name)}
							width={460}
							height={460}
							className="border-border size-14 shrink-0 border object-cover sm:size-16"
						/>
						<p>
							<span className="block text-lg font-semibold tracking-tight">
								{profile.name}
							</span>
							<span className="t-label block">{profile.title}</span>
						</p>
					</div>

					<div className="lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1">
						<h1 id="hero-title" className="t-display max-w-[15ch] text-balance">
							<StaggeredWords text={profile.headline} />
						</h1>
						<p className="t-lead text-muted-foreground mt-8 max-w-[36rem]">
							{profile.intro}
						</p>

						<div className="mt-8 flex flex-wrap items-center gap-3">
							<BookMeeting className="h-11 px-5 text-[0.9375rem]" />
							<a
								href={`#${sections.work.id}`}
								className={cn(
									buttonVariants({ variant: "outline" }),
									"h-11 px-5 text-[0.9375rem]",
								)}
							>
								{ui.hero.seeWork}
							</a>
							<a
								href={profile.resume}
								{...newTab}
								className={cn(
									buttonVariants({ variant: "ghost" }),
									"h-11 gap-2 px-3 text-[0.9375rem]",
								)}
							>
								<FileDownIcon aria-hidden />
								{ui.hero.resume}
							</a>
						</div>
						<p className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-2 text-[0.9375rem]">
							{ui.hero.skillsPrompt}
							<Button
								variant="link"
								className="h-auto p-0 text-[0.9375rem]"
								onClick={focusSkillSearch}
							>
								{ui.hero.skillsSearch}
							</Button>
						</p>
					</div>

					{stackProject && (
						<div className="mt-6 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:mt-0 lg:self-end">
							<HeroStack project={stackProject} />
						</div>
					)}
				</div>

				<div className="mt-16 grid gap-y-4 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
					<h2 className="text-primary text-sm font-medium lg:col-span-3 lg:pt-4">
						{ui.hero.now}
					</h2>
					<ul className="border-border bg-border grid gap-px border sm:grid-cols-3 lg:col-span-9">
						{now.map((n) => (
							<li key={n.what} className="bg-background flex flex-col p-4">
								<span className="font-medium">{n.what}</span>
								<span className="t-label mt-1">{n.where}</span>
								<span className="t-label mt-auto pt-4 tabular-nums">
									{ui.hero.since} {n.since}
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}

/**
 * The project's layer stack, traced once on load from client to data. Each layer
 * lights as the line reaches it (see `.stack-*` in index.css).
 */
function HeroStack({ project }: { project: LayeredProject }) {
	const { sections, ui } = useContent();
	const { layers } = project.diagram;
	return (
		<figure className="border-border bg-card border">
			<ol className="px-5 pt-6 pb-5 sm:px-6">
				{layers.map((l, i) => (
					<li
						key={l.layer}
						style={{ "--i": i } as CSSProperties}
						className="relative grid grid-cols-[0.625rem_3.25rem_1fr] gap-x-4 pb-5 last:pb-0 rtl:grid-cols-[0.625rem_4.25rem_1fr]"
					>
						<span aria-hidden className="flex h-7 items-center">
							<span className="stack-dot size-2.5 rounded-full border" />
						</span>
						{i < layers.length - 1 && (
							<span
								aria-hidden
								className="bg-border-strong absolute start-[calc(0.3125rem-0.5px)] top-[calc(0.875rem+5px)] -bottom-[calc(0.875rem-5px)] w-px"
							>
								<span className="stack-seg bg-primary block size-full" />
							</span>
						)}
						<span className="stack-layer t-label leading-7">{l.layer}</span>
						<span className="stack-layer flex flex-wrap items-center gap-1.5">
							{l.nodes.map((n) => (
								<span
									key={n}
									className="border-border bg-background inline-flex h-7 items-center border px-2 font-mono text-[0.8125rem]"
								>
									{n}
								</span>
							))}
							{l.note && (
								<span className="text-primary text-sm">
									<span aria-hidden className="inline-block rtl:-scale-x-100">
										←
									</span>{" "}
									{l.note}
								</span>
							)}
						</span>
					</li>
				))}
			</ol>
			<figcaption className="border-border text-muted-foreground border-t px-5 py-3 text-sm sm:px-6">
				<a
					href={`#${sections.work.id}`}
					className="text-foreground font-medium underline-offset-4 hover:underline"
				>
					{project.name}
				</a>
				{ui.hero.stackCaption}
			</figcaption>
		</figure>
	);
}

/** The headline, one word at a time: each word rises out of a blur, 100ms after the one before. */
function StaggeredWords({ text }: { text: string }) {
	const words = text.split(" ").filter(Boolean);
	return words.map((word, i) => (
		// Words can repeat, so the index keeps keys unique; the word remounts it on a language switch.
		<Fragment key={`${i}-${word}`}>
			<span className="word-in" style={{ "--i": i } as CSSProperties}>
				{word}
			</span>
			{i < words.length - 1 && " "}
		</Fragment>
	));
}
