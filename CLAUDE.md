# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site for Husam Fathi ALQidray: a single-page, statically exported Next.js 16 + React 19 + Tailwind CSS v4 site.

**Read `AGENTS.md` first.** This Next.js version has breaking changes from older versions; check `node_modules/next/dist/docs/` before using Next.js APIs.

## Commands

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # static export to out/
npm run lint     # ESLint (next core-web-vitals + typescript)
npx tsc --noEmit # type-check
```

There is no test suite.

## Architecture

- **Content is data.** Every piece of text, every project, job and skill lives in `src/data/profile.ts`, which was written from the CV PDF in `public/`. Content changes go there, not into components. `yearsShipping` is the single source for years of experience everywhere it appears.
- **One page.** `src/app/page.tsx` renders every section (hero, work, experience, about, capabilities, contact) and defines small local helpers (`Section`, `Row`, `Ext`, `SystemDiagram`). The project architecture diagrams are rendered by `SystemDiagram` from each project's `diagram` field (`layers` or `pipeline` type, defined in `profile.ts`).
- **Nav anchors are hard-coded.** `src/components/Nav.tsx` holds its own list of section ids (`work`, `experience`, `about`, `capabilities`, `contact`). These must match the section `id`s in `page.tsx`, so renaming, adding or removing a section means updating both files.
- **Client components are small and isolated:** `Nav`, `RevealObserver`, `CopyEmail` and `LocalTime`. Everything else is a server component. Scroll reveal is progressive enhancement: elements marked `data-reveal` stay visible without JavaScript.
- **Styling.** Color tokens are CSS variables on `:root` in `src/app/globals.css`, exposed to Tailwind via `@theme inline` (`bg`, `raised`, `line`, `fg`, `fg-2`, `fg-3`, `accent`). Typography uses custom `t-*` classes (e.g. `t-display`, `t-label`) defined in that file. The site is dark only. Tailwind is loaded through the `@tailwindcss/turbopack` loader configured in `next.config.ts`.

## Static export and base path

`next.config.ts` sets `output: "export"` and `images.unoptimized`, so there are no server features: no API routes, server actions, middleware or runtime image optimization.

When the site is served from a subpath (GitHub Pages), build with `PAGES_BASE_PATH=/portfolio npm run build`. The value is exposed as `NEXT_PUBLIC_BASE_PATH`, and hand-built links to files in `public/` must be prefixed with it (see `profile.resume`). There is currently no deploy workflow; deploying is done by hand.

## README

`README.md` is a CV-style profile, not developer docs. A near-identical copy is the GitHub profile README in the separate `HusamFathi/HusamFathi` repo. That copy links the CV with an absolute URL and replaces the "About this repository" section with a link back here. When CV content changes, `profile.ts`, this README and the profile repo README may all need updating.
