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

**Key directories:**
- `src/app/` — Root layout and main page. `page.tsx` composes all sections.
- `src/components/sections/` — Page sections: Header, Hero, Projects, History, Publication
- `src/components/ui/` — Reusable UI primitives following shadcn/ui patterns (CVA variants, Radix UI)
- `src/data/` — Static content data (profile, projects, history, publications)
- `src/types/` — Shared TypeScript interfaces

**Patterns:**
- Data-driven: static content lives in `src/data/` files, section components render it
- Theming via custom `ThemeProvider` context (light/dark/system), stored in localStorage, using CSS variables with `.dark` class toggle
- UI components use `class-variance-authority` for variants and `cn()` utility (`src/lib/utils.ts`) for class merging
- shadcn/ui config in `components.json` (New York style, neutral base color, lucide icons)

**Testing:** Vitest + React Testing Library with jsdom environment. Tests live in `src/components/sections/__tests__/`.
