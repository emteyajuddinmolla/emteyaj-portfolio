# Emteyaj Uddin Molla — Portfolio

Personal portfolio and project case-study site for **Emteyaj Uddin Molla**, a freelance full-stack web developer. Built with Next.js (App Router), TypeScript, Tailwind CSS and a server-side contact API.

The site is light-first and typography-led: warm paper backgrounds, charcoal type, a restrained indigo accent, generous whitespace and subtle motion. All sample projects are clearly labelled **concept projects** — the site makes no claims of client work, testimonials or metrics.

- **Primary site (canonical):** <https://emteyajuddinmolla.freedev.app> — a static export of the portfolio hosted on InfinityFree.
- **Contact API + mirror:** <https://emteyaj-portfolio.vercel.app> — the full Next.js app on Vercel, which handles contact-form email delivery for the static site and mirrors all pages.
- **Source:** <https://github.com/emteyajuddinmolla/emteyaj-portfolio> (`main`).

---

## How the deployment works

`emteyajuddinmolla.freedev.app` is a free subdomain on InfinityFree. InfinityFree fixes the domain's apex `A` records to its own hosting IP (`185.27.134.179`) and its DNS panel does not allow pointing the apex at Vercel, so the primary site is a **Next.js static export** served from InfinityFree's `htdocs`.

| Piece | Host | What it does |
| --- | --- | --- |
| Static portfolio | InfinityFree (`htdocs`) | All pages, assets, SEO files and `.htaccess` rules; canonical URLs, Open Graph and sitemap all use `https://emteyajuddinmolla.freedev.app`. |
| Contact API + mirror | Vercel (`emteyaj-portfolio`, team EMT) | Runs the standard Next.js build, including `POST /api/contact`. The static site's form posts to `https://emteyaj-portfolio.vercel.app/api/contact`. |

