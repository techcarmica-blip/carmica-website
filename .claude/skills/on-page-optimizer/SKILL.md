# On-Page Optimizer Agent

## What this skill does
Takes any existing Carmica page, audits it, benchmarks against top competitors,
and produces a complete optimization brief — new title, meta, H1 outline, content
rewrites, FAQ section, and schema. Saves to `output/audits/[slug]-optimization.md`.

## Skills used internally
- page-auditor
- meta-generator
- schema-injector

---

## Step 1 — Parse input

Requires:
- Page URL or file path (required)
- Target keyword (check `output/keywords.json` if not given)
- Secondary keywords (optional — suggest from keywords.json if not given)

---

## Step 2 — Audit current page

Web fetch the page URL (or read the file). Run page-auditor logic:
- Score all 9 categories (title, meta, H1, headings, content, images, links, schema, local SEO)
- Document every issue found with its exact fix

---

## Step 3 — Keyword deduplication check

Read `output/keywords.json`. Confirm the target keyword is assigned to this page only.
If duplicate targeting found across pages, flag it before proceeding.

---

## Step 4 — Competitor benchmark

Web search the target keyword. Web fetch the top 2 organic results (skip ads, skip directories).
For each competitor page note:
- Word count estimate
- H2 structure (list all headings)
- FAQ section presence + count
- Schema types used
- Pricing section presence

Carmica's page must match or exceed the best competitor on every dimension.

---

## Step 5 — Produce optimization brief

Generate all of the following:

**Title Tag** (via meta-generator logic)
- 40–50 chars (SEOHead appends `| Carmica`)
- Primary keyword near the front

**Meta Description** (via meta-generator logic)
- 140–160 chars
- Primary keyword + CTA

**H1**
- Exactly one, contains primary keyword
- Not identical to title tag

**H2 Outline**
- Minimum 5 H2s for service pages, 4 for blog posts
- Each H2 targets a secondary keyword or a PAA question

**Body Content Rewrites**
- Identify any section under 150 words → rewrite it
- Add local Pune context where missing (monsoon, dust, hard water, highway driving)
- Ensure primary keyword in first 100 words
- Target keyword density 1–2%
- Add 2–3 internal links with descriptive anchor text

**FAQ Section**
- Minimum 5 Q&As for service pages
- Pull questions from People Also Ask for the target keyword
- Each answer 50–100 words

**Schema Markup** (via schema-injector logic)
- Service schema for service pages
- FAQPage schema if FAQ section added
- LocalBusiness schema if homepage or contact page

---

## Step 6 — Save output

Save to `output/audits/[page-slug]-optimization.md`:

```markdown
# [Page Name] Optimization Brief
**Page:** [URL]
**Target Keyword:** [keyword]
**Audit Score:** [N]/100 → Estimated after fixes: [N]/100

## Issues Found
[list from page-auditor with severity]

## New Title Tag
[title — N chars]

## New Meta Description
[description — N chars]

## New H1
[h1]

## H2 Outline
[full outline with secondary keyword notes]

## Content Rewrites
[section by section with new copy]

## FAQ Section
[Q&A pairs]

## Schema to Add
[JSON-LD script blocks]

## Internal Links to Add
[anchor text → target URL]
```

Print summary to user:
```
✅ Optimization brief saved to output/audits/[slug]-optimization.md
Audit score: [N]/100 → Estimated after fixes: [N]/100
Issues found: [N] ([critical] critical, [high] high, [medium] medium)
```

---

## Constraints
- Output a complete brief — not vague suggestions
- Every fix must be specific and actionable
- Do not modify source files — brief only
- Competitor benchmark is required before writing the H2 outline
