---
name: angular-mvc
description: Conventions for the portfolio-ng Angular 21 front-end (portfolio/). Use when creating or changing components, pages, styles, project content, specs, SEO tags or deployment config.
---

## Working

- No root `package.json`: run npm scripts from `portfolio/` (`npm test`, `npm run lint`, `npm run build`). One spec: `npx vitest run <path>.spec.ts`.
- `portfolio-api/` is a placeholder. Don't add backend code unless asked.
- CI (`.github/workflows/ci.yml`) runs lint + build + test.

## Components

- Standalone only, signals (`input()`, `output()`, `signal`/`computed`), `OnPush` everywhere.
- 4-file layout per component: `.ts`, `.html`, `.scss`, `.spec.ts`.
- Pages compose the bento building blocks in `components/bentos/*`; they don't own bento markup.
- TypeScript `strict` + `strictTemplates`, `strictInjectionParameters`, `strictInputAccessModifiers`: fix types, never loosen them.

## Content and assets

- Project content is static JSON in `public/files/projects.json` (schema: `Project` interface in `services/projects/project.ts`). No API.
- Adding a project also means adding its URL to the hand-maintained `public/sitemap.xml`. Media goes in `public/videos/<slug>/` and `public/images/<slug>/*.webp`.
- Prod uses `baseHref: "/portfolio/"`: asset URLs (images, files, fonts) are always **relative**, never root-absolute. That is why the `@font-face` rule lives in `src/index.html`.
- Meta/OG tags and JSON-LD are hand-authored in `src/index.html`.

## Styling

- Tailwind v4, CSS-first: tokens and shared utilities in `src/tailwind.css` (`@theme static`). No `tailwind.config.js`, no dark mode. Edit tokens, don't hardcode colors or fonts.
- The `bento-enter` keyframes must stay global in `styles.scss`: Angular misses the rename in minified component CSS.

## Tests

- jsdom lacks some browser APIs. Specs rendering `Loader` or `Landing` must stub `window.matchMedia`; specs rendering `mobile-feed` must stub `IntersectionObserver` and `HTMLMediaElement.play/pause` (`src/testing/media-stubs.ts`).

## Deployment

Caddy strips `/portfolio` (`deploy/Caddyfile`, versioned) and proxies to the nginx container. App and proxy changes must go live together.

<!-- Add a rule here each time a review comment repeats itself. -->
