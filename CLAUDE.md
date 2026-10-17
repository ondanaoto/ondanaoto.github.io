# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for Naoto Onda. React 19 SPA built with Vite and TypeScript. Content is in Japanese.

**Hosting:** Deployed to GitHub Pages at `ondanaoto.github.io` via `.github/workflows/deploy.yml` (which pushes the built `dist/` to the `ondanaoto/ondanaoto.github.io` repo). `ondanaoto.com` is being retired — it is redirected to `ondanaoto.github.io` via Cloudflare Redirect Rules. `amplify.yml` is kept temporarily for reference and will be removed once Amplify is torn down.

**SPA deep links on Pages:** `public/404.html` + the inline script in `index.html` implement the standard rafgraph/spa-github-pages fallback so direct URLs like `/hiit` and `/log` resolve correctly on GitHub Pages (which has no server-side rewrites). `pathSegmentsToKeep` is 0 because this is served from the root of a User Pages site.

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run fmt` — Format code with Prettier
- `npm run test` — Run tests (watch mode)
- `npm run test:ci` — Run tests once
- `npx tsc --noEmit` — Type check
- `npx prettier --check 'src/**/*.{ts,tsx}'` — Check formatting

CI runs: type check → format check → build → test.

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

## Development Flow

This project follows spec-driven development. Before writing any implementation code, create or update the relevant spec documents in `docs/` first. Keep specs and implementation in sync by making incremental progress — update the docs, implement to match, then move on to the next piece.

## Documentation Rules

- **Single responsibility**: Each document covers one clear concern. Do not mix multiple topics in a single file.
- **Granularity**: Keep each document small enough to describe its responsibility in one sentence.
- **New documents**: When the concern differs, create a new file rather than appending to an existing one.
