# Husam Fathi ALQidray

**Full-Stack Software Engineer** · Libya (UTC+2) · Open to full-time, part-time, remote and freelance work

I build the whole product, from Flutter app to RabbitMQ queue. I've spent 7 years shipping cross-platform Flutter apps on Google Play, real-time Django backends and AI-driven automation, often as the only engineer on the project.

[📄 Download CV (PDF)](public/Husam_Fathi_ALQidray_CV_2026.pdf) · [LinkedIn](https://linkedin.com/in/husam-f-alqidray-6ab362219/) · [GitHub](https://github.com/HusamFathi) · [Fiverr](https://www.fiverr.com/hussam_f) · [Freelancer.com](https://www.freelancer.com/u/HussamF132) · husamfathi132@gmail.com

---

## At a glance

- **7 years** shipping production software, since 2019
- **Google Play:** apps published under 3 developer accounts ([Atheerio](https://play.google.com/store/apps/dev?id=5027869535780838024), [Atheer-io](https://play.google.com/store/apps/dev?id=7723910534564217209), [MSF-HoR](https://play.google.com/store/apps/dev?id=7956219089975954704))
- **Freelance:** 5-star rated on Fiverr and Freelancer.com
- **Languages:** Arabic (native), English (fluent)

## Experience

### Lead Mobile Software Developer
**Media Services Foundation, Libyan House of Representatives** · 2022 – Present

Sole developer behind the organisation's production apps on Google Play (MSF-HoR), owning everything from architecture to store listing.

- Lead end-to-end mobile development: architecture, features, UI/UX, versioning and Google Play management.
- Introduced Flutter Clean Architecture with BLoC across every project, improving maintainability and scalability.
- Integrated Firebase (Auth, Firestore, FCM), RevenueCat and Adapty subscriptions, and Google OAuth sign-in.
- Designed and refreshed the visual identity of every app I manage: icons, splash screens and branding.
- Manage Google Play policy compliance, ASO keyword strategy and store listing optimisation.

### Freelance Software Engineer
**Fiverr & Freelancer.com** · 2019 – Present

Consistently rated five stars on both platforms for high-quality, on-time delivery.

- Built cross-platform Flutter apps with Firebase, REST APIs and clean architecture for clients across sectors.
- Developed AI-based automation tools, web scrapers and OpenAI-powered bots in Python.
- Guided non-technical clients through scoping, requirements discovery and delivery, with a mentorship-first approach.

## Selected projects

### Skillably: AI-powered learning platform
*Solo full-stack developer · 2024 – Present* · [Google Play](https://play.google.com/store/apps/details?id=com.atheerio.skillab.ly) · [skillab.ly](https://skillab.ly)

Turns study material into practice: PDFs become AI-generated multiple-choice quizzes, scheduled with spaced repetition and tracked with per-topic analytics.

- PDF-to-quiz and AI multiple-choice question generation pipelines, with spaced-repetition logic and per-topic analytics.
- Django 6.0 ASGI backend with Channels for real-time WebSockets; Celery and django-celery-beat for scheduled jobs.
- Per-user Redis caching through a custom DRF view mixin; Adapty subscription webhooks processed on Celery.
- Flutter app on Clean Architecture, BLoC, GetIt and go_router, with ML Kit, l10n, Sentry and offline Hive caching.
- The whole stack (Django, Celery, Redis, RabbitMQ, Nginx, PostgreSQL) ships from one Docker Compose file with automated deploy scripts.

### Autobots: social media automation platform
*Solo full-stack developer · 2024 – Present*

Campaign-driven bots for Facebook and Instagram that use OpenAI GPT to reply to comments, page posts and private messages in real time through the Meta Graph API.

- Django webhook receiver that separates receiving events from processing them; work is handed to Celery over RabbitMQ (Kombu), with Svix managing webhooks.
- **Meta webhooks are acknowledged with a 200 OK in under 50 ms**, eliminating third-party timeout retries.
- Clean Architecture / DDD domain entities that isolate API payloads from database models, reducing integration bugs.
- Flutter app with BLoC, fpdart, offline Hive + Dio caching, dynamic i18n and Talker logging.

### More shipped work
- **[BG Remover Offline](https://play.google.com/store/apps/details?id=com.atheerio.media_tools):** offline, on-device background removal with Google ML Kit.
- **[Etar: Video to Images](https://play.google.com/store/apps/dev?id=7723910534564217209):** extract quality frames from videos, then edit and share them.
- **Zahy (ZAHY.LY):** a Libyan e-commerce brand I started on the side; Arabic RTL React storefront.

## Skills

| Area | Tools |
| --- | --- |
| **Languages** | Dart, Python, TypeScript, JavaScript, SQL |
| **Mobile** | Flutter, BLoC, Clean Architecture, GetIt, go_router, fpdart, Hive, Dio |
| **Backend** | Django 6.0 (ASGI), Django REST Framework, Channels, WebSockets, Pydantic, Gunicorn |
| **Async & queues** | Celery, django-celery-beat, Redis, RabbitMQ, Kombu |
| **AI & automation** | OpenAI API, Python automation, web scraping |
| **Web frontend** | Next.js 15/16, React 19, Tailwind CSS v4, GSAP, Framer Motion |
| **Integrations** | Meta Graph API, Firebase, Svix, Stripe, RevenueCat, Adapty |
| **Auth & security** | JWT, Firebase Auth, Google OAuth, CSRF / CORS policies |
| **Observability** | Sentry, PostHog, Mixpanel, Talker |
| **DevOps** | Docker, Docker Compose, PostgreSQL, Nginx, Git |
| **Testing** | bloc_test, mocktail, unit tests |

## Education

**B.Sc. Electrical & Communication Engineering**, University of Benghazi, 2021
Certification: Udemy, Flutter & Dart

---

<details>
<summary><strong>About this repository</strong></summary>

This repo is the source of my portfolio website: a static Next.js 16 + React 19 + Tailwind CSS v4 site. All content lives in [`src/data/profile.ts`](src/data/profile.ts).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

When the site is served from a subpath (e.g. GitHub Pages), build with `PAGES_BASE_PATH=/portfolio npm run build`.

</details>
