import { navItems, profile, sections } from "@portfolio/content";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpIcon } from "lucide-react";

import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/")({
	component: HomePage,
});

function HomePage() {
	return (
		<>
			<a
				href="#main"
				className="bg-primary text-primary-foreground sr-only z-50 px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
			>
				Skip to content
			</a>
			<SiteHeader
				items={navItems}
				brand={profile.greetingName}
				title={profile.title}
				hireId={sections.contact.id}
			/>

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
						Back to top
						<ArrowUpIcon aria-hidden className="size-4" />
					</a>
				</div>
			</footer>
		</>
	);
}
