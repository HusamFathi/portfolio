import { ar } from "@portfolio/content";
import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/home-page";

export const Route = createFileRoute("/ar")({
	component: ArabicHomePage,
});

function ArabicHomePage() {
	return <HomePage content={ar} />;
}
