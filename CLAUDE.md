# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Landing page for the Laboratorio de Prototipos of the Universidad Nacional Experimental del Táchira (UNET), Táchira, Venezuela. The page has two jobs: attract funding (partners, sponsors, grants) and sell the lab's services. Bilingual, Spanish first (`/es/`) and English (`/en/`). Deployed to GitHub Pages via GitHub Actions on push to `main` (`.github/workflows/deploy.yml`).

**Status:** full one-page site built from the questionnaire the lab filled in (9 Dec 2026). It stays `noindex` until the lab approves it. Do not invent facts about the lab (services, equipment, projects, people, figures): every piece of copy must come from the lab. `public/logo.svg` is the lab's own logo, redrawn as a vector from the PNG they provided: do not recolor it, and place it on a white tile over dark backgrounds because its axes are black. The gallery (`GallerySection.vue`, list in `gallery` in `src/content/lab.ts`) shows 8 of the 21 photos the lab sent, retouched locally with Core Image and served from `public/gallery/` as WebP without metadata: `<key>.webp` (800 px) and, when the original was large, `<key>-full.webp` (1600 px) for the viewer.

## Commands

- `npm run dev` — Vite dev server at `http://localhost:5173/`
- `npm run build` — type-check with `vue-tsc -b`, then prerender every route with `vite-ssg build` into `dist/`
- `npm run preview` — serve `dist/` locally

Node 20 (matches CI). No test runner or linter is configured.

## Branches and commits

Work lands on `develop` and reaches `main` through a pull request; a push to `main` deploys. Commit messages are in English.

## Architecture

**Stack:** Vue 3 + TypeScript + Vite, `<script setup>` SFCs, vue-router, `@unhead/vue` for head tags, `vite-ssg` to prerender one static HTML file per route. `beasties` inlines the critical CSS during the SSG build.

- `src/router/routes.ts` — `/es/` and `/en/` render `pages/Home.vue`; `/`, `/es` and `/en` redirect; everything else renders `pages/NotFound.vue`.
- `vite.config.ts` — `includedRoutes` lists the prerendered paths. `onFinished` patches `dist/index.html` with a meta refresh and canonical pointing at `/es/`, because vite-ssg leaves the root as an empty SPA shell.
- `src/components/layout/` — `AppHeader` (logo, section links, language switch, collapsible menu under 1000 px) and `AppFooter`.
- `src/components/sections/` — one component per section, composed in order by `pages/Home.vue`: hero with two actions (service / partner), about, research, projects, results, services, partners, team, join, contact. Section ids are Spanish in both locales (`SectionId` in `src/content/lab.ts`).
- `src/lib/molecules.ts` — canvas animation behind the hero: drifting nodes that every ~21 s gather into the outline of Ocho, Angel's dog (`src/lib/dog.ts`, traced from a photo), and the word "Ocho" floating for 3 s at random. Keep it faint. It draws the outline over the hero's `.stage` element, stops off-screen and is a still frame under `prefers-reduced-motion`.
- `src/components/illustrations/DevelopmentArt.vue` — inline SVG. `src/components/brand/LabLogo.vue` — `public/logo.svg`; `public/favicon.svg` and `public/apple-touch-icon.png` carry only its LP letters. Browsers keep the tab icon by URL: when `favicon.svg` changes, raise `?v=` in `index.html`.
- `src/content/lab.ts` — language-neutral data: emails, links, DOIs, ORCIDs, people, publications, last-updated date. DOIs and ORCIDs were checked against Crossref and ORCID; check any new one.
- `src/components/sections/CtaBar.vue` — sentence plus button used to close a section. `TeamSection.vue` is a native scroll-snap carousel (3, 2 or 1 cards) that `src/lib/carousel.ts` advances every 4 s; it must keep its pause button and stop on hover, focus, touch, an open bio and `prefers-reduced-motion`; people without `bio` in the dictionaries show `team.pending`.
- `src/style.css` — palette tokens (blues and white only), Archivo as the single typeface, centred headings.
- `src/composables.ts` — `prepareContact(topic, message)`, used by every call to action to preselect the subject and, for openings, start the message; it never overwrites what the visitor typed.
- `src/i18n/` — `useI18n()` derives the locale from the route path (`/en/…` is English, anything else Spanish). `es.ts` defines the `Dictionary` type and `en.ts` must satisfy it, so both dictionaries keep the same keys. All user-facing copy comes from the dictionaries; do not hardcode strings in components.
- `src/seo/` — `site.ts` holds `SITE_URL`, `INDEXABLE` and path helpers; `head.ts` exposes `useRouteHead()`, which sets title, description, canonical, hreflang (`es`, `en`, `x-default` → `es`), Open Graph and the robots meta for a page.

## Deployment notes

- Production domain is `labprotounet.com` (registered at Namecheap, DNS on Cloudflare, custom domain set in the repo's Pages settings, `www` redirects to the apex). The DNS records are **not proxied** (grey cloud) so GitHub can issue and renew the certificate; do not turn the proxy on or switch Cloudflare SSL to Flexible. Vite `base` is `/`. The domain lives in three places that must stay in sync: `SITE_URL` in `vite.config.ts`, `SITE_URL` in `src/seo/site.ts` and `public/CNAME`.
- While under construction the site must not be indexed: `INDEXABLE = false` in `src/seo/site.ts` emits `noindex, nofollow` on every page, and `public/robots.txt` disallows everything. Flip both, and add a sitemap, only when the real content is approved.- The contact form posts to Web3Forms (free plan). `CONTACT_FORM_KEY` in `src/content/lab.ts` is public by design; the destination mailbox is set in the lab's Web3Forms account. The form sends with `fetch` and, if the request is blocked (Cloudflare challenges some networks), falls back to a normal form post that returns to `?sent=1#contacto`. `VITE_DRAFT=1 npm run build` builds a copy whose form does not send.
- The CSP lives in `index.html`; `connect-src` allows `api.web3forms.com`. `frame-src` allows `www.google.com` for the map in the contact section. Extend it there if another endpoint is added.
- Team portraits live in `public/team/` as 640×640 WebP without metadata.
