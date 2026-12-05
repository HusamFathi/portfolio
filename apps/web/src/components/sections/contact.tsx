import type { ContactChannel } from "@portfolio/content";
import { buttonVariants } from "@portfolio/ui/components/button";
import { cn } from "@portfolio/ui/lib/utils";
import {
	ArrowDownToLineIcon,
	ArrowUpRightIcon,
	MessageCircleIcon,
	PhoneIcon,
} from "lucide-react";

import { BookMeeting } from "@/components/book-meeting";
import { CopyEmail } from "@/components/copy-email";
import { ScrollFloat } from "@/components/scroll-float";
import { useContent } from "@/lib/content";
import { newTab } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { rise, useStory } from "@/lib/story";

// The data marks each channel with a glyph; the page shows the matching icon.
function ChannelIcon({ channel }: { channel: ContactChannel }) {
	const cls =
		"size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary";
	if (channel.icon === "↓")
		return <ArrowDownToLineIcon aria-hidden className={cls} />;
	if (channel.icon === "↗")
		return (
			<ArrowUpRightIcon aria-hidden className={cn(cls, "rtl:-scale-x-100")} />
		);
	if (channel.href.startsWith("tel:"))
		return <PhoneIcon aria-hidden className={cls} />;
	return null;
}

/*
 * Contact breaks from the standard section layout: the heading is set larger and the email leads.
 *
 * Scroll story: the finale. The heading floats up character by character (scroll-float.tsx), the
 * email is then wiped in from the reading start as the line the whole page has been leading to,
 * and the other ways to reach me follow.
 */
export function Contact() {
	const { contactChannels, freelanceProfiles, profile, sections, ui } =
		useContent();
	const { id, label, title, intro } = sections.contact;
	const ref = useStory<HTMLElement>(({ root, all, rtl }) => {
		const heading = all("h2", root)[0];
		if (!heading) return;
		rise(all("[data-fade]", root), heading, {
			y: 16,
			delay: 0.2,
			stagger: 0.12,
		});

		const email = all("[data-email]", root)[0];
		if (email) {
			gsap.from(email, {
				clipPath: rtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
				duration: 1.1,
				ease: "power3.inOut",
				clearProps: "clipPath",
				scrollTrigger: { trigger: email, start: "top 92%", once: true },
			});
		}
		for (const late of all("[data-late]", root)) {
			rise(late, late, { y: 14 });
		}
		const list = all("[data-points]", root)[0];
		if (list) rise(all("[data-point]", list), list, { y: 14, stagger: 0.08 });
	});
	return (
		<section
			ref={ref}
			id={id}
			aria-labelledby={`${id}-title`}
			tabIndex={-1}
			className="border-border bg-card border-t outline-none"
		>
			<div className="shell grid gap-y-4 py-24 sm:py-28 lg:grid-cols-12 lg:gap-x-8 lg:py-32">
				<p
					data-fade
					className="text-primary text-sm font-medium lg:col-span-3 lg:pt-4"
				>
					{label}
				</p>
				<div className="lg:col-span-9">
					<h2
						id={`${id}-title`}
						className="t-project max-w-[16ch] text-balance"
					>
						<ScrollFloat text={title} />
					</h2>
					<p
						data-fade
						className="t-lead text-muted-foreground mt-6 max-w-[36rem]"
					>
						{intro}
					</p>

					<div data-fade className="mt-10">
						<BookMeeting className="h-11 px-5 text-[0.9375rem]" />
					</div>

					<a
						data-email
						href={`mailto:${profile.email}`}
						className="decoration-primary hover:text-primary mt-16 block w-fit text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] font-semibold tracking-tight break-all underline decoration-2 underline-offset-[6px] transition-colors"
					>
						{profile.email}
					</a>
					<div data-late className="mt-6 flex flex-wrap items-center gap-3">
						<CopyEmail email={profile.email} />
						<a
							href={profile.whatsapp}
							{...newTab}
							className={cn(
								buttonVariants({ variant: "outline" }),
								"h-10 gap-2 px-3.5 text-sm",
							)}
						>
							<MessageCircleIcon aria-hidden />
							{ui.contact.whatsapp}
						</a>
						<a
							href={profile.links.linkedin}
							{...newTab}
							className={cn(
								buttonVariants({ variant: "outline" }),
								"h-10 gap-2 px-3.5 text-sm",
							)}
						>
							{ui.linkedin}
							<ArrowUpRightIcon aria-hidden className="rtl:-scale-x-100" />
						</a>
					</div>

					<ul data-points className="mt-14 grid gap-x-10 sm:grid-cols-2">
						{contactChannels.map((c) => (
							<li key={c.label} data-point className="border-border border-t">
								<a
									href={c.href}
									{...(c.external ? newTab : {})}
									className="group grid grid-cols-[6.5rem_1fr_auto] items-center gap-3 py-3.5"
								>
									<span className="t-label">{c.label}</span>
									<span className="group-hover:text-primary text-[0.9375rem] transition-colors">
										{/* Phone numbers read left to right in every language. */}
										{c.href.startsWith("tel:") ? (
											<bdi dir="ltr">{c.value}</bdi>
										) : (
											c.value
										)}
									</span>
									<ChannelIcon channel={c} />
								</a>
							</li>
						))}
					</ul>

					<div
						data-late
						className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
					>
						<span className="t-label">{ui.contact.freelanceProfiles}</span>
						{freelanceProfiles.map((f) => (
							<a
								key={f.url}
								href={f.url}
								{...newTab}
								aria-label={f.ariaLabel}
								className="hover:text-primary inline-flex items-center gap-1 py-1 text-[0.9375rem] underline-offset-4 hover:underline"
							>
								{f.label}
								<ArrowUpRightIcon
									aria-hidden
									className="text-muted-foreground size-4 rtl:-scale-x-100"
								/>
							</a>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