- `npm run build:static` produces `out/` for InfinityFree. It temporarily stashes `src/app/api` (static export cannot contain POST route handlers), sets `NEXT_EXPORT=1` so `next.config.ts` switches to `output: "export"`, points canonical/OG/sitemap URLs at the freedev.app origin, points the contact form at the Vercel API and restores the API folder afterwards (including on failure or signals).
- The static export also copies `deploy/infinityfree/.htaccess` to `out/.htaccess`, writes `out/_next/static/.htaccess` (one-year immutable cache for hashed assets) and copies `out/projects.html` to `out/projects/index.html` (see the `.htaccess` notes below).
- Pushes to `main` auto-deploy the Vercel project. The Vercel build is a normal `npm run build`; `src/app/api/contact/route.ts` stays in its standard location.
- The contact API accepts cross-origin browser requests only from the origin matching `NEXT_PUBLIC_SITE_URL` (or the API's own host, for Vercel previews/local use), echoes the exact `Origin` with `Vary: Origin`, and answers `OPTIONS` preflights. Preflight and form posts from `https://emteyajuddinmolla.freedev.app` have been verified live; other origins receive `403`.

---

## Status & before-launch checklist

The site is **live** at [https://emteyajuddinmolla.freedev.app](https://emteyajuddinmolla.freedev.app) (static site on InfinityFree) with the contact API on [https://emteyaj-portfolio.vercel.app](https://emteyaj-portfolio.vercel.app).

Locally the repository passes lint, type-check, unit/route tests (**94 tests in 6 files**), the regular production build (`npm run build`) and the static export (`npm run build:static`). The live freedev.app deployment was verified end to end in a browser on **2026-12-21**: routes, clean URLs, redirects, 404s, metadata, sitemap, `robots.txt`, social image, security headers, client-side navigation, and a real contact-form enquiry delivered to the Gmail inbox.

| Item | Current state | What to do |
| --- | --- | --- |
| Email delivery | Configured in Vercel (Production + Preview) with Resend. A live test enquiry sent from the freedev.app form was delivered to `emteyajuddinmolla@gmail.com`; the sender is Resend's shared test address `onboarding@resend.dev`. | Works today because enquiries are delivered to the Resend account owner's inbox. For a branded sender and best deliverability, verify a domain in Resend, update `CONTACT_FROM_EMAIL` in Vercel and redeploy. See [Contact form email setup](#contact-form-email-setup-resend). |
| GitHub / LinkedIn | Set in `src/content/site.ts` → `socials`. | Links and `sameAs` structured data appear automatically. |
| Site URL | `NEXT_PUBLIC_SITE_URL=https://emteyajuddinmolla.freedev.app` is set in Vercel (Production + Preview), in `.env.local`, and as the fallback in `src/content/site.ts`. `build:static` uses the same value. | If the domain ever changes, update `NEXT_PUBLIC_SITE_URL` in Vercel, rebuild/re-upload the static export and redeploy so canonicals, CORS, sitemap and `robots.txt` match. |
| Contact API endpoint | `build:static` sets `NEXT_PUBLIC_CONTACT_ENDPOINT=https://emteyaj-portfolio.vercel.app/api/contact` automatically in the exported form. | Override with `STATIC_CONTACT_ENDPOINT` if the API moves, rebuild and re-upload `out/`. |
| Project images | Original concept mockups (HTML/CSS/SVG rendered locally). | Replace with real screenshots when real projects are added. |
| Definition of "available" | `siteConfig.availability` is `true`. | Set to `false` (or edit the label) if you're not taking new work. |
| `www` hostname | `http://www.emteyajuddinmolla.freedev.app/...` redirects to `https://emteyajuddinmolla.freedev.app/...`. However, InfinityFree's system wildcard certificate only covers `*.freedev.app`, not `www.emteyajuddinmolla.freedev.app`, and free subdomains cannot get a custom certificate. | Direct `https://www...` visits show a certificate warning from the host — this cannot be fixed from the app. HSTS deliberately omits `includeSubDomains` for the same reason. A future move to a host with full DNS/TLS control would remove this limitation. |

---

## Features

- **Pages**
  - `/` — hero, services overview, 3 featured concept projects, skills, about preview, 7-step process, "What you can expect", FAQ, final CTA.
  - `/projects` — filterable project index (category filters with live count and `aria-pressed` state).
  - `/projects/[slug]` — reusable case-study layout (overview, brief, approach, role, implementation, features, screenshots, tech, previous/next navigation) generated from `src/content/projects.ts`.
  - `/services` — six service offerings, engagement process and CTA.
  - `/about` — bio, approach, skills, profile card and contact links.
  - `/contact` — contact details, "what happens next" and validated inquiry form; pre-selects a project type when linked from a service (`/contact?service=slug`). The query parameter is read client-side inside `<Suspense>`, so the page is statically renderable.
  - Custom 404 and error boundary.
- **Contact form** — client + server validation (Zod), loading/success/error states, honest failure messaging, accessibility-wired inline errors. Posts same-origin `/api/contact` on Vercel and cross-origin to the Vercel API from the static InfinityFree site via `NEXT_PUBLIC_CONTACT_ENDPOINT`.
- **Spam & abuse protection** — honeypot field, timing trap (3 s minimum fill time, 24 h expiry), origin allowlist (canonical site host, API host or same host as the request), 20 KB body cap, per-IP in-memory rate limit (5 submissions / 10 minutes), no secrets in the client.
- **Email delivery** — Resend HTTP API via `fetch` (no SDK dependency), plain-text email, reply-to set to the enquirer, header-injection-safe subject.
- **SEO** — unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, JSON-LD (`Person` + `WebSite` site-wide, `CreativeWork` for case studies, `FAQPage` for the FAQ), honest "concept project" labels. All canonical/OG/sitemap URLs use `https://emteyajuddinmolla.freedev.app`.
- **Accessibility** — semantic landmarks, skip link, labelled form controls, visible focus styles, keyboard-accessible mobile menu (focus trap, Escape to close, focus restore, scroll lock), `prefers-reduced-motion` support, descriptive alt text.
- **Security headers** — `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, HSTS; `X-Powered-By` disabled. Vercel sets these from `next.config.ts`; InfinityFree sets them from `.htaccess` (HSTS there is `max-age=63072000` without `includeSubDomains`).
- **Performance** — fully static pages for the primary site, self-hosted variable fonts (no external font requests), `next/image` optimized images, hashed assets cached for a year on InfinityFree, no animation library, minimal client JavaScript.

---

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router) and React 19
- TypeScript 5 (strict)
- Tailwind CSS 3 with a small design-token layer (`src/app/globals.css`, `tailwind.config.ts`)
- [lucide-react](https://lucide.dev) icons
- [Zod](https://zod.dev) for contact-form validation (shared by client and server)
- [Resend](https://resend.com) REST API for email delivery
- [Vitest](https://vitest.dev) for tests
- Self-hosted fonts via `@fontsource-variable` (Inter, Inter Tight, JetBrains Mono)
- InfinityFree (static hosting for `freedev.app`) and Vercel (contact API + mirror)

---

## Getting started

**Prerequisites:** Node.js **18.18+** (developed and tested on Node 18.19.1) and npm.

```bash
npm install
cp .env.example .env.local   # fill in values (see below)
npm run dev                  # http://localhost:3000
```

Without a `.env.local`, the site still runs; the contact page shows a notice that email delivery isn't configured, and the API responds with `503` rather than pretending to send.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public origin used for canonical URLs, Open Graph, sitemap, `robots.txt` and the contact API's allowed cross-origin host. No trailing slash. Falls back to `https://emteyajuddinmolla.freedev.app`. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Static export only | URL the contact form posts to. Unset (default) uses same-origin `/api/contact`. `npm run build:static` sets it to `https://emteyaj-portfolio.vercel.app/api/contact`; override with `STATIC_CONTACT_ENDPOINT` (or the variable directly). |
| `RESEND_API_KEY` | For contact form | API key from Resend. Server-side only. |
| `CONTACT_TO_EMAIL` | For contact form | Inbox that receives enquiries (`emteyajuddinmolla@gmail.com` in production). |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender, e.g. `Emteyaj Portfolio <hello@yourdomain.com>`. Server-side only. |

`.env.example` documents the same variables. Never commit `.env.local` or real keys.

### Contact form email setup (Resend)

1. Create a free account at [resend.com](https://resend.com) and an API key at **API Keys → Create API Key**. Put it in `RESEND_API_KEY`.
2. Verify a sending domain at **Domains → Add Domain** and add the DNS records Resend shows (SPF/DKIM). Delivery from an unverified or arbitrary `from` address will fail in production.
3. Set `CONTACT_FROM_EMAIL` to an address on that verified domain (for example `Emteyaj Portfolio <hello@yourdomain.com>`) and `CONTACT_TO_EMAIL` to where you want enquiries delivered.
4. Restart the dev/production server. The "heads up" notice on `/contact` disappears once all three variables are present.

The API returns a `502` if Resend rejects the request and `503` if credentials are missing, so the form never reports a false success. Only the API status is logged server-side; submissions aren't persisted.

> **Production note:** the live Vercel API sends from Resend's shared test sender `onboarding@resend.dev` to the account owner (`emteyajuddinmolla@gmail.com`). Resend allows this without domain verification because the recipient is the account owner, and `Reply-To` is set to the enquirer so replying goes straight back to them. It is fine for receiving enquiries today; verify a domain and switch `CONTACT_FROM_EMAIL` to a branded address for better deliverability.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Production build (used by Vercel; includes `/api/contact`). |
| `npm start` | Serve the production build (after `npm run build`). |
| `npm run build:static` | Build the static export for InfinityFree into `out/` (stashes the API route, points URLs at freedev.app and the Vercel contact API, copies `.htaccess`, creates `projects/index.html` and `_next/static/.htaccess`). |
| `npm run lint` | ESLint over the whole repo. |
| `npm run typecheck` | TypeScript with `--noEmit`. |
| `npm run test` | Run the Vitest suite once. |
| `npm run test:watch` | Vitest in watch mode. |
| `npm run check` | Lint + type-check + tests. |
| `node scripts/build-assets.mjs` | Rebuild `portrait.webp`, `icon.png`, `apple-icon.png`, `og.png` and project WebP images from the portrait source and local mockup captures (see below). |

`STATIC_SITE_URL` and `STATIC_CONTACT_ENDPOINT` can override the defaults used by `build:static` if the hosts change.

---

## Project structure

```text
src/
  app/                  App Router pages, layout, API route, sitemap, robots, generated icon.png/apple-icon.png, 404, error
  components/
    home/               Home-page sections
    projects/           ProjectCard and ProjectsExplorer (filters)
    contact/            ContactForm (client component) and ContactFormSection (reads ?service=)
    about/              ProfileCard
    layout/             Header (with mobile menu), Footer, Logo, PageHero
    ui/                 Button, Badge, BrowserFrame, SectionHeading, ContactLinks, icons
  content/              All editable copy and data (see below)
  lib/                  contact-schema, email, rate-limit, projects, seo, structured-data, utils
  types/                Shared TypeScript types
public/
  images/projects/      Generated project screenshots (WebP)
  portrait.webp         Portrait used for logos, avatars and the contact card
  og.png                Social card (1200×630)
scripts/
  build-assets.mjs      Image pipeline (sharp)
  build-static.mjs      Static export for InfinityFree
  mockups/              HTML/CSS/SVG sources for the concept-project visuals and social card
    assets/portrait.png Source portrait (the LinkedIn profile photo)
deploy/
  infinityfree/.htaccess  Clean URLs, redirects, headers and 404 for the static host
tests/                  Vitest suites (94 tests)
```

### Editing content

Almost all copy lives in `src/content/`:

- `site.ts` — name, role, email, site URL, availability, navigation, social URLs (empty = hidden), default SEO copy.
- `projects.ts` — concept projects: slug, category, tagline, case-study sections, features, tech, screenshots, SEO, links. Featured projects are `featured: true` (first three are shown on the home page).
- `services.ts` — service catalogue and engagement steps.
- `skills.ts`, `process.ts`, `faqs.ts`, `form-options.ts` — supporting content and form choices.

To add a project, append an entry to `projects` in `src/content/projects.ts` and place its images in `public/images/projects/`. The `/projects` index, case-study route, sitemap and structured data pick it up automatically. Keep the "Concept project" status until real work replaces it.

---

## Contact API

`POST /api/contact` — JSON body:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "projectType": "Business website",
  "budget": "$1,500 – $5,000",
  "timeline": "2–4 weeks",
  "message": "…at least 20 characters…",
  "website": "",
  "startedAt": 1730000000000
}
```

| Status | Meaning |
| --- | --- |
| `200` | Email accepted by the provider (`{ ok: true, message }`). |
| `204` | `OPTIONS` preflight accepted (no body); CORS headers included. |
| `400` | Validation error (`fieldErrors` included when public fields fail) or timing trap triggered. |
| `403` | Origin not allowed. |
| `413` | Body larger than 20 KB. |
| `415` | Content-Type other than `application/json`. |
| `429` | Rate limit exceeded (`Retry-After` header set). |
| `502` | Provider failed to send. |
| `503` | Email provider env vars not configured. |

**CORS:** allowed origins are those whose host matches the request host (Vercel production/preview deployments and local dev) or the host of `NEXT_PUBLIC_SITE_URL` (`emteyajuddinmolla.freedev.app`). The exact `Origin` is echoed in `Access-Control-Allow-Origin` with `Vary: Origin`. `OPTIONS` advertises `POST, OPTIONS` and `Content-Type`, with `Access-Control-Max-Age: 86400`. Every other origin receives `403`.

The rate limiter is in-memory and per server instance. That is appropriate for a single-instance deployment; if you scale horizontally or deploy to multiple regions, swap `src/lib/rate-limit.ts` for a shared store (Redis/Upstash) or a platform-level rate limit.

---

## Testing & verification

```bash
npm run check         # lint + typecheck + 94 tests (6 files)
npm run build         # Vercel-style production build (15 static pages + /api/contact)
npm run build:static  # static export for InfinityFree (84 files in out/)
```

The test suite covers:

- `tests/contact-schema.test.ts` (25 tests) — validation rules, trimming/lowercasing, honeypot, error mapping, timing window boundaries.
- `tests/rate-limit.test.ts` (7 tests) — sliding window, retry delay, key isolation, reset.
- `tests/email.test.ts` (14 tests) — config detection, subject sanitising, email composition, Resend request/response handling and failure modes (mocked `fetch`).
- `tests/projects.test.ts` (14 tests) — content integrity, image files exist, filters, helpers, card projection.
- `tests/seo.test.ts` (9 tests) — metadata builders, canonical/OG/Twitter fields, JSON-LD output and "no fake socials" behaviour.
- `tests/contact-route.test.ts` (25 tests) — API route status codes, origin allowlist and CORS headers, preflight handling, size limits and rate limiting.

### Live verification performed (2026-12-21, updated 2026-12-22)

**Primary site — `https://emteyajuddinmolla.freedev.app` (InfinityFree static export, checked in Chrome):**

- `/`, `/about`, `/projects`, `/projects/ledgerly`, `/projects/aster-and-oak`, `/projects/marlow-studio`, `/projects/tempo`, `/services`, `/contact`, `/sitemap.xml`, `/robots.txt`, `/og.png`, `/icon.png`, `/portrait.webp` all return `200` and render correctly.
- Clean URLs and redirects: `/index.html` and `/index` → `/`; `/about.html` and `/about/` → `/about`; `/projects.html` and `/projects/` → `/projects`; `/projects/ledgerly.html` and `/projects/ledgerly/` → `/projects/ledgerly`. `http://emteyajuddinmolla.freedev.app/about` redirects to `https://emteyajuddinmolla.freedev.app/about`.
- `/projects` (page) and `/projects/ledgerly` (case study) both resolve correctly despite the `projects/` directory on disk (see `.htaccess` notes).
- Unknown paths return HTTP `404` with the custom "Page not found" page, including nested paths (`/about/extra`, `/projects/ledgerly/extra`), unknown slugs (`/projects/x`) and old school-site URLs (`/academics.html`, `/admin/`, `/index.php`, `/jamcheck-9f3c.php`, `/download.php`) — the previous site is gone.
- Headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security: max-age=63072000` (no `includeSubDomains`), no `X-Powered-By`; HTML `Cache-Control: public, max-age=0, must-revalidate`; `_next/static/*` has `max-age=31536000, immutable`.
- Client-side navigation via header links and project/service links works (RSC `.txt` payloads return `200`), `/contact?service=...` pre-selects the project type, and no console errors were recorded.
- `og:image`, canonical, sitemap and robots all use `https://emteyajuddinmolla.freedev.app`; the served `/og.png` has identical pixels/content to `public/og.png` (1200×630).
- **Portrait update (2026-12-22):** the LinkedIn profile photo is used site-wide — header and footer logo, home availability pill, the profile card on Home and About, the Contact "Direct contact" card, favicon (`icon.png`, 64×64), Apple touch icon (`apple-icon.png`, 180×180), the Open Graph card (`og.png`, 1200×630, rebuilt from `og.html`) and the Person JSON-LD `image`. Live checks in Chrome on `/`, `/about` and `/contact` confirmed every portrait renders (640×640 `/portrait.webp`), the head references `/icon.png` and `/apple-icon.png`, JSON-LD `image` is `https://emteyajuddinmolla.freedev.app/portrait.webp`, and `/portrait.webp`, `/icon.png`, `/apple-icon.png` and `/og.png` return `200`. Uploaded images were read back from FTP and matched the local pixels (the host re-encodes WebP/PNG).

**Contact API + mirror — `https://emteyaj-portfolio.vercel.app`:**

- Canonical, Open Graph and `robots.txt` point to `https://emteyajuddinmolla.freedev.app`; pages and assets mirror the primary site.
- Live CORS checks: preflight from `https://emteyajuddinmolla.freedev.app` → `204` with `Access-Control-Allow-Origin` echoed, `Access-Control-Allow-Methods: POST, OPTIONS`, `Access-Control-Allow-Headers: Content-Type`; same-origin preflight → `204`; `https://evil.example` preflight/post → `403`; invalid POST from the freedev.app origin → `400` with the CORS header.

**Contact form end to end from the static site:**

- Opened `https://emteyajuddinmolla.freedev.app/contact?service=full-stack-development`, confirmed "Full-stack web application" was pre-selected, filled the form with a clearly marked **TEST SUBMISSION**, and submitted.
- The browser sent `POST https://emteyaj-portfolio.vercel.app/api/contact` with `Origin: https://emteyajuddinmolla.freedev.app`; the response was `200` with `Access-Control-Allow-Origin: https://emteyajuddinmolla.freedev.app` and the UI showed the "Message sent" success state.
- The email arrived in `emteyajuddinmolla@gmail.com` from `Emteyaj Portfolio <onboarding@resend.dev>` with subject "New project inquiry from Emteyaj QA Test — Full-stack web application", the correct field values, and Reply-To set to the enquirer's address.

**Honest caveats:**

- `https://www.emteyajuddinmolla.freedev.app` shows a certificate-name error because the host's `*.freedev.app` certificate does not cover that two-label subdomain and InfinityFree free subdomains cannot install custom certificates. The `.htaccess` rule redirects `http://www...` to `https://emteyajuddinmolla.freedev.app` in one hop.
- Shell `curl` requests to the freedev.app web server fail from this network (the host/network returns empty replies to non-browser clients); live checks above were done in Chrome. FTP transfers can also drop occasionally, so uploads were verified by reading files back.
- InfinityFree appears to re-encode uploaded PNG/WebP images (e.g. `og.png` is stored as RGBA PNG, project WebP files are slightly re-compressed); served images were verified to have the same dimensions and pixels/visual content. Text assets (HTML, JS, CSS, TXT, XML) upload byte-for-byte, verified by hash.
- A rebuild generates a new Next.js build ID; HTML/TXT files and `_next/static/<buildId>/` manifests must be re-uploaded together, and the previous build's manifest directory removed.

---

## Project visuals pipeline

The concept-project screenshots, Open Graph card and icons are built from original, hand-built HTML/CSS/SVG mockups plus the portrait photo in `scripts/mockups/assets/portrait.png` (the LinkedIn profile photo) — no stock images or hotlinked assets. Sources live in `scripts/mockups/`.

To rebuild images after editing a mockup:

1. Serve the mockups locally: `python3 -m http.server 8787 --bind 127.0.0.1` from `scripts/mockups`.
2. Capture each page at **1440×900** (and `og.html` at **1200×630**) into `scripts/mockups/captures/` with the expected file names (e.g. `ledgerly-dashboard.png`, `og.png`). Captures are git-ignored.
3. Run `node scripts/build-assets.mjs` — it writes `public/portrait.webp`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/images/projects/*.webp` and `public/og.png`.

`sharp` is a dev dependency used only by this script. The `og.html` mockup shows `emteyajuddinmolla.freedev.app` in its footer, matching the live canonical origin.

---

## Deployment

### Current deployment

**Vercel (`emteyaj-portfolio`, team EMT `emt18`, Hobby plan)**

- Live URL / contact API: <https://emteyaj-portfolio.vercel.app>
- Repository: <https://github.com/emteyajuddinmolla/emteyaj-portfolio> (production branch `main`, auto-deploy through the Vercel GitHub App).
- Framework preset: **Next.js**, build command `npm run build`.
- Environment variables (Production + Preview): `NEXT_PUBLIC_SITE_URL=https://emteyajuddinmolla.freedev.app`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Values live in Vercel only; `.env.local` is git-ignored.
- Generated deployment URLs sit behind Vercel Deployment Protection; the production alias is public.

**InfinityFree (primary static site)**

- Account `if0_43492004`, domain `emteyajuddinmolla.freedev.app`, document root `htdocs`.
- FTP/SFTP host `ftpupload.net` (port 21 FTP); credentials are not stored in this repository.
- Contents: the files from `npm run build:static` → `out/` (84 files, ~3.9 MB), uploaded into `htdocs` including dotfiles (`.htaccess`, `_next/static/.htaccess`). `out/` is git-ignored and is **not** committed.
- The old Jibantala Al-Huda Mission school site that previously lived in `htdocs` was backed up outside the repository and replaced.

### Updating the static site

```bash
npm run build:static
```

Then upload the contents of `out/` to InfinityFree's `htdocs` with an FTP/SFTP client or the InfinityFree file manager:

1. Upload every file in `out/`, including hidden files (`.htaccess` and `_next/static/.htaccess`) and nested folders (`images/`, `projects/`, `_next/`).
2. If the build ID changed, upload the new `out/_next/static/<buildId>/` folder and delete the old `_next/static/<buildId>/` folder. (Next.js embeds the build ID in HTML and `.txt` RSC payloads; upload them together.)
3. If pages/projects were removed, delete the corresponding old `.html`/`.txt` files (and `projects/<slug>.html` / `.txt`) from `htdocs`.
4. Never upload `.env.local`, `.git`, or `node_modules`.
5. Re-verify `/`, `/projects`, a case study, `/contact`, a 404 path and a test contact submission.

### `.htaccess` notes (InfinityFree)

The rules live in `deploy/infinityfree/.htaccess` and are copied into `out/` by `scripts/build-static.mjs`:

- `www.*` → apex `https://...` in one hop, then non-HTTPS → HTTPS (both `301`).
- `/index.html` and `/index` → `/`; trailing slashes and `.html` suffixes redirect to clean URLs; the 404 page is excluded from `.html` stripping.
- `DirectorySlash Off` is required: the export puts case-study pages in a real `projects/` directory while the `/projects` page is `projects.html`, so without it the host redirects `/projects` → `/projects/` and returns 403. The build copies `projects.html` to `projects/index.html` and the `.htaccess` rewrites `/projects` to it internally.
- Clean-URL rewrites are split into one-segment top-level pages and one-segment `/projects/<slug>` rules. A catch-all rewrite caused LiteSpeed/Apache to return `500` for unknown nested paths like `/about/extra`; the split rules let those fall through to the 404 handler.
- `Options -MultiViews -Indexes` disables content negotiation surprises and directory listings.
- `ErrorDocument 404 /404.html` serves the exported Next.js 404 page with a real `404` status.
- Security headers use `Header always set`; HSTS is `max-age=63072000` without `includeSubDomains` (the `www` hostname is not covered by the host certificate).
- `out/_next/static/.htaccess` adds `Cache-Control: public, max-age=31536000, immutable` to hashed assets. The host also prepends/appends its own cache directives; the result still includes `max-age=31536000, immutable`.

### Deploying from scratch

1. Push this repository to GitHub.
2. **Vercel:** Add New → Project, import the repo, framework preset **Next.js**. Add `NEXT_PUBLIC_SITE_URL` (your final canonical URL), `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` for Production (and Preview), then deploy.
3. **Static host (e.g. InfinityFree):** create the site/domain, then run `STATIC_SITE_URL=https://your-domain STATIC_CONTACT_ENDPOINT=https://your-vercel-project.vercel.app/api/contact npm run build:static` and upload `out/` (including `.htaccess`) to `htdocs`. If the host is not Apache/LiteSpeed-compatible, port the redirect/cache/header rules to its equivalent.
4. If your canonical URL differs from the values in this repo, rebuild the static export with the new `STATIC_SITE_URL`, then update `NEXT_PUBLIC_SITE_URL` in Vercel and redeploy so canonicals, CORS and `robots.txt` line up.
5. SSL: InfinityFree free subdomains receive the host's system wildcard certificate automatically; on a custom domain use the host's free SSL tool. Remember `www` is only covered if your certificate includes it.
6. Verify after deploy: `/robots.txt`, `/sitemap.xml`, `/og.png`, clean URLs, redirects, a 404 path and a test contact submission from the static site (with a real verified Resend sender).

### Other hosts

- **Vercel alone** runs the full app (pages + contact API) with the same environment variables; if you later move to a host with full DNS control, point the domain at Vercel and set `NEXT_PUBLIC_SITE_URL` to it.
- Any Node.js host (Railway, Render, Fly.io, Netlify, a VPS with `npm run build && npm start` behind a reverse proxy) works for the full app.
- A static-only host can serve `out/` from `npm run build:static`, but contact-form delivery still needs a deployed instance of the Next.js API somewhere — set `NEXT_PUBLIC_CONTACT_ENDPOINT` (or `STATIC_CONTACT_ENDPOINT` at build time) to that URL and make sure its `NEXT_PUBLIC_SITE_URL` allows the static site's origin.

---

## Accessibility & performance notes

- Colour contrast targets WCAG AA for body text and controls; focus states are visible on all interactive elements.
- Scroll-reveal animations only run when `prefers-reduced-motion: no-preference` and when CSS scroll-driven animations are supported; content is fully visible otherwise.
- Fonts are self-hosted with `font-display: swap`; project images specify `sizes` and load lazily below the fold.
- No analytics, tracking pixels or third-party scripts are included.

---

## License

Personal portfolio content and copy © Emteyaj Uddin Molla. Code may be reused as a reference; replace all personal content, branding and images before publishing your own version.
