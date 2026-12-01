import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { varlockVitePlugin } from "@varlock/vite-integration";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import {
	type Content,
	contents,
	localeFromPath,
} from "../../packages/content/src/index";

const escapeHtml = (s: string) =>
	s
		.replaceAll("&", "&amp;")
		.replaceAll('"', "&quot;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;");

/** index.html for one language: its `lang`, `dir` and %PROFILE_*% placeholders filled. */
function fillPlaceholders(html: string, content: Content) {
	const values: Record<string, string> = {
		'<html lang="en" dir="ltr"': `<html lang="${content.locale}" dir="${content.dir}"`,
		"%PROFILE_TITLE%": content.meta.title,
		"%PROFILE_DESCRIPTION%": content.meta.description,
	};
	return Object.entries(values).reduce(
		(out, [key, value]) =>
			out.replaceAll(key, key.startsWith("<") ? value : escapeHtml(value)),
		html,
	);
}

/**
 * Gives each language its own static page with real meta tags, `lang` and `dir`: the build writes
 * index.html in English and ar/index.html in Arabic. The dev server fills the page for the
 * language of the requested path.
 */
function profileMeta(): Plugin {
	return {
		name: "profile-meta",
		enforce: "post",
		transformIndexHtml: {
			order: "pre",
			handler: (html, ctx) =>
				ctx.server
					? fillPlaceholders(
							html,
							contents[localeFromPath(ctx.originalUrl ?? "/")],
						)
					: html,
		},
		generateBundle(_, bundle) {
			const page = bundle["index.html"];
			if (page?.type !== "asset") return;
			const html = String(page.source);
			page.source = fillPlaceholders(html, contents.en);
			this.emitFile({
				type: "asset",
				fileName: "ar/index.html",
				source: fillPlaceholders(html, contents.ar),
			});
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
