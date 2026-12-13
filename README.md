# akzarma.github.io

Akshay Kumar Sharma’s portfolio: experience, work, stack and writing.

A Next.js 16 static export, deployed to GitHub Pages. Warm-paper light theme and near-black dark theme (system by default, remembered once chosen, no flash on load), Geist light display type, and effects from [libraries.dev](https://libraries.dev) plus a few other open-source libraries. Every effect respects `prefers-reduced-motion`.

## Run it locally

```bash
npm ci
npm run dev          # http://localhost:3000, with hot reload
```

Preview the production build exactly as GitHub Pages will serve it:

```bash
npm run build        # static export into out/
npm run preview      # http://localhost:4173
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server. |
| `npm run build` | Static export into `out/`. |
| `npm run preview` | Serves `out/` with GitHub Pages’ rules (folder redirects, `404.html`). |
| `npm run lint` | ESLint (Next.js core web vitals and TypeScript rules). |
| `npm run typecheck` | TypeScript, no emit. |
| `npm run review` | After a build: every page at 1440 px and 390 px, light and dark. Fails on horizontal overflow, console errors, failed requests or axe WCAG 2.2 AA violations, and writes full-page screenshots to `review/`. |
| `npm run shots` | Recaptures project screenshots from the live sites into `assets/shots/` (headless Chromium). |
| `npm run images` | Turns `assets/` photos and screenshots into responsive WebP in `public/images/` and updates `lib/image-manifest.json`. |

## Deploying

`.github/workflows/deploy.yml` builds on every push. Only pushes to `master` deploy; other branches just build, so they never touch the live site.

GitHub Pages is set to build from this workflow (**Settings → Pages → Build and deployment → Source: GitHub Actions**). Keep it that way: the older “Deploy from a branch” source would publish the source tree instead of the built site.

The site is a user site served from the domain root, so the base path is empty. If it ever moves to a project page, the workflow passes the base path GitHub reports as `NEXT_PUBLIC_BASE_PATH`, and links, images and metadata follow it.

## Why Next.js

The previous site was a single 70 KB hand-written HTML page on Bootstrap and Font Awesome, nine near-identical project pages, and two unfinished React drafts (Vite and Next.js) checked in beside it. Next.js’s static export keeps GitHub Pages hosting while giving typed, single-source content, React components for the libraries.dev effects (they are React-first), build-time Open Graph images, a generated sitemap and robots file, and per-route code splitting so heavy effects (WebGL shaders, animated avatars) only load on the pages and sections that use them.

Pages are exported as `/path/index.html` (`trailingSlash: true`). Next.js also writes per-route data into a folder named after each page, and GitHub Pages would pick that folder over `/path.html`.

## Content

Everything the site says lives in `content/`. The rule: only facts that were already on the previous site, in its drafts, or in the FieldAtlas repository and its live site. Nothing estimated, nothing invented; where sources disagreed (for example project status labels), the detail is left out.

Every three seconds the homepage pill alternates between the two most recently added projects and the two most recent posts. Give each new entry its ISO date in `content/projects.ts` (`added`) or `content/writing.ts` (`iso`). The newest item leads on the next build. The optional `shortTagline` for projects and `shortTitle` for posts keep longer labels compact on phones.

## Old URLs

Every page of the previous site still resolves. `/projects/stockgpt.html` and the other project and blog pages redirect to their new addresses; the two retired project pages (`rag-chat`, `performance-optimization`) and `/projects.html` redirect to the work section. The redirect pages are in `public/`.

## Libraries and licences

See [`/colophon`](https://akzarma.github.io/colophon/) on the site, or `content/credits.ts`, for every library, where it is used, and its licence. Every library the site uses directly is MIT-licensed (metal-fx bundles Paper Shaders’ liquidMetal shader, Apache-2.0); the fonts are SIL OFL 1.1, with their licence texts in `app/fonts/` and `assets/og-fonts/`. Aceternity UI was considered and left out: its licence forbids redistributing component source, and this repository is public.
