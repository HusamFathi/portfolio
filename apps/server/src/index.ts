import { contents, type Locale } from "@portfolio/content";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

import { ENV } from "./env.server";

const app = new Hono();

app.use(logger());
app.use(
	"/*",
	cors({
		origin: ENV.CORS_ORIGIN,
		allowMethods: ["GET", "POST", "OPTIONS"],
	}),
);

// Health check, used by the Docker Compose healthcheck.
app.get("/", (c) => {
	return c.text("OK");
});

// One language's content (the same data the web app renders), as JSON: English at /profile,
// Arabic at /profile/ar. The page's own UI labels that are functions are left out.
app.get("/profile/:locale?", (c) => {
	const locale = c.req.param("locale") ?? "en";
	if (!Object.hasOwn(contents, locale)) return c.notFound();
	return c.json(contents[locale as Locale]);
});

export default app;
