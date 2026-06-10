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
