import type { SectionInfo } from "@portfolio/content";
import { cn } from "@portfolio/ui/lib/utils";
import { Fragment, type ReactNode } from "react";

import { rise, useStory } from "@/lib/story";

/**
 * A page section on the shared 12-column grid: the section name sits in a 3-column rail,
 * the heading and intro in the remaining 9. Children choose their own width.
 *
 * Scroll story: when the header comes into view, the heading's words rise out of a blur, the
 * same motion as the hero's headline, and the label and intro follow.
 */
export function Section({
	info,
	children,
}: {
	info: SectionInfo;
	children: ReactNode;
}) {
	const { id, label, title, intro } = info;
	const ref = useStory<HTMLElement>(({ root, all }) => {
		const header = root.querySelector("header");
		if (!header) return;
		rise(all("[data-rise]", header), header, {
			y: 22,
			filter: "blur(8px)",
			duration: 0.7,
			stagger: 0.06,
		});
		rise(all("[data-fade]", header), header, {
			y: 14,
			delay: 0.12,
			stagger: 0.12,
		});
	});
	return (
		<section
			ref={ref}
			id={id}
			aria-labelledby={`${id}-title`}
			tabIndex={-1}
			className="border-border border-t outline-none"
		>
			<div className="shell py-20 sm:py-24 lg:py-28">
				<header className="grid gap-y-3 lg:grid-cols-12 lg:gap-x-8">
					<p
						data-fade
						className="text-primary text-sm font-medium lg:col-span-3 lg:pt-2.5"
					>
						{label}
					</p>
					<div className="lg:col-span-9">
						<h2 id={`${id}-title`} className="t-h2 max-w-[22ch] text-balance">
							<RiseWords text={title} />
						</h2>
						{intro && (
							<p data-fade className="text-muted-foreground mt-4 max-w-[40rem]">
								{intro}
							</p>
						)}
					</div>
				</header>
				<div className="mt-12 lg:mt-16">{children}</div>
			</div>
		</section>
	);
}

/**
 * A heading as separate words, so a story can lift them one by one. Every word stays on one line,
 * which also keeps hyphenated words such as "in-house" whole: browsers may break after a hyphen,
 * which leaves a headline line ending in "in-".
 */
export function RiseWords({ text }: { text: string }) {
	const words = text.split(" ").filter(Boolean);
	return words.map((word, i) => (
		// Words can repeat, so the index keeps keys unique.
		<Fragment key={`${i}-${word}`}>
			<span data-rise className="inline-block whitespace-nowrap">
				{word}
			</span>
			{i < words.length - 1 && " "}
		</Fragment>
	));
}

/** Content aligned to the section's 9-column content track, past the rail. */
export function Track({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("lg:grid lg:grid-cols-12 lg:gap-x-8", className)}>
			<div className="lg:col-span-9 lg:col-start-4">{children}</div>
		</div>
	);
}
