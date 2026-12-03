import type { SectionInfo } from "@portfolio/content";
import { cn } from "@portfolio/ui/lib/utils";
import type { ReactNode } from "react";

import { ScrollFloat } from "@/components/scroll-float";
import { rise, useStory } from "@/lib/story";

/**
 * A page section on the shared 12-column grid: the section name sits in a 3-column rail,
 * the heading and intro in the remaining 9. Children choose their own width.
 *
 * Scroll story: the heading's characters float up into place as the header comes up the screen
 * (scroll-float.tsx), the same motion as the hero's headline, and the label and intro fade in.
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
							<ScrollFloat text={title} />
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
