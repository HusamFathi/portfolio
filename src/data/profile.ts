// All portfolio content lives here — edit this file to update the site.
// Every fact below comes from the CV (Husam_Fathi_ALQidray_CV_2026.pdf).

// Years of professional shipping, used everywhere the site states experience. Update it here only.
export const yearsShipping = 7;

export const profile = {
  name: "Husam Fathi ALQidray",
  greetingName: "Husam Fathi",
  title: "Full-Stack Software Engineer",
  // The hero claim: what only this portfolio can say, backed by the projects below.
  headline: "I build the whole product, from Flutter app to RabbitMQ queue.",
  intro:
    "Cross-platform Flutter apps on Google Play, real-time Django backends and AI-driven automation — designed, built and kept running in production.",
  location: "Libya",
  timeZone: "Africa/Tripoli",
  email: "husamfathi132@gmail.com",
  phone: "+218926313362",
  phoneDisplay: "+218 92 631 3362",
  resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Husam_Fathi_ALQidray_CV_2026.pdf`,
  availability: ["Full-time", "Part-time", "Remote", "Freelance"],
  languages: ["Arabic — native", "English — fluent"],
  links: {
    github: "https://github.com/HusamFathi",
    linkedin: "https://linkedin.com/in/husam-f-alqidray-6ab362219/",
    fiverr: "https://www.fiverr.com/hussam_f",
    freelancer: "https://www.freelancer.com/u/HussamF132",
  },
  playAccounts: [
    { name: "Atheerio", url: "https://play.google.com/store/apps/dev?id=5027869535780838024" },
    { name: "Atheer-io", url: "https://play.google.com/store/apps/dev?id=7723910534564217209" },
    { name: "MSF-HoR", url: "https://play.google.com/store/apps/dev?id=7956219089975954704" },
  ],
};

export const about = {
  heading: "Building production software since 2019.",
  lead: `${yearsShipping} years shipping mobile, web and backend systems for production — often as the only engineer on the project.`,
};

// Quiet facts list in About — no marketing counters.
export const facts = [
  { label: "Experience", value: `${yearsShipping} years, shipping since 2019` },
  { label: "Google Play", value: "Apps published under 3 developer accounts" },
  { label: "Freelance", value: "5-star rated on Fiverr and Freelancer.com" },
  { label: "Open source", value: "14 public repositories on GitHub" },
  { label: "Languages", value: "Arabic (native), English (fluent)" },
];

// What's true right now — shown in the hero.
export const now = [
  { what: "Lead Mobile Developer", where: "Media Services Foundation · Libyan House of Representatives", since: "2022" },
  { what: "Building Skillably", where: "AI learning platform", since: "2024" },
  { what: "Building Autobots", where: "Social automation", since: "2024" },
];

export type ArchLayer = { layer: string; nodes: string[]; note?: string };
export type PipeStep = { step: string; node: string; note?: string; key?: boolean /* highlight a measured result */ };
// App screenshots shown above each project. Put the files in public/work/ with these names.
// Missing files are skipped on the live site (and shown as placeholders in `npm run dev`).
// Portrait phone captures (about 9:19.5) look best. Write each alt as what the screen shows.
export type Shot = { src: string; alt: string };

export type Diagram = { type: "layers"; layers: ArchLayer[] } | { type: "pipeline"; steps: PipeStep[] };

export const projects = [
  {
    index: "01",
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
    outcome: "Live on Google Play. The whole stack — Django, Celery worker and beat, Redis, RabbitMQ, Nginx, PostgreSQL — ships from one compose.yaml with automated deploy scripts.",
    stack: ["Flutter", "Django 6.0", "Channels", "Celery", "Redis", "RabbitMQ", "PostgreSQL", "Docker", "Next.js 15"],
    diagram: {
      type: "layers",
      layers: [
        { layer: "client", nodes: ["Flutter app", "Next.js 15 web"] },
        { layer: "edge", nodes: ["Nginx"] },
        { layer: "api", nodes: ["Django 6.0 ASGI", "DRF", "Channels / WS"] },
        { layer: "async", nodes: ["Celery worker + beat", "RabbitMQ"], note: "Adapty webhooks" },
        { layer: "data", nodes: ["PostgreSQL", "Redis cache"] },
      ],
    } as Diagram,
    shots: [
      { src: "/work/skillably-1.png", alt: "Skillably app screen" },
      { src: "/work/skillably-2.png", alt: "Skillably app screen" },
      { src: "/work/skillably-3.png", alt: "Skillably app screen" },
    ] as Shot[],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.atheerio.skillab.ly" },
      { label: "skillab.ly", url: "https://skillab.ly" },
    ],
  },
  {
    index: "02",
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
    outcome: "Meta webhooks are acknowledged with a 200 OK in under 50 ms, eliminating third-party timeout retries. Rich domain entities reduced integration bugs.",
    stack: ["Django", "Celery", "RabbitMQ", "Kombu", "Svix", "OpenAI", "Meta Graph API", "Flutter", "Next.js 16"],
    diagram: {
      type: "pipeline",
      steps: [
        { step: "event", node: "Meta webhook" },
        { step: "ingest", node: "Django receiver", note: "200 OK < 50 ms", key: true },
        { step: "queue", node: "RabbitMQ", note: "via Kombu" },
        { step: "process", node: "Celery worker" },
        { step: "generate", node: "OpenAI GPT" },
        { step: "act", node: "Graph API reply" },
      ],
    } as Diagram,
    shots: [
      { src: "/work/autobots-1.png", alt: "Autobots app screen" },
      { src: "/work/autobots-2.png", alt: "Autobots app screen" },
      { src: "/work/autobots-3.png", alt: "Autobots app screen" },
    ] as Shot[],
    links: [] as { label: string; url: string }[],
  },
];

export const moreWork = [
  {
    name: "BG Remover Offline",
    description: "Offline, on-device background removal powered by Google ML Kit.",
    meta: "Google Play · Atheerio",
    url: "https://play.google.com/store/apps/details?id=com.atheerio.media_tools",
  },
  {
    name: "Etar: Video to Images",
    description: "Extract quality frames from videos, then edit and share moments.",
    meta: "Google Play · Atheer-io",
    url: "https://play.google.com/store/apps/dev?id=7723910534564217209",
  },
  {
    name: "Zahy (ZAHY.LY)",
    description: "Side venture: a Libyan e-commerce brand. React storefront in Arabic RTL with an animated product grid and cart.",
    meta: "Side venture",
    url: "",
  },
];

// Tiered capabilities: core areas first, then the full toolkit.
export const coreCapabilities = [
  {
    area: "Mobile",
    lead: "Flutter & Dart",
    description: "Cross-platform apps on Clean Architecture, shipped and maintained on Google Play.",
    tools: ["BLoC", "GetIt", "go_router", "fpdart", "Hive", "Firebase"],
  },
  {
    area: "Backend",
    lead: "Python & Django",
    description: "ASGI APIs with real-time WebSockets and async work queues.",
    tools: ["DRF", "Channels", "Celery", "Redis", "RabbitMQ", "PostgreSQL"],
  },
  {
    area: "AI & Automation",
    lead: "OpenAI & Meta APIs",
    description: "GPT-powered bots, generation pipelines, scrapers and automation tooling.",
    tools: ["OpenAI API", "Meta Graph API", "Svix", "Web scraping"],
  },
  {
    area: "Production",
    lead: "Deploy & observe",
    description: "Containerised services, auth, payments and monitoring in production.",
    tools: ["Docker", "Nginx", "Sentry", "PostHog", "RevenueCat", "Adapty"],
  },
];

export const toolkit: { group: string; primary: string[]; rest: string[] }[] = [
  { group: "Languages", primary: ["Dart", "Python", "TypeScript"], rest: ["JavaScript", "SQL"] },
  { group: "Mobile", primary: ["Flutter", "BLoC", "Clean Architecture"], rest: ["GetIt", "go_router", "fpdart", "Mason", "Flutter l10n", "Hive", "Dio Cache", "encrypt_shared_preferences"] },
  { group: "Backend", primary: ["Django 6.0 (ASGI)", "Django REST Framework", "Channels"], rest: ["WebSockets", "django-allauth", "Pydantic", "Psycopg3", "Gunicorn"] },
  { group: "Async & queues", primary: ["Celery", "Redis", "RabbitMQ"], rest: ["django-celery-beat", "Kombu"] },
  { group: "AI & automation", primary: ["OpenAI API"], rest: ["Python AI scripting", "Web scraping", "Automation pipelines"] },
  { group: "Web frontend", primary: ["Next.js 15/16", "React 19", "Tailwind CSS v4"], rest: ["GSAP", "Framer Motion", "Radix UI", "HeroUI", "tsparticles"] },
  { group: "APIs & integrations", primary: ["Meta Graph API", "Firebase Admin SDK"], rest: ["Svix", "Stripe", "RevenueCat", "Adapty", "Google API Console"] },
  { group: "Auth & security", primary: ["JWT", "Firebase Auth"], rest: ["Google OAuth", "Social auth", "CSRF / CORS policies"] },
  { group: "Observability", primary: ["Sentry", "PostHog"], rest: ["Mixpanel", "Talker", "Pretty Dio Logger"] },
  { group: "DevOps", primary: ["Docker", "PostgreSQL", "Nginx"], rest: ["Docker Compose", "SQLite", "Git / GitHub"] },
  { group: "Testing", primary: ["bloc_test", "Unit tests"], rest: ["mocktail"] },
];

export const experience = [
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
      "Introduced Flutter Clean Architecture with BLoC across every project, improving maintainability and scalability.",
      "Integrated Firebase (Auth, Firestore, FCM), RevenueCat and Adapty subscriptions, and Google OAuth sign-in.",
      "Designed and refreshed the visual identity of every managed app: icons, splash screens and branding.",
      "Manage Google Play policy compliance, ASO keyword strategy and store listing optimisation.",
    ],
    tech: ["Flutter", "BLoC", "Firebase", "FCM", "RevenueCat", "Adapty", "Google OAuth"],
  },
  {
    role: "Freelance Software Engineer",
    company: "Fiverr & Freelancer.com",
    org: "hussam_f · HussamF132",
    period: { start: "2019", end: "Present", length: "7 yrs" },
    primary: false,
    summary: "Consistently rated five stars on both platforms for high-quality, on-time delivery.",
    points: [
      "Built cross-platform Flutter apps with Firebase, REST APIs and clean architecture for clients across sectors.",
      "Developed AI-based automation tools, web scrapers and OpenAI-powered bots in Python.",
      "Guided non-technical clients through scoping, requirements discovery and delivery, with a mentorship-first approach.",
    ],
    tech: ["Flutter", "Firebase", "Python", "OpenAI", "Scraping"],
  },
];

export const education = {
  degree: "B.Sc. Electrical & Communication Engineering",
  school: "University of Benghazi",
  year: "2021",
  certifications: ["Udemy — Flutter & Dart"],
};
