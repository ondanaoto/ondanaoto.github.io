# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for Naoto Onda. React 19 SPA built with Vite and TypeScript. Content is in Japanese.

**Hosting:** This repo is `ondanaoto/ondanaoto.github.io` (renamed from `portfolio`) and is served by GitHub Pages at `ondanaoto.github.io`. `.github/workflows/deploy.yml` builds `dist/` and deploys it with `actions/deploy-pages` on every main push (Pages source: GitHub Actions). The previous AWS Amplify + `ondanaoto.com` setup has been retired.

**SPA deep links on Pages:** `public/404.html` + the inline script in `index.html` implement the standard rafgraph/spa-github-pages fallback so direct URLs like `/hiit` resolve correctly on GitHub Pages (which has no server-side rewrites). `pathSegmentsToKeep` is 0 because this is served from the root of a User Pages site.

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

**Routes:** `/` (home, `src/app/page.tsx`) and `/hiit` (HIIT timer, `src/app/hiit.tsx`); any other path redirects to `/`. The `/log` weekly-goals page was retired on 2026-12-30.

**Key directories:**
- `src/app/` — Root layout, the route pages and `globals.css`
- `src/components/sections/` — Home page sections (Hero, Profile, Bookshelf, Values, Trajectory, Projects, Research, Footer) built on `Section`. Profile also shows the skills and certifications from `skills.json`. Trajectory and Projects are snapping card carousels with a detail dialog that pages through every entry like the 好きな本 dialog (`RetroPager`; the ‹ › float over the project thumbnail, and beside the period at the top of a career entry, as they flank each book's cover on a phone); a career entry's roles are ruled off on the left only when it has more than one; an entry in `experience.json` can list `roles` (title = what the work was, role = the position, shown small beside the period, then summary, values, related publication venues), which its dialog shows instead of the plain note. Above the Trajectory cards, `TimelineBar` draws the periods on a time axis (newest on the left) and follows the card scroll (`src/lib/period.ts` maps scroll position to a date)
- `src/components/retro/` — Shared retro primitives (`RetroWindow`, `RetroButton`, `RetroDialog`, `RetroPager`, `useCarousel`, `usePager`, `useSwipeDismiss`). A `RetroDialog` can be swiped away up or down like a photo viewer (touch only; `useSwipeDismiss`): it follows the finger while the backdrop fades, and closes past 20% of the screen height or on a flick, otherwise it springs back. Where the page under the finger scrolls, the swipe scrolls it and only closes the dialog from its top (down) or bottom (up). A sideways swipe stays with `usePager`
- `src/components/hiit/` — Components for the `/hiit` page
- `src/content/` — Home page copy as JSON (identity, about = profile + values, experience, projects, bookshelf, …)
- `bookshelf.json` keys each book by ISBN-13; the 好きな本 section (`Bookshelf`, `#bookshelf`) lines the covers up side by side at one height (each as wide as its proportions make it); hovering a cover with a mouse (or focusing it from the keyboard) shows its obi comment in a speech bubble centred on the book, at the same moment the cover lifts (while the shelf scrolls neither lifts nor shows; 150ms after the last scroll event both come back on whichever cover CSS `:hover` is on) (`src/lib/bubble.ts` narrows it near the viewport edge rather than shift it), and a click opens a dialog with the book's details and the obi. The dialog lays every book side by side on a `RetroPager` track that `usePager` turns like an e-reader: the track follows a finger or a trackpad's two fingers and slides on to the next book in about 0.2s once the swipe has gone far or fast enough (without waiting for the trackpad's momentum to die down; `src/lib/wheelPager.ts` tells one two-finger swipe from the next, so a swipe turns one book and a new swipe during the last one's momentum still counts), and its ‹ › buttons and the ←/→ keys turn it the same way; it stops at the ends, only the page in view is live (the others are `inert`), the window keeps its size while the pages turn (as tall as the tallest page, up to the screen, each page scrolling on its own beneath the ‹ ›, which flank the cover on a phone and sit at the top right, above the cover and title, on wider screens) with the obi at the foot, and each cover sits at a fixed height in a fixed-width slot so the title never moves. `src/lib/isbn.ts` derives the Amazon.co.jp link (ISBN-10 = ASIN for print books, plus `amazonTag` when set). A book's `obi` is optional (without one its cover shows no bubble and its dialog no obi); `translation` holds the credit as printed, e.g. 小川敏子訳 or 楠木建監訳. Cover images are saved files under `public/books/{isbn}.jpg` (up to 600px wide, from the publisher's own images) named in a book's `cover` (`Bookshelf.data.test.ts` checks the ISBNs and that each file exists); a cover is drawn first and the image is laid over it only if it loads. With a tag set, the section shows the Amazon Associates disclosure under the shelf; the dialog's Amazon link is `rel="sponsored"` and carries no （広告） mark (the user chose to drop it)
- `src/data/` — HIIT presets
- `src/types/` — Shared TypeScript interfaces

**Patterns:**
- Data-driven: home page copy lives in `src/content/*.json`, section components render it
- Retro theme: a page opts in by wrapping its content in `.retro` (yellow background, off-white windows with black borders and offset shadows). Its CSS variables and classes (`retro-*`, `hiit-*`) live in `src/app/globals.css`. `/` and `/hiit` use it. The paper/ink tokens at the top of `globals.css` set the page's base colours and the `text-mute` colour the sections use
- `cn()` (`src/lib/utils.ts`) merges Tailwind classes; icons come from `lucide-react`
- One responsive breakpoint site-wide: Tailwind's `md` (48rem / 768px, also the `@media` width in `globals.css`). Don't add `sm:`, `lg:` or other widths; the owner prefers the layout to change in as few places as possible

**Testing:** Vitest + React Testing Library with jsdom environment. Tests live in `__tests__/` folders next to the code (`src/components/sections/`, `src/lib/`).
