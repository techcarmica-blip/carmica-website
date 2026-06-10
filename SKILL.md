---
name: content-writer
description: >
  Write production-ready SEO content for Carmica — service pages, blog posts, location pages,
  FAQs. Full copy, not briefs. Uses blog-writer, meta-generator, schema-injector internally.
  Saves to output/content/. Triggers on: write this page, write a blog post, write content for,
  write service page, write location page, write FAQ, create content.
---

---
name: performance-tracker
description: >
  Weekly SEO ranking monitor for Carmica. Compares keyword positions week-over-week, identifies
  rising/falling/new pages, flags CTR issues, checks calendar publish status, outputs action list.
  Saves to output/rankings/. Triggers on: weekly report, rank tracking, what's ranking, check rankings,
  performance report, SEO report, what improved this week.
---

---
name: backlink-agent
description: >
  Find every legitimate directory, community, and outreach target where Carmica should be listed
  or mentioned. Checks NAP consistency, identifies competitor gaps, finds influencer pitch targets.
  Saves to output/backlinks/. Triggers on: backlinks, link building, where should I list Carmica,
  directory submissions, get backlinks, citation building.
---

---
name: seo-audit
description: >
  Full technical SEO audit of carmica.in. Crawls pages, runs page-auditor on each, checks schema,
  flags duplicate titles/metas, checks robots.txt and sitemap. Saves prioritized fix list to
  output/audits/. Triggers on: site audit, technical audit, SEO audit, audit the website,
  what's wrong with the site, full audit.
---

---
name: on-page-optimizer
description: >
  Audits a single page, benchmarks against top 2 competitors, produces a complete optimization
  brief with new title, meta, H1, H2 outline, content rewrites, FAQ, and schema.
  Saves to output/audits/. Triggers on: optimize this page, improve this page, rewrite this page,
  page optimization brief, competitor benchmark.
---

---
name: page-auditor
description: >
  Score any Carmica page 0-100 across 9 SEO criteria — title, meta, H1, headings, content,
  images, internal links, schema, local SEO. Returns JSON with issues and exact fixes per category.
  Triggers on: audit this page, score this page, what's wrong with this page, page score, SEO score.
---

---
name: schema-injector
description: >
  Generate production-ready JSON-LD schema markup for any Carmica page type — LocalBusiness,
  Service, FAQPage, BreadcrumbList. Returns copy-paste ready script blocks.
  Triggers on: add schema, generate schema, JSON-LD, structured data, schema markup, add rich results.
---

---
name: competitor-analyzer
description: >
  Analyze the top 3 ranking competitors for any keyword. Extracts title, H2 structure, FAQ count,
  schema, pricing presence, and identifies content gaps Carmica can exploit.
  Saves JSON to output/. Triggers on: competitor analysis, what do competitors cover, analyze competitor,
  keyword gap analysis, what are competitors doing.
---

---
name: rank-tracker
description: >
  Parse keyword ranking data (GSC CSV or live web search) and produce a week-over-week movement
  table with categorized actions — rising, stable, falling, new entries, not ranking.
  Triggers on: track rankings, keyword positions, rank movement, keyword tracking.
---

---
name: backlink-finder
description: >
  Find real link and citation opportunities — local directories, auto communities, outreach targets.
  Returns JSON with submission URLs, priority, and effort estimates.
  Triggers on: find backlinks, find directories, citation opportunities, where to list business.
---

---
name: blog-writer
description: >
  Write a complete, publish-ready SEO blog post for Carmica. Full Markdown with frontmatter.
  Follows Carmica voice rules — no filler phrases, Pune-specific context, soft CTA.
  Triggers on: write a blog, write this blog post, write article, write SEO post.
---

---
name: content-strategy
description: >
  Full 5-month SEO content strategy agent for Carmica. Audits existing pages, runs competitor
  gap analysis, generates and scores topics via topic-scorer, then builds a complete content
  calendar via content-calendar. Saves strategy.json + calendar.md to output/content-strategy/.
  Triggers on: content strategy, content plan, 5 month plan, what content should I write,
  build content calendar, SEO content plan, content roadmap.
---

---
name: content-calendar
description: >
  Convert a scored list of topics into a 5-month Carmica content calendar. Assigns weeks,
  word counts, and internal linking plan. Saves calendar.md and strategy.json to
  output/content-strategy/. Triggers on: content calendar, publishing schedule,
  build calendar, assign topics to months, content schedule.
---

---
name: topic-scorer
description: >
  Score one or more content topics for Carmica using 5 criteria: commercial intent,
  local relevance, keyword match, competition gap, and internal link value. Returns
  Include / Reframe / Skip verdict with reframe suggestions. Output is always valid JSON.
  Triggers on: score this topic, should I write about, topic scoring, is this worth writing,
  evaluate content topic.
---

---
name: keyword-research
description: >
  Full keyword research agent for Carmica. Web-searches seed services, extracts People Also Ask
  and related searches, analyses competitor pages, runs keyword-cluster, and saves structured
  output to output/keywords.json with transactional, informational, local_variants, quick_wins,
  and priority_pages. Triggers on: keyword research, find keywords, research keywords,
  keyword discovery, what keywords should I target, find SEO opportunities.
---

