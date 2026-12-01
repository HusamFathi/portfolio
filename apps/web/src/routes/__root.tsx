import { buttonVariants } from "@portfolio/ui/components/button";
import { Toaster } from "@portfolio/ui/components/sonner";
import { cn } from "@portfolio/ui/lib/utils";
import {
	createRootRouteWithContext,
	Link,
	Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import { ThemeProvider } from "@/components/theme-provider";

import "../index.css";

export type RouterAppContext = Record<string, never>;

// Title, description and social tags are static in index.html (filled from the profile at build
// time), so crawlers that don't run JavaScript still read them.
export const Route = createRootRouteWithContext<RouterAppContext>()({
	component: RootComponent,
	notFoundComponent: NotFound,
});

function RootComponent() {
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
			<Toaster position="bottom-center" />
			<TanStackRouterDevtools position="bottom-left" />
		</ThemeProvider>
	);
}

function NotFound() {
	return (
		<main className="shell flex min-h-svh flex-col items-start justify-center gap-6">
			<p className="text-primary text-sm font-medium">Page not found</p>
			<h1 className="t-h2 max-w-[20ch]">There’s nothing at this address.</h1>
			<Link
				to="/"
				className={cn(buttonVariants(), "h-11 px-5 text-[0.9375rem]")}
			>
				Go to the home page
			</Link>
		</main>
	);
}
