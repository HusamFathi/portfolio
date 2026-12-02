<div align="center">

# 👋 Husam Fathi ALQidray

### Full-Stack Software Engineer · Flutter · Django · AI Automation

📍 Libya (UTC+2) · 💼 Open to new projects: full-time, part-time, remote & freelance

_You bring the idea. I carry it all the way to launch._

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-husamfathi.netlify.app-0f766e?style=for-the-badge)](https://husamfathi.netlify.app/)
[![Download CV](https://img.shields.io/badge/📄_Download_CV-PDF-e11d48?style=for-the-badge)](apps/web/public/Husam_Fathi_ALQidray_CV_2026.pdf)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/husam-f-alqidray-6ab362219/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/HusamFathi)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:husamfathi132@gmail.com)
[![Fiverr](https://img.shields.io/badge/Fiverr-1DBF73?style=for-the-badge&logo=fiverr&logoColor=white)](https://www.fiverr.com/hussam_f)
[![Freelancer](https://img.shields.io/badge/Freelancer-29B2FE?style=for-the-badge&logo=freelancer&logoColor=white)](https://www.freelancer.com/u/HussamF132)

<br>

<img src="https://skillicons.dev/icons?i=flutter,dart,python,django,ts,nextjs,react,tailwind,redis,rabbitmq,postgres,docker,nginx,firebase,git&perline=15" alt="Tech stack icons" />

</div>

---

## ⚡ At a glance

|                    |                                                                                                                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🗓️ **Experience**  | 7 years, since 2019                                                                                                                                                                                                                                                        |
| 📱 **Google Play** | Apps published under 3 developer accounts: [Atheerio](https://play.google.com/store/apps/dev?id=5027869535780838024), [Atheer-io](https://play.google.com/store/apps/dev?id=7723910534564217209), [MSF-HoR](https://play.google.com/store/apps/dev?id=7956219089975954704) |
| ⭐ **Freelance**   | 5-star rated on Fiverr and Freelancer.com                                                                                                                                                                                                                                  |
| 🌍 **Languages**   | Arabic (native), English (fluent)                                                                                                                                                                                                                                          |

## 🧑‍💻 For engineers: how I build

The short version of my engineering approach, for anyone who wants to read past the pitch. Each project below lists its full stack, and the whole toolkit is under Skills.

**Skillably: request path, top to bottom**

```mermaid
flowchart TD
    client["Flutter app · Next.js 15 web"] --> edge["Nginx"]
    edge --> api["Django 6.0 ASGI · DRF · Channels (WebSockets)"]
    api --> async["Celery worker + beat · RabbitMQ"]
    adapty["Adapty webhooks"] -.-> async
    async --> data[("PostgreSQL · Redis cache")]
```

**Autobots: what happens to each incoming event**

```mermaid
flowchart LR
    meta["Meta webhook"] --> ingest["Django receiver<br/>200 OK in under 50 ms"]
    ingest --> queue["RabbitMQ<br/>via Kombu"]
    queue --> worker["Celery worker"]
    worker --> gpt["OpenAI GPT"]
    gpt --> reply["Graph API reply"]
```

- 🧱 **Layered mobile code.** Flutter on Clean Architecture and BLoC in every project, with GetIt for dependency injection and go_router for navigation, so the apps stay easy to maintain and scale.
- ⚡ **Real time without blocking requests.** Django 6.0 on ASGI with Channels for WebSockets; Celery runs the slow work and django-celery-beat schedules the rest.
- 📥 **Ingest first, process later.** Webhook receivers acknowledge and enqueue: Meta gets a 200 OK in under 50 ms, and RabbitMQ (via Kombu) feeds Celery workers. Svix manages the webhooks.
- 🧩 **Clear domain boundaries.** Clean Architecture and DDD entities such as `FacebookPageWebhookEventEntity` keep third-party API payloads apart from database models, which cut integration bugs.
- 🗄️ **Caching and offline use.** A custom DRF generic-view mixin caches per user in Redis; the Flutter apps cache with Hive and Dio so they keep working offline, and ML Kit runs on the device.
- 🐳 **One-file deploys.** Django, Celery worker and beat, Redis, RabbitMQ, Nginx and PostgreSQL run from a single `compose.yaml` with automated deploy scripts.
- 🔭 **Visibility and tests.** Sentry, PostHog, Mixpanel and Talker show what happens in production; `bloc_test`, `mocktail` and unit tests cover the logic.

## 💼 Experience

### 🏛️ Lead Mobile Software Developer

**Media Services Foundation, Libyan House of Representatives** · `2022 – Present`

Sole developer behind the organisation's production apps on Google Play (MSF-HoR), owning everything from architecture to store listing.

- 🧭 Lead end-to-end mobile development: architecture, features, UI/UX, versioning and Google Play management.
- 🧱 Introduced Flutter Clean Architecture with BLoC across every project to make the apps easier to maintain and scale.
- 🔥 Integrated Firebase (Auth, Firestore, FCM), RevenueCat and Adapty subscriptions, and Google OAuth sign-in.
- 🎨 Designed and refreshed the visual identity of every app I manage: icons, splash screens and branding.
- 📈 Manage Google Play policy compliance, ASO keyword strategy and store listing optimisation.

![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=white)
![BLoC](https://img.shields.io/badge/BLoC-0175C2?logo=dart&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![RevenueCat](https://img.shields.io/badge/RevenueCat-F25A5A)
![Adapty](https://img.shields.io/badge/Adapty-6C5CE7)
![Google Play](https://img.shields.io/badge/Google_Play-414141?logo=googleplay&logoColor=white)

### 🌐 Freelance Software Engineer

**Fiverr & Freelancer.com** · `2019 – Present`

⭐⭐⭐⭐⭐ Consistently rated five stars on both platforms for quality work delivered on time.

- 📱 Built cross-platform Flutter apps with Firebase, REST APIs and clean architecture for clients across sectors.
- 🤖 Developed AI-based automation tools, web scrapers and OpenAI-powered bots in Python.
- 🤝 Guided non-technical clients through scoping, requirements discovery and delivery, with a mentorship-first approach.

![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)

## 🚀 Selected projects

### 🎓 Skillably: AI-powered learning platform

_Solo full-stack developer · 2025 – Present_

[![Google Play](https://img.shields.io/badge/Get_it_on-Google_Play-414141?style=flat-square&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.atheerio.skillab.ly)
[![Website](https://img.shields.io/badge/Website-skillab.ly-7c3aed?style=flat-square&logo=googlechrome&logoColor=white)](https://skillab.ly)

Helps learners remember what they study: their own PDFs become AI-written quizzes that come back just before they’d forget, and they can see which topics still need work.

- 🧠 PDF-to-quiz and AI multiple-choice question generation pipelines, with spaced-repetition logic and per-topic analytics.
- ⚡ Django 6.0 ASGI backend with Channels for real-time WebSockets; Celery and django-celery-beat for scheduled jobs.
- 🗄️ Per-user Redis caching through a custom DRF view mixin; Adapty subscription webhooks processed on Celery.
- 📱 Flutter app on Clean Architecture, BLoC, GetIt and go_router, with ML Kit, l10n, Sentry and offline Hive caching.
- 🐳 The whole system (Django, Celery, Redis, RabbitMQ, Nginx, PostgreSQL) runs from one Docker Compose file with automated deploy scripts, so releasing an update is routine.

![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=white)
![Django](https://img.shields.io/badge/Django_6.0-092E20?logo=django&logoColor=white)
![Celery](https://img.shields.io/badge/Celery-37814A?logo=celery&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?logo=rabbitmq&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_15-000000?logo=nextdotjs&logoColor=white)

### 🤖 Autobots: social media automation platform

_Solo full-stack developer · 2024 – Present_

Makes sure no customer on Facebook or Instagram is left waiting: campaign-driven bots answer comments, posts and private messages in real time, with replies written by OpenAI GPT.

- 📥 Django webhook receiver that separates receiving events from processing them; work is handed to Celery over RabbitMQ (Kombu), with Svix managing webhooks.
- ⏱️ **Everything Meta sends gets a 200 OK in under 50 ms**, so nothing times out or has to be sent twice.
- 🧩 Clean Architecture / DDD domain entities that isolate API payloads from database models, reducing integration bugs.
- 📱 Flutter app with BLoC, fpdart, offline Hive + Dio caching, dynamic i18n and Talker logging.

![Django](https://img.shields.io/badge/Django-092E20?logo=django&logoColor=white)
![Celery](https://img.shields.io/badge/Celery-37814A?logo=celery&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?logo=rabbitmq&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI_GPT-412991)
![Meta](https://img.shields.io/badge/Meta_Graph_API-0467DF?logo=meta&logoColor=white)
![Svix](https://img.shields.io/badge/Svix-1A1A2E)
![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)

### 📦 Also built

| App                                                                                                 | What it does                                                                    |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 🖼️ **[BG Remover Offline](https://play.google.com/store/apps/details?id=com.atheerio.media_tools)** | Removes image backgrounds on the device with Google ML Kit, so it works offline |
| 🎞️ **[Etar: Video to Images](https://play.google.com/store/apps/dev?id=7723910534564217209)**       | Extract quality frames from videos, then edit and share them                    |

## 🛠️ Skills

| Area                   | Tools                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 💬 **Languages**       | ![Dart](https://img.shields.io/badge/Dart-0175C2?logo=dart&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![SQL](https://img.shields.io/badge/SQL-336791?logo=postgresql&logoColor=white)                                                     |
| 📱 **Mobile**          | ![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=white) ![BLoC](https://img.shields.io/badge/BLoC-0175C2) ![Clean Architecture](https://img.shields.io/badge/Clean_Architecture-6A1B9A) ![GetIt](https://img.shields.io/badge/GetIt-00897B) ![go_router](https://img.shields.io/badge/go__router-1565C0) ![fpdart](https://img.shields.io/badge/fpdart-5E35B1) ![Hive](https://img.shields.io/badge/Hive-FF7043) ![Dio](https://img.shields.io/badge/Dio-0288D1) |
| ⚙️ **Backend**         | ![Django](https://img.shields.io/badge/Django_6.0-092E20?logo=django&logoColor=white) ![DRF](https://img.shields.io/badge/DRF-A30000?logo=django&logoColor=white) ![Channels](https://img.shields.io/badge/Channels-2E7D32) ![WebSockets](https://img.shields.io/badge/WebSockets-010101) ![Pydantic](https://img.shields.io/badge/Pydantic-E92063?logo=pydantic&logoColor=white) ![Gunicorn](https://img.shields.io/badge/Gunicorn-499848?logo=gunicorn&logoColor=white)                     |
| 🔁 **Async & queues**  | ![Celery](https://img.shields.io/badge/Celery-37814A?logo=celery&logoColor=white) ![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white) ![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?logo=rabbitmq&logoColor=white) ![Kombu](https://img.shields.io/badge/Kombu-558B2F)                                                                                                                                                                                  |
| 🤖 **AI & automation** | ![OpenAI](https://img.shields.io/badge/OpenAI_API-412991) ![Automation](https://img.shields.io/badge/Python_Automation-3776AB?logo=python&logoColor=white) ![Scraping](https://img.shields.io/badge/Web_Scraping-455A64)                                                                                                                                                                                                                                                                      |
| 🎨 **Web frontend**    | ![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black) ![Tailwind](https://img.shields.io/badge/Tailwind_v4-06B6D4?logo=tailwindcss&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)                                       |
| 🔌 **Integrations**    | ![Meta](https://img.shields.io/badge/Meta_Graph_API-0467DF?logo=meta&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black) ![Stripe](https://img.shields.io/badge/Stripe-635BFF?logo=stripe&logoColor=white) ![RevenueCat](https://img.shields.io/badge/RevenueCat-F25A5A) ![Adapty](https://img.shields.io/badge/Adapty-6C5CE7) ![Svix](https://img.shields.io/badge/Svix-1A1A2E)                                                         |
| 🔐 **Auth & security** | ![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white) ![Firebase Auth](https://img.shields.io/badge/Firebase_Auth-FFCA28?logo=firebase&logoColor=black) ![Google OAuth](https://img.shields.io/badge/Google_OAuth-4285F4?logo=google&logoColor=white)                                                                                                                                                                                                            |
| 📊 **Observability**   | ![Sentry](https://img.shields.io/badge/Sentry-362D59?logo=sentry&logoColor=white) ![PostHog](https://img.shields.io/badge/PostHog-F54E00?logo=posthog&logoColor=white) ![Mixpanel](https://img.shields.io/badge/Mixpanel-7856FF?logo=mixpanel&logoColor=white) ![Talker](https://img.shields.io/badge/Talker-00ACC1)                                                                                                                                                                          |
| 🐳 **DevOps**          | ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Nginx](https://img.shields.io/badge/Nginx-009639?logo=nginx&logoColor=white) ![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)                                                                                                                                                       |
| 🧪 **Testing**         | ![bloc_test](https://img.shields.io/badge/bloc__test-0175C2) ![mocktail](https://img.shields.io/badge/mocktail-7B1FA2) ![Unit tests](https://img.shields.io/badge/Unit_tests-2E7D32)                                                                                                                                                                                                                                                                                                          |

## 📊 GitHub stats

<div align="center">

<img height="170" src="https://github-readme-stats.vercel.app/api?username=HusamFathi&show_icons=true&theme=tokyonight&hide_border=true&count_private=true" alt="Husam's GitHub stats" />
<img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=HusamFathi&layout=compact&theme=tokyonight&hide_border=true&langs_count=8" alt="Top languages" />

<img src="https://streak-stats.demolab.com?user=HusamFathi&theme=tokyonight&hide_border=true" alt="GitHub streak" />

</div>

## 🎓 Education

🏫 **B.Sc. Electrical & Communication Engineering**, University of Benghazi, 2021

📜 **Certification:** [![Udemy](https://img.shields.io/badge/Udemy-Flutter_&_Dart-A435F0?logo=udemy&logoColor=white)](https://www.udemy.com)

---

<details>
<summary><strong>🧑‍💻 About this repository</strong></summary>

This repo is the source of my portfolio website, live at **[husamfathi.netlify.app](https://husamfathi.netlify.app/)**. It is a Bun and Turborepo monorepo: a single-page React site plus a small API that serves the same content as JSON.

![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![TanStack Router](https://img.shields.io/badge/TanStack_Router-FF4154?logo=reactquery&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-E36002?logo=hono&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

All content lives in [`packages/content/src/profile.ts`](packages/content/src/profile.ts).

```bash
bun install
bun run dev      # site on http://localhost:3001, API on http://localhost:3000
bun run build    # static site in apps/web/dist
```

Netlify rebuilds and deploys the site on every push to `main` (see [`netlify.toml`](netlify.toml)). The development guide is in [`docs/development.md`](docs/development.md).

</details>

<div align="center">

⭐ Thanks for stopping by!

</div>
