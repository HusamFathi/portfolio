import { en } from "@portfolio/content";
import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/home-page";

export const Route = createFileRoute("/")({
	component: EnglishHomePage,
});

function EnglishHomePage() {
	return <HomePage content={en} />;
}