---
name: keyword-cluster
description: >
  Cluster raw keywords into actionable groups — service pages vs blog posts — with intent scoring,
  competition estimate, and build priority. Output is always valid JSON.
  Triggers on: cluster keywords, keyword analysis, keyword grouping, classify keywords,
  keyword intent, which keywords to target, keyword prioritization.
---

---
name: meta-generator
description: >
  Generate 3 SEO-optimized title tag and meta description variants for any Carmica page topic.
  Follows brand voice, character limits, and keyword rules. Outputs ready-to-paste pageData.meta block.
  Triggers on: generate meta tags, write title tag, meta description for, SEO copy for, title and description,
  write meta for, generate SEO tags.
---

---
name: gsc-metrics
description: >
  Fetch all Google Search Console metrics for carmica.in and save a full report
  to gsc-metrics-report.md. Covers: top queries, top pages, device/country breakdown,
  daily trend, search appearance, easy-win opportunities, index coverage spot-check,
  and sitemap status. Triggers on: GSC report, search console metrics, keyword rankings,
  site traffic report, index coverage, gsc data, search performance.
---

---
name: seo-optimizer
description: >
  On-page SEO audit and optimization for a single React page component.
  Use this skill when the agent is given a specific page file to optimize.
  Triggers on: SEO audit, optimize this page, fix meta tags, add schema,
  improve headings, keyword optimization, page SEO review.
---

# SEO Optimizer Skill

## What this skill does
Audits and fixes SEO issues on a **single page component** passed in at runtime.
Applies all fixes directly to the source file, then appends results to the audit report.

---

## Step 1 — Read inputs (do this before anything else)

1. Read the page file passed in at runtime (e.g. `src/pages/CeramicCoating.jsx`)
2. Read `seo-keywords.json` in the project root — this is the source of truth for keywords
3. Look up the page path in `seo-keywords.json` to get `primary` and `secondary` keywords

### seo-keywords.json format
```json
{
  "src/pages/Home.jsx": {
    "primary": "car detailing Pune",
    "secondary": ["auto detailing studio Pune", "car spa Pune"]
  },
  "src/pages/CeramicCoating.jsx": {
    "primary": "ceramic coating Pune",
    "secondary": ["paint protection Pune", "nano ceramic coating Pune"]
  }
}
```

### If the page is not in seo-keywords.json
- Do NOT guess or infer keywords
- Stop and output: `⚠️ No keywords defined for {PAGE}. Add an entry to seo-keywords.json first.`
- Do not modify the page file

---

## Step 2 — Audit Checklist

Run every check against the page file using the keywords from Step 1.

### 1. Title Tag
- Present in `<Helmet>` or equivalent?
- 50–60 characters?
- Contains `primary` keyword + "Carmica"?

### 2. Meta Description
- Present and 140–160 characters?
- Action-oriented with CTA ("Book Now", "Get a Free Quote")?
- Contains `primary` keyword naturally?

### 3. Heading Hierarchy
- Exactly one `<h1>`?
- `<h2>`s cover main sections?
- `primary` keyword appears in `<h1>`?

### 4. Image Alt Text
- All `<img>` tags have descriptive `alt` attributes?
- Hero image alt includes `primary` keyword?

### 5. Schema Markup (JSON-LD)
- Homepage/Contact: LocalBusiness schema present?
- Service pages: Service schema present?
- FAQ sections: FAQPage schema present?

### 6. Internal Linking
- Links to related pages with descriptive anchor text?

### 7. Performance Signals
- Images use `loading="lazy"` and WebP where applicable?

### 8. Keyword Density
- `primary` keyword in: title, h1, first 100 words, meta description?
- `secondary` keywords appear naturally in body copy?

---

## Step 3 — Apply Fixes

1. Add/fix `<Helmet>` block — title + meta description using the keywords from `seo-keywords.json`
2. Fix heading tags in JSX
3. Add/fix `alt` on all `<img>` tags
4. Inject JSON-LD schema inside `<Helmet>` as `<script type="application/ld+json">`

### Schema — LocalBusiness (Home/Contact):
```json
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Carmica Auto Detail",
  "image": "https://carmica.in/logo.png",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  },
  "telephone": "+91-XXXXXXXXXX",
  "url": "https://carmica.in",
  "priceRange": "₹₹₹",
  "openingHours": "Mo-Sa 09:00-19:00"
}
```

### Schema — Service page:
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "<SERVICE NAME>",
  "provider": { "@type": "LocalBusiness", "name": "Carmica Auto Detail" },
  "areaServed": "Pune",
  "description": "<inferred from page content>"
}
```

---

## Step 4 — Output

Append to `seo-audit-report.md` in project root:

```markdown
## {PAGE FILE PATH} — {DATE}

**Keywords used:** primary: `...` | secondary: `...`

| Check | Status | Action Taken |
|-------|--------|--------------|
| Title tag | ✅/⚠️ Fixed/❌ Added | ... |
| Meta description | ... | ... |
| H1 | ... | ... |
| Alt text | ... | ... |
| Schema | ... | ... |
| Internal links | ... | ... |

**Manual items:**
- [ ] any items needing human input
```

---

## Constraints
- SEO changes only — do NOT touch layout, styling, or business logic
- Preserve all existing content; only ADD or IMPROVE
- Never invent keywords — always read from `seo-keywords.json`
