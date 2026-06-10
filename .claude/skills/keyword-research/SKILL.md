# Keyword Research Agent

## What this skill does
Finds high-intent keywords for Carmica Auto Detail in Pune by web-searching seed services,
extracting related searches and People Also Ask, analysing competitor pages, then passing
everything through keyword-cluster. Saves final structured output to `output/keywords.json`.

---

## Step 1 — Parse input

The argument is an optional comma-separated list of extra seed services to add.

Example:
```
/keyword-research graphene coating bikes, interior steam cleaning
```

If no argument, use only the default seeds (see Step 2). Never stop for missing args.

---

## Step 2 — Build seed list

Always start with these default seeds:
```
ceramic coating Pune
PPF Pune
paint protection film Pune
paint correction Pune
car detailing Pune
nano coating Pune
9H coating Pune
XPEL Pune
car polish Pune
car spa Pune
graphene coating Pune
car wash Pune
interior cleaning Pune
```

Append any extra seeds from the argument. Deduplicate.

---

## Step 3 — Web search each seed

For every seed, run a WebSearch. Use these query patterns (rotate through them):

- `"{seed}" site:india OR Pune`
- `"{seed}" People Also Ask`
- `{seed} price cost`
- `{seed} near me`
- `{seed} vs`
- `best {seed}`

For each search result, extract:
- Page titles and meta descriptions (contain keyword variants)
- Any "People Also Ask" questions visible in results
- Any "Related searches" at the bottom
- Subheadings from top-ranking pages if accessible

Add every extracted phrase to a raw keyword pool. Keep them as-is — do not rephrase.

Limit: run searches for the top 6 seeds only (ceramic coating, PPF, graphene coating, paint correction, car detailing, car wash) to stay within reasonable time. Process remaining seeds if time allows.

---

## Step 4 — Find and analyse competitor pages

Search for these competitor patterns and visit the top 3 results for each:
```
ceramic coating Pune site:justdial.com OR site:sulekha.com OR site:indiamart.com
"ceramic coating" Pune -site:carmica.in
car detailing studio Pune reviews
```

From each competitor page extract:
- Page title and H1
- Service names mentioned
- Any keyword-rich anchor text in navigation or service lists
- Price mentions (signals commercial intent)

Add all extracted terms to the raw pool.

---

## Step 5 — Deduplicate and clean the raw pool

Before clustering:
- Lowercase all keywords
- Remove duplicates (exact match)
- Remove any keyword shorter than 3 words (too broad, e.g. just "ceramic coating")
- Remove any keyword not related to auto detailing / car care
- Cap at 150 keywords total — keep the most specific and location-targeted ones

---

## Step 6 — Run keyword-cluster

Invoke the keyword-cluster skill on the cleaned pool.

Pass all keywords as a comma-separated string. The keyword-cluster skill will:
- Classify each as transactional or informational
- Score commercial intent and competition
- Assign P1–P4 priority
- Check against existing seo-keywords.json

Collect the JSON output from keyword-cluster.

---

## Step 7 — Build the final output structure

Reshape the keyword-cluster output into this format and save to `output/keywords.json`:

```json
{
  "generated_at": "YYYY-MM-DD HH:MM UTC",
  "total_keywords": 0,
  "summary": {
    "transactional": 0,
    "informational": 0,
    "p1_count": 0,
    "p2_count": 0,
    "existing_coverage": 0
  },
  "transactional": [
    {
      "keyword": "...",
      "priority": "P1",
      "commercial_intent": "High",
      "competition": "Low",
      "suggested_path": "/...",
      "existing": false
    }
  ],
  "informational": [
    {
      "keyword": "...",
      "priority": "P3",
      "commercial_intent": "Low",
      "competition": "Medium",
      "suggested_path": "/articles/...",
      "existing": false
    }
  ],
  "local_variants": [
    {
      "keyword": "...",
      "area": "Kharadi | Viman Nagar | Koregaon Park | Hadapsar | Baner | etc.",
      "priority": "P2",
      "suggested_path": "/..."
    }
  ],
  "quick_wins": [
    {
      "keyword": "...",
      "reason": "Long-tail, low competition, high purchase intent",
      "suggested_path": "/...",
      "suggested_type": "service_page | blog_post"
    }
  ],
  "priority_pages": [
    {
      "rank": 1,
      "keyword": "...",
      "suggested_path": "/...",
      "type": "service_page | blog_post",
      "why": "One sentence on why this should be built first"
    }
  ]
}
```

### Mapping rules

**transactional** — all keywords from keyword-cluster with `intent: transactional`, sorted P1 → P4.

**informational** — all keywords with `intent: informational`, sorted P1 → P4.

**local_variants** — any keyword containing a Pune neighbourhood name:
Kharadi, Viman Nagar, Kalyani Nagar, Koregaon Park, Hadapsar, Baner, Aundh, Wakad,
Hinjewadi, Magarpatta, Wagholi, Shivajinagar, Camp, Deccan, Pimple Saudagar.
Extract the area name and include it in the `area` field.

**quick_wins** — keywords that satisfy ALL of:
- `priority: P1` or `priority: P2`
- `competition: Low`
- `existing: false`
- `commercial_intent: High` or `Medium`

Include a short human-readable `reason`.

**priority_pages** — top 15 pages to build, ranked by: P1 first, then P2, within each
group sort `service_page` before `blog_post`. Include a one-sentence `why` for each.
Skip any where `existing: true`.

---

## Step 8 — Output summary to user

After saving `output/keywords.json`, print:

```
✅ Keyword research complete — output/keywords.json

Total keywords found:   {N}
Transactional:          {N}
Informational:          {N}
Local area variants:    {N}
Quick wins (P1+P2):     {N}
Already covered:        {N}

Top 5 priority pages to build:
1. [{type}] {suggested_path} — "{keyword}"
2. [{type}] {suggested_path} — "{keyword}"
3. [{type}] {suggested_path} — "{keyword}"
4. [{type}] {suggested_path} — "{keyword}"
5. [{type}] {suggested_path} — "{keyword}"

Run /keyword-cluster on any subset for deeper analysis.
```

---

## Constraints
- Do not modify any source files
- output/keywords.json is always overwritten, never appended
- If web search returns no results for a seed, skip it silently and continue
- Never invent keywords — only include what was found in search results or extracted from pages
- Keep all output in valid JSON — the file must parse cleanly
- Do not stop mid-run to ask questions — complete all steps and save the file
