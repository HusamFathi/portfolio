import {
	moreWork,
	type Project,
	profile,
	projects,
	type SmallProject,
	sections,
} from "@portfolio/content";
import { Badge } from "@portfolio/ui/components/badge";
import { buttonVariants } from "@portfolio/ui/components/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@portfolio/ui/components/card";
import { cn } from "@portfolio/ui/lib/utils";
import { ArrowUpRightIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Section } from "@/components/section";
import { SystemDiagram } from "@/components/system-diagram";
import { newTab } from "@/lib/format";

export function Work() {
	return (
		<Section info={sections.work}>
			<div className="space-y-10 lg:space-y-14">
				{projects.map((p) => (
					<ProjectCard key={p.name} project={p} />
				))}
			</div>
			<AlsoShipped />
		</Section>
	);
}

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function ProjectCard({ project: p }: { project: Project }) {
	const titleId = `project-${slug(p.name)}`;
	return (
		<article aria-labelledby={titleId}>
			<Card className="[--card-spacing:--spacing(6)] lg:[--card-spacing:--spacing(10)] gap-0 py-0 text-base">
				<CardHeader className="gap-8 border-b pt-(--card-spacing) lg:grid-cols-12">
					<div className="lg:col-span-8">
						<h3 id={titleId} className="t-project">
							{p.name}
						</h3>
						<p className="text-muted-foreground mt-2 text-lg">{p.kind}</p>
						<p className="t-lead mt-6 max-w-[40rem] text-pretty">{p.outcome}</p>
					</div>
					<dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-[0.9375rem] lg:col-span-4 lg:grid-cols-1 lg:content-start">
						<Meta label="Role">{p.role}</Meta>
						<Meta label="Period">
							<span className="tabular-nums">{p.period}</span>
						</Meta>
						<Meta label="Platforms" className="col-span-2 lg:col-span-1">
							{p.surfaces.join(", ")}
						</Meta>
					</dl>
				</CardHeader>

				<CardContent className="grid gap-x-8 gap-y-10 py-(--card-spacing) lg:grid-cols-12">
					<div className="lg:col-span-12">
						<SystemDiagram diagram={p.diagram} name={p.name} />
					</div>
					<p className="text-muted-foreground lg:col-span-4">{p.summary}</p>
					<div className="lg:col-span-8">
						<h4 className="text-sm font-medium">What I built</h4>
						<ul className="mt-3 grid md:grid-cols-2 md:gap-x-8">
							{p.built.map((b) => (
								<li
									key={b}
									className="border-border text-muted-foreground border-t py-4 text-[0.9375rem] leading-relaxed"
								>
									{b}
								</li>
							))}
						</ul>
					</div>
				</CardContent>

				<CardFooter className="bg-muted/40 flex-wrap items-center justify-between gap-x-8 gap-y-5">
					<ul aria-label={`${p.name} stack`} className="flex flex-wrap gap-1.5">
						{p.stack.map((s) => (
							<li key={s}>
								<Badge
									variant="outline"
									className="h-7 px-2 font-mono text-[0.8125rem] font-normal"
								>
									{s}
								</Badge>
							</li>
						))}
					</ul>
					{p.links.length > 0 && (
						<div className="flex flex-wrap gap-2">
							{p.links.map((l) => (
								<a
									key={l.url}
									href={l.url}
									{...newTab}
									aria-label={`${p.name} on ${l.label}`}
									className={cn(
										buttonVariants({ variant: "outline" }),
										"h-10 gap-1.5 px-3.5 text-sm",
									)}
								>
									{l.label}
									<ArrowUpRightIcon aria-hidden />
								</a>
							))}
						</div>
					)}
				</CardFooter>
			</Card>
		</article>
	);
}

function Meta({
	label,
	className,
	children,
}: {
	label: string;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div className={className}>
			<dt className="t-label">{label}</dt>
			<dd className="mt-1">{children}</dd>
		</div>
	);
}

function AlsoShipped() {
	return (
		<div className="mt-20 grid gap-y-6 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
			<div className="lg:col-span-3">
				<h3 className="text-lg font-semibold tracking-tight">Also shipped</h3>
				<p className="t-label mt-1">Smaller apps on Google Play.</p>
			</div>
			<div className="lg:col-span-9">
				<ul className="border-border border-b">
					{moreWork.map((w) => (
						<li key={w.name}>
							<SmallProjectRow work={w} />
						</li>
					))}
				</ul>
				<div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
					<span className="t-label">Google Play developer accounts</span>
					<ul className="flex flex-wrap gap-2">
						{profile.playAccounts.map((a) => (
							<li key={a.label}>
								<Badge
									variant="outline"
									render={
										<a
											href={a.url}
											{...newTab}
											aria-label={`${a.label} on Google Play`}
										/>
									}
									className="h-8 gap-1.5 px-2.5 font-mono text-[0.8125rem] font-normal"
								>
									{a.label}
									<ArrowUpRightIcon aria-hidden />
								</Badge>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}

function SmallProjectRow({ work: w }: { work: SmallProject }) {
	const cls =
		"grid gap-y-1 border-border border-t py-4 sm:grid-cols-9 sm:gap-x-6";
	const inner = (
		<>
			<span className="group-hover:text-primary font-medium transition-colors sm:col-span-3">
				{w.name}
			</span>
			<span className="text-muted-foreground text-[0.9375rem] sm:col-span-4">
				{w.description}
			</span>
			<span className="t-label flex items-start justify-between gap-3 sm:col-span-2 sm:justify-end sm:text-right">
				{w.meta}
				{w.url && (
					<ArrowUpRightIcon
						aria-hidden
						className="text-foreground size-4 shrink-0 translate-y-0.5"
					/>
				)}
			</span>
		</>
	);
	return w.url ? (
		<a href={w.url} {...newTab} className={cn("group", cls)}>
			{inner}
		</a>
	) : (
		<div className={cls}>{inner}</div>
	);
}
