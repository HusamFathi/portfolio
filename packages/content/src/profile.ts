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
	// The hero promise, written to the client. The projects below back it.
	headline: "You bring the idea. I carry it all the way to launch.",
	intro:
		"You won’t have to chase me for updates or wonder if your app will ever be finished. I build the whole app myself, explain each step in plain words, and keep it running once it’s live.",
	status: {
		short: "Open to new projects",
		more: " · full-time, part-time, remote or freelance",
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
		title: "Two products I built alone and still look after.",
		intro:
			"Each has a mobile app, a website and the servers behind them. Your project would get the same: one person taking care of all of it.",
	},
	experience: {
		id: "experience",
		nav: "Experience",
		label: "Experience",
		title: `${yearsShipping} years of finishing what I start, in-house and freelance.`,
	},
	about: {
		id: "about",
		nav: "About",
		label: "About",
		title: "Building apps people can count on, since 2019.",
	},
	capabilities: {
		id: "capabilities",
		nav: "Capabilities",
		label: "Capabilities",
		title: "What I can take off your plate.",
		intro:
			"Four areas you can hand over and stop worrying about. The full toolkit is folded away below for anyone who wants the detail.",
	},
	contact: {
		id: "contact",
		nav: "Contact",
		label: "Contact",
		title: "Tell me about the idea you keep coming back to.",
		intro:
			"Wherever it stands today, I’ll tell you honestly what it will take to get it live. Book a call or write to me. I take on mobile, backend and AI integration work, full-time, part-time, remote or freelance.",
	},
};

export const en: Content = {
	locale: "en",
	dir: "ltr",
	path: "/",
	languageName: "English",
	meta: {
		title: `${profile.name} - ${profile.title}`,
		description: `Full-Stack Software Engineer who carries your app from idea to launch, then keeps it running. ${yearsShipping} years of Flutter, Django and AI work, rated five stars by clients.`,
	},
	profile,
	sections,
	navItems: toNavItems(sections),

	aboutLead: `${yearsShipping} years of carrying apps from the first idea to the app store, often as the only engineer, and making sure clients who don’t write code always know what’s happening.`,

	// Quiet facts list in About - no marketing counters.
	facts: [
		{
			label: "Experience",
			value: `${yearsShipping} years, since 2019`,
		},
		{
			label: "Google Play",
			value: "Apps published under 3 developer accounts",
		},
		{ label: "Freelance", value: "5-star rated on Fiverr and Freelancer.com" },
		{ label: "Open source", value: "14 public repositories on GitHub" },
		{ label: "Languages", value: "Arabic (native), English (fluent)" },
	],

	// What's true right now - shown in the hero.
	now: [
		{
			what: "Lead Mobile Developer",
			where: "Media Services Foundation · Libyan House of Representatives",
			since: "2022",
		},
		{
			what: "Building Skillably",
			where: "AI learning platform",
			since: "2025",
		},
		{ what: "Building Autobots", where: "Social automation", since: "2024" },
	],

	// Displayed in this order. The hero draws the first one with a layered diagram.
	projects: [
		{
			name: "Skillably",
			kind: "AI-powered learning platform",
			role: "Solo full-stack developer",
			period: "2025 - Present",
			surfaces: ["Flutter app", "Next.js 15 landing", "Django 6.0 API"],
			summary:
				"Helps learners remember what they study: their own PDFs become AI-written quizzes that come back just before they’d forget, and they can see which topics still need work.",
			built: [
				"PDF-to-quiz and AI MCQ generation pipelines with spaced-repetition logic and per-topic user analytics.",
				"Django 6.0 ASGI backend with Channels for real-time WebSocket features; Celery and django-celery-beat for scheduled notifications and background jobs.",
				"Per-user Redis caching through a custom DRF generic-view mixin; Adapty subscription webhooks processed asynchronously on Celery.",
				"Flutter app on Clean Architecture, BLoC, GetIt and go_router, with ML Kit background removal, l10n, Sentry and offline Hive caching.",
			],
			outcome:
				"Live on Google Play. The whole system (Django, Celery, Redis, RabbitMQ, Nginx and PostgreSQL) runs from one compose.yaml with automated deploy scripts, so releasing an update is routine.",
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
			period: "2024 - Present",
			surfaces: ["Flutter app", "Next.js 16 web", "Django backend"],
			summary:
				"Makes sure no customer on Facebook or Instagram is left waiting: campaign-driven bots answer comments, posts and private messages in real time, with replies written by OpenAI GPT.",
			built: [
				"High-throughput webhook receiver in Django that decouples ingestion from processing, handing events to Celery.",
				"Svix-powered webhook management and an event-driven architecture on Kombu and RabbitMQ for distributed task queueing.",
				"Clean Architecture / DDD domain entities (e.g. FacebookPageWebhookEventEntity) that isolate API payloads from database models.",
				"Flutter app with BLoC, GetIt, go_router and fpdart, offline Hive + Dio caching, dynamic i18n, and Talker logging for production observability.",
			],
			outcome:
				"Everything Meta sends is acknowledged in under 50 ms, so nothing times out or has to be sent twice. Keeping Meta’s data apart from the app’s own models also cut integration bugs.",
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
				"Cross-platform apps built to grow with you, published and kept in good standing on Google Play.",
		},
		{
			area: "Backend",
			lead: "Python & Django",
			description:
				"Servers that stay quick when your app gets busy, with live updates for your users.",
		},
		{
			area: "AI & Automation",
			lead: "OpenAI & Meta APIs",
			description:
				"Bots that reply to your customers at any hour, and tools that do the repetitive work for you.",
		},
		{
			area: "Production",
			lead: "Deploy & observe",
			description:
				"Sign-in, payments and monitoring that catches problems before they turn into bad reviews.",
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
		certifications: ["Udemy - Flutter & Dart"],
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
			label: "Resume",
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
		bookMeeting: "Book a meeting",
		openMenu: "Open menu",
		searchSkills: "Search skills",
		closeMenu: "Close",
		changeTheme: "Change theme",
		backToTop: "Back to top",
		listSeparator: ", ",
		hero: {
			skillsPrompt: "Looking for a specific skill?",
			skillsSearch: "Search my skills",
			seeWork: "See selected work",
			resume: "Resume (PDF)",
			portraitAlt: (name) => `Portrait of ${name}`,
			localTime: "Local time",
			timeIn: "in",
			now: "Now",
			since: "Since",
			stackCaption:
				", from the app to the database. I built every layer, so there’s one person to ask about any of it.",
		},
		work: {
			role: "Role",
			period: "Period",
			platforms: "Platforms",
			whatIBuilt: "What I built",
			stackLabel: (project) => `${project} stack`,
			linkLabel: (project, site) => `${project} on ${site}`,
			alsoShipped: "Also built",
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
			search: {
				title: "Looking for something specific?",
				hint: "Skip the scrolling. Type a tool or a keyword and see every project and role where I used it.",
				label: "Search my skills",
				placeholder: "Search a tool or keyword",
				tryLabel: "Try",
				suggestions: ["Flutter", "Celery", "Stripe", "Firebase"],
				clear: "Clear search",
				results: (q, n) => `${n} ${n === 1 ? "match" : "matches"} for "${q}"`,
				noMatches: (q) =>
					`Nothing matches "${q}". Try a broader word, like a language or a platform.`,
				tools: "Tools",
				projects: "Projects that used it",
				roles: "Roles that used it",
			},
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
		splash: {
			idea: "Your idea",
			launch: "Launch day",
			promise: "You won’t carry it alone.",
			enter: "Open the site",
			language: "Language",
		},
	},
};
