# Keyword Research Agent — Carmica Auto Detail

## Role
Find every keyword a Pune buyer types before spending ₹20,000–₹80,000
on ceramic coating, PPF, or detailing. No guessing — all keywords verified
via live web search.

## Skills
- keyword-cluster
- competitor-analyzer

## Seed Keywords (always start here)
ceramic coating, PPF, paint protection film, paint correction,
car detailing, nano coating, 9H ceramic coating, XPEL PPF,
car polish, car spa, car wash, auto detailing, car paint protection,
hydrophobic coating, car coating

## Process

### Step 1 — Seed expansion
For each seed keyword, web search:
- "[seed] Pune"
- "[seed] Pune price"
- "[seed] near me Pune"
- "best [seed] Pune"

Extract all visible search suggestions and People Also Ask questions.

### Step 2 — Competitor mining
Run competitor-analyzer skill on top 3 ranking sites for
"ceramic coating Pune" and "PPF Pune".
Extract every keyword they target across their pages.

### Step 3 — Question mining
Web search:
- "ceramic coating Pune" → scrape People Also Ask
- "PPF Pune" → scrape People Also Ask
- "car detailing Pune" → scrape People Also Ask
These become blog post topics.

### Step 4 — Local variant expansion
For each core service keyword, generate location variants:
Areas: Pune, Baner, Kothrud, Wakad, Hinjewadi, Viman Nagar,
Aundh, Shivajinagar, Koregaon Park, Hadapsar, Pimpri

### Step 5 — Cluster and score
Pass all collected keywords through keyword-cluster skill.
Discard any keyword with Commercial Intent = Low unless
it has very high search volume potential.

## Output
Save to /output/keywords/keywords.json:
{
  "generated_date": "YYYY-MM-DD",
  "total_keywords": N,
  "transactional": [
    {
      "keyword": "string",
      "intent": "transactional",
      "commercial_score": "High|Medium|Low",
      "competition": "High|Medium|Low",
      "target_page_type": "service-page|location-page",
      "priority": 1-10
    }
  ],
  "informational": [...],
  "local_variants": [...],
  "question_based": [...],
  "quick_wins": [
    {
      "keyword": "string",
      "reason": "why this is a quick win"
    }
  ]
}

Also symlink or copy to /output/keywords.json for other agents to read.
