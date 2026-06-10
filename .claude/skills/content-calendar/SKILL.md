# Content Calendar Skill

## What this skill does
Converts a scored list of content topics into a structured 5-month publishing calendar
for Carmica Auto Detail's SEO campaign. Saves output to `output/content-strategy/calendar.md`
and `output/content-strategy/strategy.json`.

---

## Step 1 — Parse input

The argument is either:
- A comma-separated list of topics (already scored or unscored)
- A path to a JSON file containing scored topics from topic-scorer

Example:
```
/content-calendar output/content-strategy/strategy.json
/content-calendar "ceramic coating Baner Pune", "PPF vs ceramic coating Pune"
```

If no argument is given, check if `output/content-strategy/strategy.json` exists and use it.
If neither exists, stop and output:
```
⚠️ No topics provided. Run /content-strategy first, or pass topics directly.
```

---

## Step 2 — Read context

Read these files before building the calendar:
1. `output/keywords.json` — for keyword matching
2. `output/content-strategy/strategy.json` — if it exists, use as the topic source
3. `src/data/areas.js` — to know which area pages already exist

---

## Step 3 — Filter topics

Only include topics with score ≥ 7 (from topic-scorer verdict "Include").
If topics are unscored, run topic-scorer logic inline and filter.

---

## Step 4 — Assign months using calendar logic

### Month 1 — Foundation (Weeks 1–4)
- Service pages only. No blogs yet.
- Publish order: Ceramic Coating → PPF → Paint Correction → Detailing Packages
- One page per week maximum.

### Month 2 — Local Expansion (Weeks 5–8)
- 4–6 location pages + 1 FAQ page
- Location order: Start closest to Kharadi (studio area), expand outward
  Priority order: Kharadi → Viman Nagar → Kalyani Nagar → Baner → Hinjewadi → Koregaon Park → Hadapsar
- Skip areas that already have pages in `src/data/areas.js`

### Month 3 — Content Launch (Weeks 9–12)
- First wave of blog posts (informational keywords)
- Minimum 4 posts
- Each must link to at least one Month 1 service page
- Order: highest topic-scorer score first

### Month 4 — Authority Building (Weeks 13–16)
- Comparison and buyer-guide content
- 4 blog posts
- Topics: "PPF vs ceramic", "is ceramic worth it", "how to choose", brand comparisons

### Month 5 — Gap Fill + Refresh (Weeks 17–20)
- 3–4 blog posts filling keyword gaps
- 1 refresh task for the lowest-performing Month 1 page
- Seasonal: include monsoon content if months 5–8 are approaching (June–September)

---

## Step 5 — Apply internal linking rules

Every entry in the calendar must have `links_to` and `links_from` filled:

- Every blog post → minimum 2 service pages
- Location pages → nearest service page(s)
- Service pages → each other (ceramic ↔ PPF, ceramic ↔ paint correction)
- FAQ page → all service pages
- No orphan pages — every page must receive at least 1 internal link from another planned piece

---

## Step 6 — Apply word count targets

| Type | Target |
|------|--------|
| service-page | 1,200–1,800 words |
| location-page | 600–900 words |
| blog-post | 1,000–1,500 words |
| faq-page | 800–1,200 words |
| refresh | — (no new content, updates only) |

---

## Step 7 — Seasonal adjustment

If the user provides a campaign start date or month, adjust:
- Monsoon content (PPF for rain, hard water damage, paint protection during monsoon) → schedule 4–6 weeks before June
- If campaign starts in April/May, push monsoon content to Month 1–2

---

## Step 8 — Build outputs

### File 1: `output/content-strategy/calendar.md`

```markdown
# Carmica Content Calendar
**Campaign Start:** {month/year or "Month 1"}
**Total Pieces:** {N}

## Month 1 — Service Page Foundation
| Week | Title | Type | Primary Keyword | Words | Links To | Links From | Priority |
|------|-------|------|-----------------|-------|----------|------------|----------|
...

## Month 2 — Local Expansion
...

## Month 3 — Content Launch
...

## Month 4 — Authority Building
...

## Month 5 — Gap Fill + Refresh
...

## Internal Link Map
(text diagram showing which pages link to which)
```

### File 2: `output/content-strategy/strategy.json`

```json
{
  "generated_at": "...",
  "campaign_duration_months": 5,
  "total_pieces": N,
  "service_pages": [
    {
      "title": "...",
      "primary_keyword": "...",
      "secondary_keywords": [...],
      "word_count_target": N,
      "month": 1,
      "week": 1,
      "priority": "P1",
      "links_to": [...],
      "links_from": [...],
      "score": N
    }
  ],
  "location_pages": [...],
  "blog_posts": [...],
  "faq_pages": [...],
  "refresh_tasks": [...]
}
```

---

## Step 9 — Print summary

```
✅ Content calendar saved to output/content-strategy/

Total pieces planned: {N}
  Service pages:  {N} (Month 1)
  Location pages: {N} (Month 2)
  Blog posts:     {N} (Months 3–5)
  FAQ pages:      {N} (Month 2)
  Refresh tasks:  {N} (Month 5)

Month 1 publish order:
  Week 1: {title} [{keyword}]
  Week 2: {title} [{keyword}]
  Week 3: {title} [{keyword}]
  Week 4: {title} [{keyword}]

Run /content-strategy for the full orchestrated workflow.
```

---

## Constraints
- Only include topics scoring 7+ — never add low-quality content to fill the calendar
- Service pages always precede blog posts that reference them
- No duplicate keyword targeting across any two pieces
- Every piece must have at least 2 internal links planned
- Overwrite both output files on every run
