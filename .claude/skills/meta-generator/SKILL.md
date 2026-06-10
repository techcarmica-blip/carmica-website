# Meta Generator Skill

## What this skill does
Generates SEO-optimized title tags and meta descriptions for Carmica Auto Detail pages.
Given a topic, it produces 3 variants each of title + meta description, ready to paste into any page file.

---

## Step 1 — Parse the topic argument

The topic is passed as the skill argument. Examples:
- `Honda City ceramic coating Pune`
- `graphene coating for black cars Pune`
- `PPF cost Pune`
- `car detailing Baner Pune`
- `interior deep cleaning SUV Pune`

If no argument is given, stop and output:
```
⚠️ No topic provided. Usage: /meta-generator <topic>
Example: /meta-generator Honda City ceramic coating Pune
```

---

## Step 2 — Read context files

Read both of these before generating anything:

1. `seo-keywords.json` — check if a matching page already exists. If it does, note the existing primary/secondary keywords and use them as the seed.
2. `src/constants/site.js` — extract `BRAND_NAME_SHORT` (used in titles) and any contact/location details.

---

## Step 3 — Identify keyword intent

From the topic, extract:
- **Primary keyword**: the core search phrase a user would type (location + service + car model if applicable)
- **Secondary keywords**: 2–3 related variants

Rules:
- Always include "Pune" unless the topic is clearly generic/educational
- Prefer specific over broad: "Toyota Fortuner ceramic coating Pune" beats "car coating Pune"
- For model pages: `{Model} {service} Pune`
- For area pages: `{service} {area} Pune`
- For service pages: `{service} Pune`
- For education pages: question form works — "is ceramic coating worth it India"

---

## Step 4 — Generate 3 title tag variants

Rules for every title:
- 50–60 characters including "| Carmica" which SEOHead appends automatically
- So the title string in pageData should be **40–50 characters** (SEOHead adds " | Carmica" = 10 chars)
- Must contain the primary keyword
- No duplicate words
- No clickbait — accurate and specific
- Brand name must NOT be included in the string (SEOHead adds it)
- Formats that work well:
  - `{Primary Keyword} — {Differentiator}`
  - `{Primary Keyword} | {Benefit}`
  - `{Car Model} {Service} in Pune`
  - `{Service} for {Car Model} — Pune`

Generate 3 variants with character counts shown. Mark the recommended one with ✅.

---

## Step 5 — Generate 3 meta description variants

Rules for every meta description:
- 140–160 characters exactly
- Must contain the primary keyword naturally in the first half
- Must end with a CTA: "Book now.", "WhatsApp us.", "Get a free quote.", "Visit Carmica."
- Mention Pune and/or Carmica at least once
- Highlight a specific benefit or differentiator (graphene vs ceramic, swirl-free, stone chip protection, etc.)
- No generic fluff like "best in class" or "world class"
- Avoid the word "elevate"
- Human, direct tone — not corporate

Generate 3 variants with character counts shown. Mark the recommended one with ✅.

---

## Step 6 — Output format

Print this directly to the user (do not save to a file):

```
## Meta Tags — {topic}

**Primary keyword:** {primary keyword}
**Secondary keywords:** {kw1}, {kw2}, {kw3}

---

### Title Tags  (paste into pageData.meta.title — SEOHead adds "| Carmica" automatically)

1. `{title 1}` — {N} chars
2. ✅ `{title 2}` — {N} chars  ← recommended
3. `{title 3}` — {N} chars

---

### Meta Descriptions  (paste into pageData.meta.description)

1. `{description 1}` — {N} chars
2. ✅ `{description 2}` — {N} chars  ← recommended
3. `{description 3}` — {N} chars

---

### Ready-to-paste (recommended pair)

\`\`\`js
meta: {
  title: '{recommended title}',
  description: '{recommended description}',
  canonical: '/{suggested-url-slug}',
},
\`\`\`

---

### Suggested URL slug
/{kebab-case-slug}

### If adding to seo-keywords.json
\`\`\`json
"{suggested file path}": {
  "primary": "{primary keyword}",
  "secondary": ["{kw1}", "{kw2}", "{kw3}"]
}
\`\`\`
```

---

## Carmica brand voice for meta descriptions

Use these angles where relevant:
- Pune dust, hard water, society washer damage
- Swirl marks on black/dark cars
- Stone chip protection for highway drivers
- Graphene anti-static keeps dark colours cleaner
- Glossmeter-verified results
- Resale value protection
- Working professional / IT professional ownership pride
- Before/after proof
- Specific pricing signals where helpful (₹14,999, ₹32,999 etc.)

Avoid:
- "elevate", "world-class", "best-in-class", "premium experience"
- Vague promises without specifics
- Fake urgency ("limited time!")
- Overused phrases ("one-stop shop", "tailored solutions")

---

## Constraints
- Never exceed 50 chars for titles (before SEOHead appends "| Carmica")
- Never go below 140 or above 160 chars for meta descriptions
- Count characters precisely — show the count next to each variant
- Do not modify any files — output only
- Always generate exactly 3 variants for both title and description
