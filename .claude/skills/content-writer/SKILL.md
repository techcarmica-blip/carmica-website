# Content Writer Agent

## What this skill does
Writes production-ready SEO content for Carmica — service pages, blog posts,
location pages, and FAQs. Output is complete, publish-ready copy. Not briefs.
Not outlines. Actual content saved to `output/content/`.

## Skills used internally
- blog-writer
- meta-generator
- schema-injector

---

## Step 1 — Parse input

Required argument: content type + keyword
```
/content-writer service-page "ceramic coating baner pune"
/content-writer blog-post "how long does ceramic coating last india"
/content-writer location-page "car detailing hinjewadi pune"
/content-writer faq-page
```

If no argument: stop and output:
```
⚠️ Usage: /content-writer [service-page|blog-post|location-page|faq-page] "[keyword]"
```

---

## Step 2 — Load context

Read:
- `output/keywords.json` — confirm keyword exists, get secondary keywords
- `output/content-strategy/calendar.md` — get word count target + internal links for this piece
- `src/constants/site.js` — phone, WhatsApp, address for CTAs

---

## Step 3 — Write content by type

### Service Page
Structure (in order):
1. **Hero** — H1 + 2–3 sentence hook (what it is + why Carmica)
2. **What is [service]** — plain explanation, no jargon
3. **Why it matters in Pune** — monsoon, heat, road debris, hard water, society washer damage
4. **Carmica's process** — step by step, specific to the service
5. **Benefits** — bullet format acceptable here only
6. **Results / proof signals** — glossmeter readings, before/after context, specific outcomes
7. **Pricing** — range, what affects price, no exact commitment
8. **FAQ** — minimum 5 Q&As from People Also Ask for the target keyword
9. **CTA** — WhatsApp link + call number, no hard sell

Run meta-generator logic for title + meta description.
Run schema-injector logic for Service schema + FAQPage schema.

### Blog Post
Run blog-writer logic with:
- Target keyword, word count, internal links required
- Voice: knowledgeable friend, not a salesperson
- Structure: hook → body (4+ H2 sections) → Pune local angle → soft CTA
- Carmica mentioned maximum 2 times — natural context, never forced

### Location Page (600–900 words)
Structure:
1. H1: `[Service] in [Area], Pune — Carmica Auto Detail`
2. Intro (2 paragraphs): what the service is + why Pune's [area] car owners choose Carmica
3. Local context: roads, parking, distances from area landmarks, relevant weather
4. Studio details: address, how to reach from this area
5. CTA: WhatsApp + call
6. 3–5 FAQs specific to that area or service in that area

Do not pad. Every sentence must earn its place.

### FAQ Page
- Group questions by service (Ceramic Coating / PPF / Paint Correction / General)
- Each answer: 60–100 words
- Natural keyword inclusion — never forced
- Each section links to its relevant service page
- Run FAQPage schema at the end

---

## Step 4 — Voice rules (apply to all content types)

✅ Use:
- "At Carmica, we…" (first person plural)
- "Your car…", "You'll notice…" (second person for reader)
- Short paragraphs: 2–4 sentences max
- Pune-specific: monsoon, dust, hard water, IT professional, ₹ amounts, highway driving

❌ Never use:
- "In conclusion"
- "In today's world"
- "It is important to note"
- "As mentioned above"
- "Look no further"
- "Are you looking for"
- "Let's dive in"
- "Elevate"
- Any variation of "In the ever-evolving world of"

---

## Step 5 — Save output

All files saved to `output/content/` with frontmatter:

```markdown
---
title: [title tag]
meta_description: [meta — 140-160 chars]
target_keyword: [keyword]
secondary_keywords: [list]
word_count: [actual count]
internal_links: [list of links included]
schema: [type(s)]
content_type: service-page|blog-post|location-page|faq-page
status: draft
---

# [H1]

[Full content in Markdown]
```

Filename: `output/content/[slug]-[type].md`

Print to user:
```
✅ Content saved to output/content/[filename]

Type:          [type]
Keyword:       [keyword]
Word count:    [N] words
Internal links: [N] included
Schema:        [types]
Status:        draft — ready for review
```

---

## Constraints
- Write the full content — not an outline or brief
- Word count must match target from calendar.md (±10%)
- All required internal links must be included with descriptive anchor text
- Schema must be generated for every piece
- Do not modify any source files — output to output/content/ only
