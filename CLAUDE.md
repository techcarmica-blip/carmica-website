# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # dev server on localhost:5173
npm run build      # production build → dist/
npm run lint       # ESLint across src/
npm run preview    # preview the dist/ build locally
```

There are no tests. Lint is the only automated check — run it after any change to `src/`.

## Architecture

**Stack:** React 19 + React Router 7 + Tailwind CSS 3 + Vite 8. Deployed on Vercel (Node 22). All routes rewrite to `index.html` via `vercel.json`.

### Two content systems coexist

**1. Hardcoded React pages** (`src/pages/`) — standard components for core site pages (Home, Plans, Services, Studio, FAQ, Contact, area pages, and the three standalone ad landing pages). Also includes a legacy `/blog/*` route (`src/pages/blog/`, data from `src/data/blog.js`) — do not add new posts here; use the JSON platform at `/articles/*` instead.

**2. JSON-driven platform** (`src/platform/`) — a runtime content engine that fetches JSON from `public/content/` and renders it without any React code changes. Used for `/articles/*` (blog) and `/lp/:slug` (landing pages). The flow is:
- `public/content/manifest.json` — registry for listing pages
- `public/content/blog/[slug].json` — rendered by `PlatformBlogPost` via `BlogPostRenderer`
- `public/content/landing/[slug].json` — rendered by `PlatformLandingPage` via `LandingPageRenderer`
- `src/platform/hooks/useContent.js` — fetches and in-memory caches JSON at runtime
- Full authoring spec in `AI-AGENT-GUIDE.md` at the project root

To publish new blog posts or landing pages, only write JSON + update `manifest.json`. Do not touch `src/platform/` components.

### Static data files

`src/data/` contains JS data modules that feed hardcoded pages — not the platform:
- `plans.js` — plan names, prices, features (used by Plans page and referenced in JSON landing pages for pricing consistency)
- `areas.js` — one object per area slug; drives the `/areas/:slug` route via `AreaPage.jsx`
- `faq.js`, `testimonials.js` — reused across multiple hardcoded pages

When adding a new service area, add it to `src/data/areas.js`. The route `/areas/:slug` is already dynamic — no new route needed.

### Service areas

**Current service areas:**
1. Kalyani Nagar (studio location)
2. Viman Nagar
3. Kharadi
4. Koregaon Park
5. Wagholi
6. Yerwada
7. Lohegaon
8. Dhanori
9. Pune (general coverage)

Each area has a location page at `/areas/{slug}` with:
- Tailored H1 and intro copy
- Distance/travel time from studio
- Service availability note
- WhatsApp CTA to book for that area

When adding a new area:
1. Add object to `src/data/areas.js` with: `slug`, `name`, `h1`, `intro`, `seoTitle`, `metaDescription`, `isStudioLocation` (bool), service details
2. Location page `/areas/{slug}` renders automatically via `AreaPage.jsx`
3. Add location keyword pages to content calendar (target: `[service] in [area] Pune`)

### Standalone ad landing pages

Three pages at `/lp/signature`, `/lp/signature-black`, and `/lp/ceramic-coating-pune` are **standalone** — no `<Navbar>` or `<Footer>`, registered as explicit routes in `App.jsx` **before** the `/lp/:slug` catch-all. The content spec for `/lp/ceramic-coating-pune` is in `carmica_signature_lp_content.md`.

### Single source of truth for business constants

**`src/constants/site.js`** — all contact details, URLs, plan names, and helper functions (`whatsappUrl()`, `telHref()`, `mailtoHref()`). Never hardcode phone numbers, addresses, or WhatsApp IDs elsewhere.

- `PHONE_DIGITS` — call number
- `WHATSAPP_DIGITS` — WhatsApp number (separate from call)
- `WHATSAPP_WA_ME_ID` — derived from `WHATSAPP_DIGITS`; used by `whatsappUrl()`

### WhatsApp CTAs

All WhatsApp buttons must be `<a>` tags with `href={whatsappUrl(message)}` — never JS-only buttons. The shared `WhatsAppButton` and `WhatsAppFloat` components in `src/components/ui/WhatsAppCTA.jsx` handle this for main pages. Landing pages define local `WaBtn`/`WhatsAppBtn` wrappers that also call `whatsappUrl()`.

### Design system

Tokens defined in both `tailwind.config.js` and `src/index.css`. Key classes: `btn-primary`, `btn-secondary`, `card`, `section-wrapper`, `section-padding`. Font stack: `font-display` (Cormorant Garamond), `font-body` (DM Sans), `font-mono` (Overpass Mono) — all loaded via Google Fonts in `index.css`.

### GTM

Google Tag Manager (`GTM-KSKNPBR5`) is installed in `index.html` — `<script>` in `<head>`, `<noscript>` iframe immediately after `<body>`. Do not add Google Ads conversion code directly to source; configure conversions inside GTM.

### SEO

`react-helmet-async` manages per-page `<head>` tags via the `SEOHead` component (`src/components/ui/SEOHead.jsx`). Ad landing pages set `<meta name="robots" content="noindex, nofollow">`.

---

## SEO Agent System

**Goal:** Rank carmica.in organically on Google within 5 months for Pune buyers.
**Price range:** ₹20,000 – ₹80,000. Premium segment.
**All output goes to `/output/` — never write directly to the live site.**

### The SEO Loop

When you say **"run seo"**, execute this sequence:

```
Audit → Keywords → Strategy → Fix Existing → Write New → Build Links → Track Weekly
  ↑                                                            ↓
  └─────────────────── Performance Tracker feeds back ────────┘
```

| Step | Command | Purpose | Output |
|------|---------|---------|--------|
| 1 | `/seo-audit` | Fix technical issues blocking Google | `output/audits/site-audit.json` |
| 2 | `/keyword-research` | Populate keyword database | `output/keywords.json` |
| 3 | `/content-strategy` | Build 5-month content calendar | `output/content-strategy/calendar.md` |
| 4 | `/on-page-optimizer <url>` | Fix existing pages before new content | `output/audits/[slug]-optimization.md` |
| 5 | `/content-writer [type] "[kw]"` | Write new pages per calendar | `output/content/[slug]-[type].md` |
| 6 | `/backlink-agent` | Find citation + link opportunities | `output/backlinks/` |
| 7 | `/performance-tracker` | Weekly rank check — identifies drops & wins | `output/rankings/week-N-report.json` |

**Feedback loop:** Performance Tracker results feed back to step 1. Rising keywords → add internal links. Falling keywords → re-run `/on-page-optimizer`. New keywords to target → add to calendar for next `/content-writer` run.

### Agents

| Agent | Command | Orchestrates |
|-------|---------|-------------|
| SEO Audit | `/seo-audit` | page-auditor, schema-injector |
| Keyword Research | `/keyword-research` | keyword-cluster, competitor-analyzer |
| Content Strategy | `/content-strategy` | topic-scorer, content-calendar |
| On-Page Optimizer | `/on-page-optimizer` | page-auditor, meta-generator, schema-injector |
| Content Writer | `/content-writer` | blog-writer, meta-generator, schema-injector |
| Backlink Agent | `/backlink-agent` | backlink-finder |
| Performance Tracker | `/performance-tracker` | rank-tracker |
| GSC Metrics | `/gsc-metrics` | GSC API directly |

### Skills (primitives)

| Skill | Command | Purpose |
|-------|---------|---------|
| keyword-cluster | `/keyword-cluster` | Group + score raw keywords by intent |
| topic-scorer | `/topic-scorer` | Score topics 0–10 before scheduling |
| meta-generator | `/meta-generator` | 3 title + 3 meta description variants |
| page-auditor | `/page-auditor` | Score page 0–100 across 9 criteria |
| schema-injector | `/schema-injector` | Generate JSON-LD script blocks |
| blog-writer | `/blog-writer` | Write complete blog post |
| competitor-analyzer | `/competitor-analyzer` | Extract competitor page gaps |
| backlink-finder | `/backlink-finder` | Find directories + outreach targets |
| rank-tracker | `/rank-tracker` | Parse rankings into insights |
| content-calendar | `/content-calendar` | Build 5-month publishing schedule |
| seo-optimizer | `/seo-optimizer` | Fix SEO directly in a React page file |

### Global rules

- Never guess keywords — verify via web search or `output/keywords.json`
- Never write content without a target keyword from `keywords.json`
- Every page must have: title tag, meta description, H1, schema markup
- Service pages always published before blog posts that reference them
- `SEOHead` appends `| Carmica` — do **not** include brand name in `meta.title` strings
- GSC credentials: `gsc-oauth-client.json` + `gsc-token.json` (gitignored — never commit)
- googleapis path for scripts: `/tmp/gsc-node-test/node_modules/googleapis/build/src/index.js`
