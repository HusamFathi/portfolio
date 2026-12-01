// The English page's content, and the source the Arabic page (profile.ar.ts) is translated from.
// Edit both files together. Facts that read the same in every language are in shared.ts.
// Every fact comes from the CV (Husam_Fathi_ALQidray_CV_2026.pdf).

import {
	contact,
	jobTech,
	links,
	playAccounts,
	projectLinks,
	stacks,
	toNavItems,
	tools,
	yearsShipping,
} from "./shared";
import type { Content, Sections } from "./types";

const profile: Content["profile"] = {
	name: "Husam Fathi ALQidray",
	greetingName: "Husam Fathi",
	title: "Full-Stack Software Engineer",
	// The hero claim: what only this portfolio can say, backed by the projects below.
	headline: "I build the whole product, from Flutter app to RabbitMQ queue.",
	intro:
		"Cross-platform Flutter apps on Google Play, real-time Django backends and AI-driven automation. I design them, build them and keep them running in production.",
	status: {
		short: "Open to full-time roles",
		more: " · remote, part-time and freelance welcome too",
	},
	location: "Libya",
	...contact,
	links,
	playAccounts,
};

/*
 * Page sections, in order. The ids are the anchors used by the nav and the
 * section elements. They are the same in every language.
 */
const sections: Sections = {
	work: {
		id: "work",
		nav: "Work",
		label: "Selected work",
		title: "Two products I designed, built and run on my own.",
		intro:
			"Each one covers the mobile app, web front end, backend and infrastructure.",
	},
	experience: {
		id: "experience",
		nav: "Experience",
		label: "Experience",
		title: `${yearsShipping} years of shipping, in-house and freelance.`,
	},
	about: {
		id: "about",
		nav: "About",
		label: "About",
		title: "Building production software since 2019.",
	},
	capabilities: {
		id: "capabilities",
		nav: "Capabilities",
		label: "Capabilities",
		title: "Strongest in mobile, backend and AI automation.",
		intro:
			"Four areas I work in every day. The full toolkit is folded away below for anyone who wants the detail.",
	},
	contact: {
		id: "contact",
		nav: "Contact",
		label: "Contact",
		title: "Hiring a mobile or full-stack engineer?",
		intro:
			"I’m looking for a full-time role in mobile, backend or AI integration. Remote, part-time and freelance work are welcome too.",
	},
};

