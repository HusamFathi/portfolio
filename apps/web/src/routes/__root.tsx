import { contents, localeFromPath } from "@portfolio/content";
import { buttonVariants } from "@portfolio/ui/components/button";
import { Toaster } from "@portfolio/ui/components/sonner";
import { cn } from "@portfolio/ui/lib/utils";
import {
	createRootRouteWithContext,
	Link,
	Outlet,
	useLocation,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import { ThemeProvider } from "@/components/theme-provider";
import { ContentProvider } from "@/lib/content";

import "../index.css";

export type RouterAppContext = Record<string, never>;

// Title, description and social tags are static in index.html and ar/index.html (filled from the
// content at build time), so crawlers that don't run JavaScript still read them.
export const Route = createRootRouteWithContext<RouterAppContext>()({
	component: RootComponent,
	notFoundComponent: NotFound,
});

function RootComponent() {
	const pathname = useLocation({ select: (l) => l.pathname });
	return (
		// next-themes renders an inline <script> meant for server rendering. React never runs it in this
		// client-only app (index.html applies the saved theme before paint), so it is typed as inert data.
		<ThemeProvider
			attribute="class"
			defaultTheme="dark"
			disableTransitionOnChange
			storageKey="vite-ui-theme"
			scriptProps={{ type: "application/json" }}
		>
			<Outlet />
			<Toaster
				position="bottom-center"
				dir={contents[localeFromPath(pathname)].dir}
			/>
			<TanStackRouterDevtools position="bottom-left" />
		</ThemeProvider>
	);
}

/** Unknown paths under /ar get the Arabic not-found view; all others get the English one. */
function NotFound() {
	const pathname = useLocation({ select: (l) => l.pathname });
	const content = contents[localeFromPath(pathname)];
	const { notFound } = content.ui;
	return (
		<ContentProvider content={content}>
			<main className="shell flex min-h-svh flex-col items-start justify-center gap-6">
				<p className="text-primary text-sm font-medium">{notFound.label}</p>
				<h1 className="t-h2 max-w-[20ch]">{notFound.title}</h1>
				<Link
					to={content.path}
					className={cn(buttonVariants(), "h-11 px-5 text-[0.9375rem]")}
				>
					{notFound.home}
				</Link>
			</main>
		</ContentProvider>
	);
}
