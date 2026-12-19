# Emteyaj Uddin Molla — Portfolio

Personal portfolio and project case-study site for **Emteyaj Uddin Molla**, a freelance full-stack web developer. Built with Next.js (App Router), TypeScript, Tailwind CSS and a server-side contact API.

The site is light-first and typography-led: warm paper backgrounds, charcoal type, a restrained indigo accent, generous whitespace and subtle motion. All sample projects are clearly labelled **concept projects** — the site makes no claims of client work, testimonials or metrics.

---

## Status & before-launch checklist

The site is **live in production** at [https://emteyaj-portfolio.vercel.app](https://emteyaj-portfolio.vercel.app). The source lives at [github.com/emteyajuddinmolla/emteyaj-portfolio](https://github.com/emteyajuddinmolla/emteyaj-portfolio) and is connected to the Vercel project `emteyaj-portfolio` (team EMT), so pushes to `main` deploy automatically.

The app was verified locally with lint, type-check, unit/route tests (89 tests) and a production build, and the live deployment was verified end to end (routes, 404, metadata, sitemap, robots.txt, social image, security headers and a real contact-form email delivery).

| Item | Current state | What to do |
| --- | --- | --- |
| Email delivery | Configured in Vercel (Production + Preview) with Resend; a live test enquiry was delivered to `emteyajuddinmolla@gmail.com`. The sender is Resend's shared test address `onboarding@resend.dev`. | Works today because enquiries are delivered to the Resend account owner's inbox. For a branded sender and best deliverability, verify a domain in Resend, update `CONTACT_FROM_EMAIL` in Vercel and redeploy. See [Contact form email setup](#contact-form-email-setup-resend). |
| GitHub / LinkedIn | Set in `src/content/site.ts` → `socials`. | Links and `sameAs` structured data appear automatically. |
| Site URL | `NEXT_PUBLIC_SITE_URL=https://emteyaj-portfolio.vercel.app` in Vercel (Production + Preview), and the same value is the in-code fallback. | If you attach a custom domain, update `NEXT_PUBLIC_SITE_URL` in Vercel and redeploy so canonicals, sitemap and `robots.txt` use it. **Do not use `emteyajuddinmolla.freedev.app`** — that subdomain currently serves an unrelated site. |
| Project images | Original concept mockups (HTML/CSS/SVG rendered locally) | Replace with real screenshots when real projects are added. |
| Definition of "available" | `siteConfig.availability` is `true` | Set to `false` (or edit the label) if you're not taking new work. |

---

## Features

- **Pages**
  - `/` — hero, services overview, 3 featured concept projects, skills, about preview, 7-step process, "What you can expect", FAQ, final CTA.
  - `/projects` — filterable project index (category filters with live count and `aria-pressed` state).
  - `/projects/[slug]` — reusable case-study layout (overview, brief, approach, role, implementation, features, screenshots, tech, previous/next navigation) generated from `src/content/projects.ts`.
  - `/services` — six service offerings, engagement process and CTA.
  - `/about` — bio, approach, skills, profile card and contact links.
  - `/contact` — contact details, "what happens next" and validated inquiry form; pre-selects a project type when linked from a service (`/contact?service=slug`).
  - Custom 404 and error boundary.
- **Contact form** — client + server validation (Zod), loading/success/error states, honest failure messaging, accessibility-wired inline errors.
- **Spam & abuse protection** — honeypot field, timing trap (3 s minimum fill time, 24 h expiry), same-origin check, 20 KB body cap, per-IP in-memory rate limit (5 submissions / 10 minutes), no secrets in the client.
- **Email delivery** — Resend HTTP API via `fetch` (no SDK dependency), plain-text email, reply-to set to the enquirer, header-injection-safe subject.
- **SEO** — unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, JSON-LD (`Person` + `WebSite` site-wide, `CreativeWork` for case studies, `FAQPage` for the FAQ), honest "concept project" labels.
- **Accessibility** — semantic landmarks, skip link, labelled form controls, visible focus styles, keyboard-accessible mobile menu (focus trap, Escape to close, focus restore, scroll lock), `prefers-reduced-motion` support, descriptive alt text.
- **Security headers** — `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`; `X-Powered-By` disabled.
- **Performance** — static pages where possible, self-hosted variable fonts (no external font requests), `next/image` with AVIF/WebP, no animation library, minimal client JavaScript.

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
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public origin used for canonical URLs, Open Graph, sitemap and `robots.txt`. No trailing slash. Falls back to `https://emteyaj-portfolio.vercel.app`. |
| `RESEND_API_KEY` | For contact form | API key from Resend. Server-side only. |
| `CONTACT_TO_EMAIL` | For contact form | Inbox that receives enquiries. |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender, e.g. `Emteyaj Portfolio <hello@yourdomain.com>`. Server-side only. |

`.env.example` documents the same variables. Never commit `.env.local` or real keys.

### Contact form email setup (Resend)

1. Create a free account at [resend.com](https://resend.com) and an API key at **API Keys → Create API Key**. Put it in `RESEND_API_KEY`.
2. Verify a sending domain at **Domains → Add Domain** and add the DNS records Resend shows (SPF/DKIM). Delivery from an unverified or arbitrary `from` address will fail in production.
3. Set `CONTACT_FROM_EMAIL` to an address on that verified domain (for example `Emteyaj Portfolio <hello@yourdomain.com>`) and `CONTACT_TO_EMAIL` to where you want enquiries delivered.
4. Restart the dev/production server. The "heads up" notice on `/contact` disappears once all three variables are present.

The API returns a `502` if Resend rejects the request and `503` if credentials are missing, so the form never reports a false success. Only the API status is logged server-side; submissions aren't persisted.

> **Production note:** the live deployment sends from Resend's shared test sender `onboarding@resend.dev` to the account owner (`emteyajuddinmolla@gmail.com`). Resend allows this without domain verification because the recipient is the account owner, and `Reply-To` is set to the enquirer so replying goes straight back to them. It is fine for receiving enquiries today; verify a domain and switch `CONTACT_FROM_EMAIL` to a branded address for better deliverability. Delivery through the test sender can take a few minutes.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Production build. |
| `npm start` | Serve the production build (after `npm run build`). |
| `npm run lint` | ESLint over the whole repo. |
| `npm run typecheck` | TypeScript with `--noEmit`. |
| `npm run test` | Run the Vitest suite once. |
| `npm run test:watch` | Vitest in watch mode. |
| `npm run check` | Lint + type-check + tests. |
| `node scripts/build-assets.mjs` | Rebuild `og.png`, `apple-icon.png` and project WebP images from local mockup captures (see below). |

---

## Project structure

```text
src/
  app/                  App Router pages, layout, API route, sitemap, robots, icon, 404, error
  components/
    home/               Home-page sections
    projects/           ProjectCard and ProjectsExplorer (filters)
    contact/            ContactForm (client component)
    about/              ProfileCard
    layout/             Header (with mobile menu), Footer, Logo, PageHero
    ui/                 Button, Badge, BrowserFrame, SectionHeading, ContactLinks, icons
  content/              All editable copy and data (see below)
  lib/                  contact-schema, email, rate-limit, projects, seo, structured-data, utils
  types/                Shared TypeScript types
public/
  images/projects/      Generated project screenshots (WebP)
  og.png, apple-icon.png  Social card and touch icon
scripts/
  build-assets.mjs      Image pipeline (sharp)
  mockups/              HTML/CSS/SVG sources for the concept-project visuals
tests/                  Vitest suites (89 tests)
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
| `400` | Validation error (`fieldErrors` included when public fields fail) or timing trap triggered. |
| `403` | Cross-origin request blocked. |
| `413` | Body larger than 20 KB. |
| `415` | Content-Type other than `application/json`. |
| `429` | Rate limit exceeded (`Retry-After` header set). |
| `502` | Provider failed to send. |
| `503` | Email provider env vars not configured. |

The rate limiter is in-memory and per server instance. That is appropriate for a single-instance deployment; if you scale horizontally or deploy to multiple regions, swap `src/lib/rate-limit.ts` for a shared store (Redis/Upstash) or a platform-level rate limit.

---

## Testing & verification

```bash
npm run check    # lint + typecheck + 89 tests
npm run build
npm start        # verify the production build
```

The test suite covers:

- `tests/contact-schema.test.ts` — validation rules, trimming/lowercasing, honeypot, error mapping, timing window boundaries.
- `tests/rate-limit.test.ts` — sliding window, retry delay, key isolation, reset.
- `tests/email.test.ts` — config detection, subject sanitising, email composition, Resend request/response handling and failure modes (mocked `fetch`).
- `tests/projects.test.ts` — content integrity, image files exist, filters, helpers, card projection.
- `tests/seo.test.ts` — metadata builders, canonical/OG/Twitter fields, JSON-LD output and "no fake socials" behaviour.
- `tests/contact-route.test.ts` — the API route end to end across all status codes, origin checks, size limits and rate limiting.

Manual/end-to-end checks performed:

- **Local production build (Firefox):** every route returns `200`, unknown paths return `404`, metadata and JSON-LD present, project filters work, mobile menu is keyboard-trapped and closes on Escape, no horizontal overflow at 390 px, contact form validation and honest `503` state work, and no console errors occur.
- **Live deployment (`https://emteyaj-portfolio.vercel.app`):** `/`, `/projects`, all four `/projects/[slug]` pages, `/services`, `/about`, `/contact`, `/sitemap.xml`, `/robots.txt` and `/og.png` return `200`; unknown paths return `404`; canonical, Open Graph and sitemap URLs use the live domain; `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` headers are present; a cross-origin API request is rejected with `403`; a real contact submission returned `200`, showed **Delivered** in Resend and arrived in the `emteyajuddinmolla@gmail.com` inbox (with `Reply-To` set to the enquirer).

---

## Project visuals pipeline

The concept-project screenshots and Open Graph image are original, hand-built HTML/CSS/SVG mockups — no stock photos or external assets. Sources live in `scripts/mockups/`.

To rebuild images after editing a mockup:

1. Serve the mockups locally: `python3 -m http.server 8787 --bind 127.0.0.1` from `scripts/mockups`.
2. Capture each page at **1440×900** (and `og.html` at **1200×630**) into `scripts/mockups/captures/` with the expected file names (e.g. `ledgerly-dashboard.png`, `og.png`). Captures are git-ignored.
3. Run `node scripts/build-assets.mjs` — it writes `public/images/projects/*.webp`, `public/og.png` and `public/apple-icon.png`.

`sharp` is a dev dependency used only by this script.

---

## Deployment

The app needs a Node.js host because `/api/contact` is a server route and `/contact` is rendered dynamically.

### Current deployment (Vercel)

- **Live URL:** <https://emteyaj-portfolio.vercel.app>
- **Repository:** <https://github.com/emteyajuddinmolla/emteyaj-portfolio> (production branch `main`)
- **Vercel project:** `emteyaj-portfolio` in team EMT (`emt18`, Hobby plan), framework preset **Next.js**. The GitHub repository is connected through the Vercel GitHub App, so every push to `main` creates a production deployment.
- **Environment variables (Production + Preview):** `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Values live in Vercel only; `.env.local` is git-ignored.
- **No custom domain is attached yet.** `emteyajuddinmolla.freedev.app` is served by an unrelated site, so the Vercel URL is the canonical origin. Generated deployment URLs sit behind Vercel Deployment Protection; the production alias is public.

### Deploying from scratch

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), **Add New → Project** and import the repo. Confirm the framework preset is **Next.js** (build command `npm run build`; output is handled automatically).
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) for Production (and Preview if desired), with `NEXT_PUBLIC_SITE_URL` set to the production URL.
4. Deploy. If you change the URL later, update `NEXT_PUBLIC_SITE_URL` and redeploy so canonicals, sitemap and `robots.txt` match.
5. **Custom domain & HTTPS:** Vercel → Project → Settings → Domains → add your domain and follow the DNS records shown (`A` record `76.76.21.21` for an apex domain, or `CNAME` to `cname.vercel-dns.com` for `www` — confirm current values in Vercel's UI). Vercel issues and renews the TLS certificate automatically. If DNS is managed elsewhere (including a free hosting panel), change only the DNS records there; no web hosting migration is needed.
6. Verify after deploy: `/robots.txt`, `/sitemap.xml`, `/og.png`, a 404 path, and a test contact submission (with a real verified Resend sender).

### Other hosts

- Any Node.js host (Railway, Render, Fly.io, Netlify, a VPS with `npm run build && npm start` behind a reverse proxy) works. Configure the same environment variables.
- **PHP-only shared hosting (e.g. InfinityFree) cannot run this Next.js app** — it does not execute Node.js server routes. You can still use such a provider for domain/DNS management and point the domain to a Node host like Vercel, or convert the project to a static export and host the form elsewhere, but that changes the architecture and is not set up here.

---

## Accessibility & performance notes

- Colour contrast targets WCAG AA for body text and controls; focus states are visible on all interactive elements.
- Scroll-reveal animations only run when `prefers-reduced-motion: no-preference` and when CSS scroll-driven animations are supported; content is fully visible otherwise.
- Fonts are self-hosted with `font-display: swap`; project images specify `sizes` and load lazily below the fold.
- No analytics, tracking pixels or third-party scripts are included.

---

## License

Personal portfolio content and copy © Emteyaj Uddin Molla. Code may be reused as a reference; replace all personal content, branding and images before publishing your own version.
