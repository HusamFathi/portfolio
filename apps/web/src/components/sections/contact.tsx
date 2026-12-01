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
import { useContent } from "@/lib/content";
import { newTab } from "@/lib/format";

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

/* Contact breaks from the standard section layout: the heading is set larger and the email leads. */
export function Contact() {
	const { contactChannels, freelanceProfiles, profile, sections, ui } =
		useContent();
	const { id, label, title, intro } = sections.contact;
	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			tabIndex={-1}
			className="border-border bg-card border-t outline-none"
		>
			<div className="shell grid gap-y-4 py-24 sm:py-28 lg:grid-cols-12 lg:gap-x-8 lg:py-32">
				<p className="text-primary text-sm font-medium lg:col-span-3 lg:pt-4">
					{label}
				</p>
				<div className="lg:col-span-9">
					<h2
						id={`${id}-title`}
						className="t-project max-w-[16ch] text-balance"
					>
						{title}
					</h2>
					<p className="t-lead text-muted-foreground mt-6 max-w-[36rem]">
						{intro}
					</p>

					<div className="mt-10">
						<BookMeeting className="h-11 px-5 text-[0.9375rem]" />
					</div>

					<a
						href={`mailto:${profile.email}`}
						className="decoration-primary hover:text-primary mt-16 block w-fit text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] font-semibold tracking-tight break-all underline decoration-2 underline-offset-[6px] transition-colors"
					>
						{profile.email}
					</a>
					<div className="mt-6 flex flex-wrap items-center gap-3">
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
					</div>

					<ul className="mt-14 grid gap-x-10 sm:grid-cols-2">
						{contactChannels.map((c) => (
							<li key={c.label} className="border-border border-t">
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

					<div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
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
