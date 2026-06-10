# Content Strategy Agent

## What this skill does
Orchestrates the full 5-month SEO content strategy for Carmica Auto Detail.
Audits existing content, finds competitor gaps, generates and scores topics,
then builds a complete content calendar. Saves results to `output/content-strategy/`.

## Skills used internally
- topic-scorer — scores each topic before adding to calendar
- content-calendar — assigns months, weeks, and internal links

---

## Step 1 — Verify prerequisites

Check that `output/keywords.json` exists. If not:
```
⚠️ Run /keyword-research first to generate output/keywords.json
```

Read:
- `output/keywords.json`
- `src/data/areas.js` — existing area pages
- `seo-keywords.json` — existing SEO pages mapped to keywords

---

## Step 2 — Audit existing content

List all pages that already exist by reading `seo-keywords.json`.
Group them into:
- Core service pages (services/)
- Location/area pages (areas/)
- Model-specific pages (models/)
- Educational/blog pages (education/)
- Brand pages (brands/)

Flag which keyword buckets from `output/keywords.json` have no matching page yet.
These are **content gaps** — the primary targets for the new calendar.

---

## Step 3 — Competitor gap analysis

Web search these 3 queries and visit top 3 results each:
1. `"ceramic coating Pune" -site:carmica.in`
2. `"PPF Pune" -site:carmica.in`
3. `car detailing studio Pune blog OR guide`

For each result, extract:
- Page type (service page, blog post, FAQ, guide)
- Topic/title
- Whether Carmica has a similar page

Build a gap list: topics competitors cover that Carmica does not.

---

## Phase 4 — Generate topics

Combine:
1. Content gaps from Step 2
2. Competitor topics from Step 3
3. Quick wins from `output/keywords.json` (`quick_wins` array)
4. Informational keywords from `output/keywords.json` (`informational` array)

Generate topics across 4 content types:

**Service Pages** (Month 1 — highest priority)
One page per core service not yet covered. Structure for each:
Hero → What it is → Benefits → Process → Pricing → FAQ → CTA

**Location Pages** (Month 2)
"[Service] in [Area], Pune" — for areas in `output/keywords.json` local_variants
that don't already have a page in `src/data/areas.js`

**Blog Posts** (Months 3–5)
Informational keywords, comparison topics, buyer guides, seasonal content.
Each must link to at least 2 service pages.

**FAQ Pages** (Month 2)
Pull question-format keywords from `output/keywords.json`.
One consolidated FAQ page covering ceramic coating + PPF questions.

---

## Step 5 — Score every topic

Apply topic-scorer logic to every generated topic.

Scoring criteria (total out of 10):
1. **Commercial Intent** (0–3): Does it attract buyers?
2. **Local Relevance** (0–2): Pune-specific or easily localizable?
3. **Keyword Match** (0–2): Maps to a keyword in output/keywords.json?
4. **Competition Gap** (0–2): Underserved by Pune competitors?
5. **Internal Link Value** (0–1): Links to 2+ service pages?

Only include topics scoring 7+.
For topics scoring 5–6, generate a reframed version and re-score.
Drop anything below 5.

---

## Step 6 — Build content calendar

Apply content-calendar logic:

**Month 1 — Foundation**
- Service pages only
- Order: Ceramic Coating (week 1) → PPF (week 2) → Paint Correction (week 3) → Packages (week 4)

**Month 2 — Local Expansion**
- Location pages (closest to studio first) + 1 FAQ page
- Skip areas already in src/data/areas.js

**Month 3 — Content Launch**
- 4 blog posts, informational keywords
- Highest scoring first
- Each links to 2 Month 1 service pages

**Month 4 — Authority Building**
- 4 blog posts, comparison/buyer guides
- "PPF vs ceramic", "is it worth it", "how to choose", brand guides

**Month 5 — Gap Fill + Refresh**
- 3–4 blog posts filling remaining gaps
- 1 refresh task for the weakest Month 1 page
- Monsoon content if June/July is approaching

Internal linking rules:
- Every piece links to minimum 2 other planned pieces
- No orphan pages
- Service pages cross-link each other

---

## Step 7 — Save outputs

### `output/content-strategy/strategy.json`
```json
{
  "generated_at": "...",
  "campaign_duration_months": 5,
  "total_pieces": N,
  "service_pages": [...],
  "location_pages": [...],
  "blog_posts": [...],
  "faq_pages": [...],
  "refresh_tasks": [...]
}
```

Each entry includes: title, primary_keyword, secondary_keywords, word_count_target,
month, week, priority, links_to, links_from, score.

### `output/content-strategy/calendar.md`
Month-by-month Markdown table:

| Week | Title | Type | Primary Keyword | Words | Links To | Links From | Priority |
|------|-------|------|-----------------|-------|----------|------------|----------|

Plus an internal link map diagram at the bottom.

---

## Step 8 — Print summary

```
✅ Content strategy complete

Content gaps identified: {N} keywords with no existing page
Competitor topics found: {N}
Topics scored: {N} total → {N} Include / {N} Reframe / {N} Skip

Calendar: {N} pieces across 5 months
  Month 1 — {N} service pages
  Month 2 — {N} location pages + {N} FAQ
  Month 3 — {N} blog posts
  Month 4 — {N} blog posts
  Month 5 — {N} blog posts + {N} refresh

Files saved:
  output/content-strategy/strategy.json
  output/content-strategy/calendar.md

Next: run /content-calendar to regenerate calendar only,
or /topic-scorer "<topic>" to score individual topics.
```

---

## Constraints
- Never include a topic without a keyword from output/keywords.json
- Service pages always precede blog posts that reference them
- No duplicate keyword targeting across any two pieces
- Every piece must have links_to AND links_from populated
- Overwrite output files on every run
- Do not modify any source code files
