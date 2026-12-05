import { contents, type NavItem } from "@portfolio/content";
import { Button, buttonVariants } from "@portfolio/ui/components/button";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@portfolio/ui/components/sheet";
import { cn } from "@portfolio/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import { MenuIcon, SearchIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BookMeeting } from "@/components/book-meeting";
import { ModeToggle } from "@/components/mode-toggle";
import { ScrollProgress } from "@/components/scroll-progress";
import { focusSkillSearch } from "@/components/skill-search";
import { useContent } from "@/lib/content";

/**
 * Tracks which section is in view and whether the page has scrolled at all.
 * Active = last section whose top has passed 35% of the viewport; at the very
 * bottom, the last section wins even if it's short.
 */
function useScrollSpy(items: NavItem[]) {
	const [active, setActive] = useState("");
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const sections = items
			.map((i) => document.getElementById(i.id))
			.filter((el): el is HTMLElement => el !== null);
		const update = () => {
			setScrolled(window.scrollY > 8);
			const line = window.innerHeight * 0.35;
			let current = "";
			for (const s of sections)
				if (s.getBoundingClientRect().top <= line) current = s.id;
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 4
			) {
				current = sections[sections.length - 1]?.id ?? current;
			}
			setActive(current);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, [items]);

	return { active, scrolled };
}

export function SiteHeader() {
	const content = useContent();
	const { navItems: items, profile, ui } = content;
	const brand = profile.name;
	const { active, scrolled } = useScrollSpy(items);
	const [open, setOpen] = useState(false);
	// The phone menu acts on its target only after the sheet has closed, released the scroll lock and
	// returned focus to its trigger. It then does what an in-page link does: update the URL and scroll.
	// It also moves focus to the section, so keyboard and screen reader users continue from there.
	const pending = useRef<string | null>(null);

	function goFromMenu(id: string) {
		pending.current = id;
		setOpen(false);
	}

	return (
		<header
			className={cn(
				"fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200",
				scrolled
					? "border-border bg-background/85 backdrop-blur-md"
					: "border-transparent",
			)}
		>
			<div className="shell flex h-16 items-center justify-between gap-6">
				<a
					href="#top"
					className="flex shrink-0 items-baseline gap-2 text-[0.9375rem] font-semibold tracking-tight whitespace-nowrap"
				>
					{brand}
					<span className="text-muted-foreground hidden font-normal xl:inline">
						{profile.title}
					</span>
				</a>

				<nav aria-label={ui.primaryNav} className="hidden lg:block">
					<ul className="flex items-center gap-1">
						{items.map((item) => {
							const isActive = active === item.id;
							return (
								<li key={item.id}>
									<a
										href={`#${item.id}`}
										aria-current={isActive ? "location" : undefined}
										className={cn(
											"relative block px-3 py-2 text-sm transition-colors",
											isActive
												? "text-foreground"
												: "text-muted-foreground hover:text-foreground",
										)}
									>
										{item.label}
										<span
											aria-hidden
											className={cn(
												"bg-primary absolute inset-x-3 -bottom-[13px] h-0.5 origin-left transition-transform duration-300 rtl:origin-right",
												isActive ? "scale-x-100" : "scale-x-0",
											)}
										/>
									</a>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="flex items-center gap-2">
					<LanguageSwitch className="hidden sm:inline-flex" />
					{/* Words from lg up, where the header has room; an icon with the same name below. */}
					<Button
						variant="outline"
						size="lg"
						className="max-lg:w-9 max-lg:px-0 lg:px-3.5 lg:text-sm"
						onClick={focusSkillSearch}
					>
						<SearchIcon aria-hidden className="lg:hidden" />
						<span className="sr-only lg:not-sr-only">{ui.searchSkills}</span>
					</Button>
					<ModeToggle />
					{/* Phones get the same button in the hero, so the header keeps room for the name. */}
					<BookMeeting className="hidden h-9 px-3.5 text-sm md:inline-flex" />
					<Sheet
						open={open}
						onOpenChange={setOpen}
						onOpenChangeComplete={(isOpen) => {
							const id = pending.current;
							pending.current = null;
							const target = id && document.getElementById(id);
							if (isOpen || !target) return;
							history.pushState(null, "", `#${id}`);
							target.scrollIntoView();
							target.focus({ preventScroll: true });
						}}
					>
						<SheetTrigger
							render={
								<Button
									variant="outline"
									size="icon-lg"
									className="lg:hidden"
								/>
							}
						>
							<MenuIcon aria-hidden />
							<span className="sr-only">{ui.openMenu}</span>
						</SheetTrigger>
						<SheetContent
							side={content.dir === "rtl" ? "left" : "right"}
							closeLabel={ui.closeMenu}
							className="w-full max-w-xs text-base"
						>
							<SheetHeader className="h-16 justify-center border-b px-5 py-0">
								<SheetTitle className="text-base">{brand}</SheetTitle>
							</SheetHeader>
							<nav aria-label={ui.mobileNav}>
								<ul className="px-5 py-2">
									{items.map((item) => {
										const isActive = active === item.id;
										return (
											<li key={item.id}>
												<a
													href={`#${item.id}`}
													aria-current={isActive ? "location" : undefined}
													onClick={(e) => {
														e.preventDefault();
														goFromMenu(item.id);
													}}
													className={cn(
														"flex items-center justify-between border-b py-4 text-lg tracking-tight last:border-0",
														isActive
															? "text-foreground"
															: "text-muted-foreground",
													)}
												>
													{item.label}
													{isActive && (
														<span
															aria-hidden
															className="bg-primary size-1.5 rounded-full"
														/>
													)}
												</a>
											</li>
										);
									})}
								</ul>
							</nav>
							<div className="border-t px-5 py-4 sm:hidden">
								<LanguageSwitch className="-ms-2.5" />
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</div>
			<ScrollProgress />
		</header>
	);
}

/**
 * Links to the same page in the other language. The label is in that language, marked with its
 * `lang` so screen readers pronounce it right.
 */
function LanguageSwitch({ className }: { className?: string }) {
	const { locale } = useContent();
	const other = contents[locale === "ar" ? "en" : "ar"];
	return (
		<Link
			to={other.path}
			lang={other.locale}
			hrefLang={other.locale}
			className={cn(
				buttonVariants({ variant: "ghost" }),
				"h-9 px-2.5 text-sm",
				className,
			)}
		>
			{other.languageName}
		</Link>
	);
}
