import type { Content } from "@portfolio/content";
import { ArrowUpIcon } from "lucide-react";
import { useLayoutEffect } from "react";

import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { SiteHeader } from "@/components/site-header";
import { Splash } from "@/components/splash";
import { ContentProvider } from "@/lib/content";
import { useScrollToHash } from "@/lib/hash-scroll";
import { useRefreshOnLanguage } from "@/lib/story";

/** The one-page portfolio in one language. Each language's route renders it with its content. */
export function HomePage({ content }: { content: Content }) {
	useDocumentMeta(content.meta);
	useScrollToHash();
	const { profile, ui } = content;
	return (
		<ContentProvider content={content}>
			<Splash />
			{/* The padding sits under `focus:` because `not-sr-only` resets padding: plain `px-4 py-2` is
			    cancelled on focus and leaves a 20px-tall target with no room around its text. */}
			<a
				href="#main"
				className="bg-primary text-primary-foreground sr-only z-50 text-sm focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:px-4 focus:py-2"
			>
				{ui.skipToContent}
			</a>
			<SiteHeader />

			{/* "#top" links need no target element: browsers scroll to the start of the page for it. */}
			<main id="main" tabIndex={-1} className="outline-none">
				<Hero />
				<Work />
				<Experience />
				<About />
				<Capabilities />
				<Contact />
			</main>

			<footer className="border-border border-t">
				<div className="shell text-muted-foreground flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
					<p>© 2026 {profile.name}</p>
					<a
						href="#top"
						className="hover:text-foreground inline-flex items-center gap-1.5 py-1.5 transition-colors"
					>
						{ui.backToTop}
						<ArrowUpIcon aria-hidden className="size-4" />
					</a>
				</div>
			</footer>
			<RefreshStories />
		</ContentProvider>
	);
}

/** Last in the page, so it runs after every section has built its stories for the language. */
function RefreshStories() {
	useRefreshOnLanguage();
	return null;
}

/**
 * Sets the title and description for the language. The built index.html and ar/index.html carry
 * them for crawlers; this keeps them right after the language switch changes pages in place.
 */
function useDocumentMeta({ title, description }: Content["meta"]) {
	useLayoutEffect(() => {
		document.title = title;
		document
			.querySelector('meta[name="description"]')
			?.setAttribute("content", description);
	}, [title, description]);
}
