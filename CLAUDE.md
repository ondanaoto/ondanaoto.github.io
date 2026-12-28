# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for Naoto Onda. React 19 SPA built with Vite and TypeScript. Content is in Japanese.

**Hosting:** This repo is `ondanaoto/ondanaoto.github.io` (renamed from `portfolio`) and is served by GitHub Pages at `ondanaoto.github.io`. `.github/workflows/deploy.yml` builds `dist/` and deploys it with `actions/deploy-pages` on every main push (Pages source: GitHub Actions). The previous AWS Amplify + `ondanaoto.com` setup has been retired.

**SPA deep links on Pages:** `public/404.html` + the inline script in `index.html` implement the standard rafgraph/spa-github-pages fallback so direct URLs like `/hiit` and `/log` resolve correctly on GitHub Pages (which has no server-side rewrites). `pathSegmentsToKeep` is 0 because this is served from the root of a User Pages site.

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run fmt` — Format code with Prettier
- `npm run test` — Run tests (watch mode)
- `npm run test:ci` — Run tests once
- `npx tsc --noEmit` — Type check
- `npx prettier --check 'src/**/*.{ts,tsx}'` — Check formatting
- `npm run lint` — ESLint (bans all comments in `src/**/*.{ts,tsx}` except `/// <reference>`)

CI runs: type check → format check → lint → build → test. The lefthook pre-commit hook runs format, lint, type check and tests.

**No comments:** Do not write comments in TypeScript/TSX source. `eslint.config.mjs` enforces this with a local rule, and inline `eslint-disable` directives are ignored.

## Architecture

**Stack:** React 19 + TypeScript + Vite 7 + Tailwind CSS 4 + React Router 7

**Path alias:** `@` maps to `./src` (configured in both tsconfig.json and vite.config.ts).

**Routes:** `/` (home, `src/app/page.tsx`), `/hiit` (HIIT timer, `src/app/hiit.tsx`), `/log` (weekly goals, `src/app/log.tsx`).

**Key directories:**
- `src/app/` — Root layout, the route pages and `globals.css`
- `src/components/sections/` — Home page sections (Hero, Profile, Values, Trajectory, Projects, Research, Skills, Footer) built on `Section`. Trajectory and Projects are snapping card carousels with a detail dialog; an entry in `experience.json` can list `roles` (title, period, summary, values, related publication venues), which its dialog shows instead of the plain note. Above the Trajectory cards, `TimelineBar` draws the periods on a time axis (newest on the left) and follows the card scroll (`src/lib/period.ts` maps scroll position to a date)
- `src/components/retro/` — Shared retro primitives (`RetroWindow`, `RetroButton`, `RetroDialog`, `useCarousel`)
- `src/components/hiit/`, `src/components/log/` — Components for the `/hiit` and `/log` pages
- `src/content/` — Home page copy as JSON (identity, about = profile + values, experience, projects, …)
- `src/data/` — HIIT presets and the `/log` weekly goal data
- `src/types/` — Shared TypeScript interfaces

**Patterns:**
- Data-driven: home page copy lives in `src/content/*.json`, section components render it
- Retro theme: a page opts in by wrapping its content in `.retro` (yellow background, off-white windows with black borders and offset shadows). Its CSS variables and classes (`retro-*`, `hiit-*`) live in `src/app/globals.css`. `/` and `/hiit` use it; `/log` still uses the older paper/ink tokens defined at the top of `globals.css`
- `cn()` (`src/lib/utils.ts`) merges Tailwind classes; icons come from `lucide-react`

**Testing:** Vitest + React Testing Library with jsdom environment. Tests live in `__tests__/` folders next to the code (`src/app/`, `src/components/sections/`, `src/components/log/`).
