import * as content from "@portfolio/content";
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

// Every export of the content package (the same data the web app renders), as JSON.
app.get("/profile", (c) => {
	return c.json({ ...content });
});

export default app;
