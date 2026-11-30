# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site for Husam Fathi ALQidray: a single-page, statically exported Next.js 16 + React 19 + Tailwind CSS v4 site.

**Read `AGENTS.md` first.** This Next.js version has breaking changes from older versions; check `node_modules/next/dist/docs/` before using Next.js APIs.

## Commands

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # static export to out/
npm run lint     # ESLint (next core-web-vitals + typescript)
npm run format   # Prettier, rewrites files (format:check only reports)
npx tsc --noEmit # type-check
```

Prettier uses `printWidth: 120` (`.prettierrc.json`) and skips Markdown, `public/` and build output (`.prettierignore`).

There is no test suite.

## Architecture

- **Content is data.** Every piece of text, every project, job and skill lives in `src/data/profile.ts`, which was written from the CV PDF in `public/`. Content changes go there, not into components. `yearsShipping` is the single source for years of experience everywhere it appears.
- **One page, one component per section.** `src/app/page.tsx` only composes the page: `Nav`, `RevealObserver`, the section components and the footer. Each section (`Hero`, `Work`, `Experience`, `About`, `Capabilities`, `Contact`) lives in `src/components/sections/`. Shared presentational helpers (`Section`, `Row`, `DateRail`, `Ext`, `Arrow`) are in `src/components/ui.tsx`, and small pure utilities (e.g. `pad2`) are in `src/lib/format.ts`.
- **Diagrams.** `src/components/SystemDiagram.tsx` renders each project's architecture diagram from its `diagram` field (`layers` or `pipeline` type, defined in `profile.ts`). It is used by the `Work` section.
- **Section ids and nav come from data.** The `sections` object in `profile.ts` defines each section's `id`, title and nav label, and `navItems` is derived from it. `Section` in `ui.tsx` (and `Contact`, which renders its own `<section>`) use those ids, and `Nav` receives `navItems` as a prop. To rename, reorder or add a section, edit `sections` and add or update the matching component in `page.tsx`.
- **Client components are small and isolated:** `Nav`, `RevealObserver`, `CopyEmail` and `LocalTime`. Everything else is a server component. Scroll reveal is progressive enhancement: elements marked `data-reveal` stay visible without JavaScript.
- **Styling.** Color tokens are CSS variables on `:root` in `src/app/globals.css`, exposed to Tailwind via `@theme inline` (`bg`, `raised`, `line`, `fg`, `fg-2`, `fg-3`, `accent`). Typography uses custom `t-*` classes (e.g. `t-display`, `t-label`) defined in that file. The site is dark only. Tailwind is loaded through the `@tailwindcss/turbopack` loader configured in `next.config.ts`.

## Static export and deploy

`next.config.ts` sets `output: "export"` and `images.unoptimized`, so there are no server features: no API routes, server actions, middleware or runtime image optimization.

The live site is https://husamfathi.netlify.app/. Netlify builds from `netlify.toml` (`npm run build`, publishing `out/`) on every push to `main` and serves from the root, so links to files in `public/` are plain root-relative paths (e.g. `profile.resume`).

## README

`README.md` is a CV-style profile, not developer docs. A near-identical copy is the GitHub profile README in the separate `HusamFathi/HusamFathi` repo. That copy links the CV with an absolute URL and replaces the "About this repository" section with a link back here. When CV content changes, `profile.ts`, this README and the profile repo README may all need updating.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues for HusamFathi/portfolio, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
