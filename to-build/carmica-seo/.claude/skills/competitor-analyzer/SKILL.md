# competitor-analyzer

## Purpose
Extract what Carmica's top competitors rank for, how their pages are
structured, and where the gaps are. Turns competitor data into
Carmica's content advantage.

## Input
- Target keyword (e.g. "ceramic coating Pune")
- Number of competitors to analyze (default: 3)

## Process

### Step 1 — Identify competitors
Web search the target keyword.
Note the top 3-5 organic results (exclude ads, exclude Google Maps pack).
These are the actual competitors — not who Carmica thinks competes with them.

Skip: CarDekho, CarWale, JustDial directories (aggregators, not direct competitors)
Focus on: actual detailing studios with their own websites

### Step 2 — Per-competitor analysis
For each competitor, web fetch their ranking page and extract:

**Page basics:**
- Title tag (exact)
- Meta description (exact)
- H1 (exact)
- Word count (estimate)
- Page type (service page, homepage, blog)

**Content structure:**
- List of all H2 headings
- Presence of FAQ section (Y/N + how many questions)
- Presence of pricing (Y/N + format)
- Presence of before/after images (Y/N)
- Presence of testimonials/reviews (Y/N)
- Schema markup types detected

**Keywords targeted:**
- Primary keyword (from title/H1)
- Secondary keywords (from H2s and body)
- Local keywords mentioned (areas, neighborhoods)

**Internal links:**
- Pages they link to from this page

**What they do well:**
- 2-3 specific things Carmica should note

**What's missing:**
- Gaps in their content that Carmica can fill

### Step 3 — Aggregate gap analysis
Across all competitors, identify:
- Topics they all cover → Carmica must cover these too (table stakes)
- Topics only 1-2 cover → Carmica can differentiate here
- Topics none cover → Carmica can own these first-mover

### Step 4 — Keyword harvest
List every keyword found across competitor pages that is NOT
already in /output/keywords.json.
Flag these as "competitor keyword gaps" — quick wins to add.

## Output Format
Return as JSON:
{
  "target_keyword": "string",
  "analysis_date": "YYYY-MM-DD",
  "competitors": [
    {
      "url": "string",
      "title_tag": "string",
      "meta_description": "string",
      "h1": "string",
      "word_count_estimate": N,
      "h2_headings": [],
      "has_faq": true/false,
      "faq_count": N,
      "has_pricing": true/false,
      "schema_types": [],
      "keywords_targeted": [],
      "local_areas_mentioned": [],
      "strengths": [],
      "gaps": []
    }
  ],
  "aggregate": {
    "table_stakes_topics": [],
    "differentiation_opportunities": [],
    "first_mover_opportunities": []
  },
  "keyword_gaps": [
    {
      "keyword": "string",
      "found_on": "competitor URL",
      "suggested_page": "service-page|blog|location-page"
    }
  ]
}
