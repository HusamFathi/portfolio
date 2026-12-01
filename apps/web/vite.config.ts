import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { varlockVitePlugin } from "@varlock/vite-integration";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import { profile } from "../../packages/content/src/profile";

const escapeHtml = (s: string) =>
	s
		.replaceAll("&", "&amp;")
		.replaceAll('"', "&quot;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;");

/** Fills the %PROFILE_*% placeholders in index.html, so the static page carries real meta tags. */
function profileMeta(): Plugin {
	const values: Record<string, string> = {
		"%PROFILE_TITLE%": `${profile.name} — ${profile.title}`,
		"%PROFILE_DESCRIPTION%": profile.metaDescription,
	};
	return {
		name: "profile-meta",
		transformIndexHtml: {
			order: "pre",
			handler: (html) =>
				Object.entries(values).reduce(
					(out, [key, value]) => out.replaceAll(key, escapeHtml(value)),
					html,
				),
		},
	};
}

export default defineConfig({
	server: {
		port: 3001,
	},
	resolve: {
		tsconfigPaths: true,
	},
	plugins: [
		profileMeta(),
		varlockVitePlugin({ ssrInjectMode: "auto-load" }),
		tailwindcss(),
		tanstackRouter({
			target: "react",
			autoCodeSplitting: true,
		}),
		react(),
	],
});
