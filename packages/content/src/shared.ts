// Facts that read the same in every language: contact details, accounts, and the names of
// systems and tools. profile.ts (English) and profile.ar.ts (Arabic) both build on them.
// Every fact comes from the CV (Husam_Fathi_ALQidray_CV_2026.pdf).

import type { Link, NavItem, Profile, Sections } from "./types";

// Years of professional shipping, used everywhere the site states experience. Update it here only.
export const yearsShipping = 7;

export const links: Profile["links"] = {
	github: "https://github.com/HusamFathi",
	linkedin: "https://linkedin.com/in/husam-f-alqidray-6ab362219/",
	fiverr: "https://www.fiverr.com/hussam_f",
	freelancer: "https://www.freelancer.com/u/HussamF132",
};

export const contact = {
	email: "husamfathi132@gmail.com",
	phone: "+218926313362",
	phoneDisplay: "+218 92 631 3362",
	// WhatsApp chat link for the same number (wa.me wants digits only, no "+").
	// If the phone number changes, update `phone`, `phoneDisplay` and this link together.
	whatsapp: "https://wa.me/218926313362",
	resume: "/Husam_Fathi_ALQidray_CV_2026.pdf",
	// Same photo as the GitHub profile picture.
	photo: "/husam-fathi.jpg",
	timeZone: "Africa/Tripoli",
	utcOffset: "UTC+2",
};

export const playAccounts: Link[] = [
	{
		label: "Atheerio",
		url: "https://play.google.com/store/apps/dev?id=5027869535780838024",
	},
	{
		label: "Atheer-io",
		url: "https://play.google.com/store/apps/dev?id=7723910534564217209",
	},
	{
		label: "MSF-HoR",
		url: "https://play.google.com/store/apps/dev?id=7956219089975954704",
	},
];

export const stacks = {
	skillably: [
		"Flutter",
		"Django 6.0",
		"Channels",
		"Celery",
		"Redis",
		"RabbitMQ",
		"PostgreSQL",
		"Docker",
		"Next.js 15",
	],
	autobots: [
		"Django",
		"Celery",
		"RabbitMQ",
		"Kombu",
		"Svix",
		"OpenAI",
		"Meta Graph API",
		"Flutter",
		"Next.js 16",
	],
};

export const projectLinks: Record<keyof typeof stacks, Link[]> = {
	skillably: [
		{
			label: "Google Play",
			url: "https://play.google.com/store/apps/details?id=com.atheerio.skillab.ly",
		},
		{ label: "skillab.ly", url: "https://skillab.ly" },
	],
	autobots: [],
};

/** Each toolkit group's tools: the main ones, then the supporting ones. */
export const tools = {
	languages: {
		primary: ["Dart", "Python", "TypeScript"],
		rest: ["JavaScript", "SQL"],
	},
	mobile: {
		primary: ["Flutter", "BLoC", "Clean Architecture"],
		rest: [
			"GetIt",
			"go_router",
			"fpdart",
			"Mason",
			"Flutter l10n",
			"Hive",
			"Dio Cache",
			"encrypt_shared_preferences",
		],
	},
	backend: {
		primary: ["Django 6.0 (ASGI)", "Django REST Framework", "Channels"],
		rest: ["WebSockets", "django-allauth", "Pydantic", "Psycopg3", "Gunicorn"],
	},
	queues: {
		primary: ["Celery", "Redis", "RabbitMQ"],
		rest: ["django-celery-beat", "Kombu"],
	},
	ai: {
		primary: ["OpenAI API"],
		rest: ["Python AI scripting", "Web scraping", "Automation pipelines"],
	},
	web: {
		primary: ["Next.js 15/16", "React 19", "Tailwind CSS v4"],
		rest: ["GSAP", "Framer Motion", "Radix UI", "HeroUI", "tsparticles"],
	},
	integrations: {
		primary: ["Meta Graph API", "Firebase Admin SDK"],
		rest: ["Svix", "Stripe", "RevenueCat", "Adapty", "Google API Console"],
	},
	auth: {
		primary: ["JWT", "Firebase Auth"],
		rest: ["Google OAuth", "Social auth", "CSRF / CORS policies"],
	},
	observability: {
		primary: ["Sentry", "PostHog"],
		rest: ["Mixpanel", "Talker", "Pretty Dio Logger"],
	},
	devops: {
		primary: ["Docker", "PostgreSQL", "Nginx"],
		rest: ["Docker Compose", "SQLite", "Git / GitHub"],
	},
	testing: {
		primary: ["bloc_test", "Unit tests"],
		rest: ["mocktail"],
	},
};

/** The nav, in section order: each section's id with its nav label. */
export const toNavItems = (sections: Sections): NavItem[] =>
	Object.values(sections).map((s) => ({ id: s.id, label: s.nav }));

/** Technologies used in each job. */
export const jobTech = {
	msf: [
		"Flutter",
		"BLoC",
		"Firebase",
		"FCM",
		"RevenueCat",
		"Adapty",
		"Google OAuth",
	],
	freelance: ["Flutter", "Firebase", "Python", "OpenAI", "Scraping"],
};