export const en: Content = {
	locale: "en",
	dir: "ltr",
	path: "/",
	languageName: "English",
	meta: {
		title: `${profile.name} — ${profile.title}`,
		description: `Full-Stack Software Engineer building Flutter apps, real-time Django backends and AI automation. ${yearsShipping} years shipping production software.`,
	},
	profile,
	sections,
	navItems: toNavItems(sections),

	aboutLead: `${yearsShipping} years shipping mobile, web and backend systems for production, often as the only engineer on the project.`,

	// Quiet facts list in About — no marketing counters.
	facts: [
		{
			label: "Experience",
			value: `${yearsShipping} years, shipping since 2019`,
		},
		{
			label: "Google Play",
			value: "Apps published under 3 developer accounts",
		},
		{ label: "Freelance", value: "5-star rated on Fiverr and Freelancer.com" },
		{ label: "Open source", value: "14 public repositories on GitHub" },
		{ label: "Languages", value: "Arabic (native), English (fluent)" },
	],

	// What's true right now — shown in the hero.
	now: [
		{
			what: "Lead Mobile Developer",
			where: "Media Services Foundation · Libyan House of Representatives",
			since: "2022",
		},
		{
			what: "Building Skillably",
			where: "AI learning platform",
			since: "2024",
		},
		{ what: "Building Autobots", where: "Social automation", since: "2024" },
	],

	// Displayed in this order. The hero draws the first one with a layered diagram.
	projects: [
		{
			name: "Skillably",
			kind: "AI-powered learning platform",
			role: "Solo full-stack developer",
			period: "2024 — Present",
			surfaces: ["Flutter app", "Next.js 15 landing", "Django 6.0 API"],
			summary:
				"Turns study material into practice: PDFs become AI-generated multiple-choice quizzes, scheduled with spaced repetition and tracked with per-topic analytics.",
			built: [
				"PDF-to-quiz and AI MCQ generation pipelines with spaced-repetition logic and per-topic user analytics.",
				"Django 6.0 ASGI backend with Channels for real-time WebSocket features; Celery and django-celery-beat for scheduled notifications and background jobs.",
				"Per-user Redis caching through a custom DRF generic-view mixin; Adapty subscription webhooks processed asynchronously on Celery.",
				"Flutter app on Clean Architecture, BLoC, GetIt and go_router, with ML Kit background removal, l10n, Sentry and offline Hive caching.",
			],
			outcome:
				"Live on Google Play. The whole stack (Django, Celery worker and beat, Redis, RabbitMQ, Nginx and PostgreSQL) ships from one compose.yaml with automated deploy scripts.",
			stack: stacks.skillably,
			diagram: {
				type: "layers",
				layers: [
					{ layer: "client", nodes: ["Flutter app", "Next.js 15 web"] },
					{ layer: "edge", nodes: ["Nginx"] },
					{ layer: "api", nodes: ["Django 6.0 ASGI", "DRF", "Channels / WS"] },
					{
						layer: "async",
						nodes: ["Celery worker + beat", "RabbitMQ"],
						note: "Adapty webhooks",
					},
					{ layer: "data", nodes: ["PostgreSQL", "Redis cache"] },
				],
			},
			links: projectLinks.skillably,
		},
		{
			name: "Autobots",
			kind: "Social media automation platform",
			role: "Solo full-stack developer",
			period: "2024 — Present",
			surfaces: ["Flutter app", "Next.js 16 web", "Django backend"],
			summary:
				"Campaign-driven bots for Facebook and Instagram that use OpenAI GPT to respond to comments, page posts and private messages in real time through the Meta Graph API.",
			built: [
				"High-throughput webhook receiver in Django that decouples ingestion from processing, handing events to Celery.",
				"Svix-powered webhook management and an event-driven architecture on Kombu and RabbitMQ for distributed task queueing.",
				"Clean Architecture / DDD domain entities (e.g. FacebookPageWebhookEventEntity) that isolate API payloads from database models.",
				"Flutter app with BLoC, GetIt, go_router and fpdart, offline Hive + Dio caching, dynamic i18n, and Talker logging for production observability.",
			],
			outcome:
				"Meta webhooks are acknowledged with a 200 OK in under 50 ms, eliminating third-party timeout retries. Rich domain entities reduced integration bugs.",
			stack: stacks.autobots,
			diagram: {
				type: "pipeline",
				steps: [
					{ step: "event", node: "Meta webhook" },
					{
						step: "ingest",
						node: "Django receiver",
						note: "200 OK < 50 ms",
						key: true,
					},
					{ step: "queue", node: "RabbitMQ", note: "via Kombu" },
					{ step: "process", node: "Celery worker" },
					{ step: "generate", node: "OpenAI GPT" },
					{ step: "act", node: "Graph API reply" },
				],
			},
			links: projectLinks.autobots,
		},
	],

	moreWork: [
		{
			name: "BG Remover Offline",
			description:
				"Removes image backgrounds on the device with Google ML Kit, so it works offline.",
			meta: "Google Play · Atheerio",
			url: "https://play.google.com/store/apps/details?id=com.atheerio.media_tools",
		},
		{
			name: "Etar: Video to Images",
			description:
				"Extract quality frames from videos, then edit and share moments.",
			meta: "Google Play · Atheer-io",
			url: "https://play.google.com/store/apps/dev?id=7723910534564217209",
		},
	],

	// Tiered capabilities: core areas first, then the full toolkit.
	coreCapabilities: [
		{
			area: "Mobile",
			lead: "Flutter & Dart",
			description:
				"Cross-platform apps on Clean Architecture, shipped and maintained on Google Play.",
		},
		{
			area: "Backend",
			lead: "Python & Django",
			description: "ASGI APIs with real-time WebSockets and async work queues.",
		},
		{
			area: "AI & Automation",
			lead: "OpenAI & Meta APIs",
			description:
				"GPT-powered bots, generation pipelines, scrapers and automation tooling.",
		},
		{
			area: "Production",
			lead: "Deploy & observe",
			description:
				"Containerised services, auth, payments and monitoring in production.",
		},
	],

	toolkit: [
		{ group: "Languages", ...tools.languages },
		{ group: "Mobile", ...tools.mobile },
		{ group: "Backend", ...tools.backend },
		{ group: "Async & queues", ...tools.queues },
		{ group: "AI & automation", ...tools.ai },
		{ group: "Web frontend", ...tools.web },
		{ group: "APIs & integrations", ...tools.integrations },
		{ group: "Auth & security", ...tools.auth },
		{ group: "Observability", ...tools.observability },
		{ group: "DevOps", ...tools.devops },
		{ group: "Testing", ...tools.testing },
	],

	experience: [
		{
			role: "Lead Mobile Software Developer",
			company: "Media Services Foundation",
			org: "Libyan House of Representatives",
			period: { start: "2022", end: "Present", length: "4 yrs" },
			primary: true,
			summary:
				"Sole developer behind the organisation's production apps on Google Play (MSF-HoR), owning everything from architecture to store listing.",
			points: [
				"Lead end-to-end mobile development: architecture, features, UI/UX, versioning and Google Play management.",
				"Introduced Flutter Clean Architecture with BLoC across every project to make the apps easier to maintain and scale.",
				"Integrated Firebase (Auth, Firestore, FCM), RevenueCat and Adapty subscriptions, and Google OAuth sign-in.",
				"Designed and refreshed the visual identity of every managed app: icons, splash screens and branding.",
				"Manage Google Play policy compliance, ASO keyword strategy and store listing optimisation.",
			],
			tech: jobTech.msf,
		},
		{
			role: "Freelance Software Engineer",
			company: "Fiverr & Freelancer.com",
			org: "hussam_f · HussamF132",
			period: { start: "2019", end: "Present", length: "7 yrs" },
			primary: false,
			summary:
				"Consistently rated five stars on both platforms for quality work delivered on time.",
			points: [
				"Built cross-platform Flutter apps with Firebase, REST APIs and clean architecture for clients across sectors.",
				"Developed AI-based automation tools, web scrapers and OpenAI-powered bots in Python.",
				"Guided non-technical clients through scoping, requirements discovery and delivery, with a mentorship-first approach.",
			],
			tech: jobTech.freelance,
		},
	],

	education: {
		degree: "B.Sc. Electrical & Communication Engineering",
		school: "University of Benghazi",
		year: "2021",
		certifications: ["Udemy — Flutter & Dart"],
	},

	// Contact section: direct channels, then freelance marketplaces.
	contactChannels: [
		{
			label: "LinkedIn",
			value: "husam-f-alqidray",
			href: links.linkedin,
			icon: "↗",
			external: true,
		},
		{
			label: "Résumé",
			value: "PDF, 2026",
			href: contact.resume,
			icon: "↓",
			external: true,
		},
		{
			label: "GitHub",
			value: "HusamFathi",
			href: links.github,
			icon: "↗",
			external: true,
		},
		{
			label: "Phone",
			value: contact.phoneDisplay,
			href: `tel:${contact.phone}`,
			icon: "",
			external: false,
		},
	],

	freelanceProfiles: [
		{ label: "Fiverr", url: links.fiverr, ariaLabel: "Fiverr profile" },
		{
			label: "Freelancer.com",
			url: links.freelancer,
			ariaLabel: "Freelancer.com profile",
		},
	],

	ui: {
		skipToContent: "Skip to content",
		primaryNav: "Primary",
		mobileNav: "Mobile",
		hireMe: "Hire me",
		openMenu: "Open menu",
		closeMenu: "Close",
		changeTheme: "Change theme",
		themes: { light: "Light", dark: "Dark", system: "System" },
		backToTop: "Back to top",
		listSeparator: ", ",
		hero: {
			seeWork: "See selected work",
			resume: "Résumé (PDF)",
			portraitAlt: (name) => `Portrait of ${name}`,
			localTime: "Local time",
			timeIn: "in",
			now: "Now",
			since: "Since",
			stackCaption: ", client to data. I built every layer.",
		},
		work: {
			role: "Role",
			period: "Period",
			platforms: "Platforms",
			whatIBuilt: "What I built",
			stackLabel: (project) => `${project} stack`,
			linkLabel: (project, site) => `${project} on ${site}`,
			alsoShipped: "Also shipped",
			alsoShippedNote: "Smaller apps on Google Play.",
			playAccounts: "Google Play developer accounts",
			playAccountLabel: (account) => `${account} on Google Play`,
			diagram: {
				layers: {
					label: "Architecture",
					note: "Request path, top to bottom",
					ariaLabel: (project) => `${project} architecture`,
				},
				pipeline: {
					label: "Event flow",
					note: "Per incoming event",
					ariaLabel: (project) => `${project} event flow`,
				},
			},
		},
		about: { atAGlance: "At a glance" },
		capabilities: {
			fullToolkit: "Full toolkit",
			toolkitSize: (areas, tools) => `${areas} areas, ${tools} tools`,
			toolkitKey: "Main tools are filled; supporting tools are outlined.",
		},
		experience: {
			technologies: "Technologies",
			education: "Education",
			certification: "Certification",
		},
		contact: {
			whatsapp: "WhatsApp",
			copyEmail: "Copy email",
			copied: "Email copied",
			copyFailed: "Couldn’t copy the email",
			copyFailedHint: "Select the address and copy it yourself.",
			freelanceProfiles: "Freelance profiles",
		},
		notFound: {
			label: "Page not found",
			title: "There’s nothing at this address.",
			home: "Go to the home page",
		},
	},
};
