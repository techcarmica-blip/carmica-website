# Backlink Agent

## What this skill does
Finds every legitimate place online where Carmica should be listed, mentioned,
or linked from. No black-hat tactics. Only links that also send real Pune buyers.
Saves results to `output/backlinks/`.

## Skills used internally
- backlink-finder

---

## Step 1 — Local business directories

Run backlink-finder logic for these priority directories. For each, check if Carmica is listed
and whether NAP (Name, Address, Phone) is consistent with the website.

Priority order:
1. Google Business Profile — critical, do first
2. Justdial
3. Sulekha
4. IndiaMart
5. Facebook Business Page
6. Bing Places
7. Yellow Pages India
8. TradeIndia

Auto/car-specific:
- CarDekho service listings
- Team-BHP (forum presence, not paid)
- Zigwheels community
- MyCarForum India

For each: find the submission/add-listing URL. Flag if Carmica is already listed.

---

## Step 2 — Local Pune listings

Web search:
- `"Pune business directory" submit listing`
- `"Pune car services directory"`
- `"Pune auto detailing" listings`

Web fetch top results. Identify submission pages. Apply quality filter:
- Real website (not link farm)
- Domain age over 1 year
- Real content beyond just listings
- A customer would actually visit it

Discard anything that fails.

---

## Step 3 — PR and outreach targets

Web search:
- `Pune automobile blogger`
- `India ceramic coating review YouTube`
- `Pune auto detailing Instagram`
- `car detailing India influencer`

For each found, estimate audience size, note content type, and suggest a specific Carmica pitch angle.

---

## Step 4 — Competitor backlink gap

Web search `who links to [competitor URL]` for the top 2 Pune competitors.
Identify directories/sites that list competitors but not Carmica.
These are fast wins — if they list a competitor, they'll list Carmica.

---

## Step 5 — Content link opportunities

Identify topics where Carmica's existing blog content could earn natural links:
- Search `"best ceramic coating guide" India`
- Search `car care resources Pune`
- Find Pune lifestyle blogs covering car ownership

---

## Step 6 — Save outputs

### `output/backlinks/backlink-opportunities.json`
```json
{
  "generated_date": "YYYY-MM-DD",
  "directories": [
    {
      "name": "string",
      "url": "string",
      "submission_url": "string",
      "carmica_listed": true/false,
      "nap_consistent": true/false/null,
      "priority": "High|Medium|Low",
      "effort_minutes": N,
      "notes": "string"
    }
  ],
  "communities": [
    {
      "platform": "string",
      "url": "string",
      "carmica_present": true/false,
      "opportunity": "string",
      "approach": "organic-participation|listing|outreach"
    }
  ],
  "outreach_targets": [
    {
      "name": "string",
      "platform": "YouTube|Instagram|Blog",
      "url": "string",
      "estimated_audience": "string",
      "pitch_angle": "string"
    }
  ],
  "competitor_gaps": [
    {
      "site": "string",
      "links_to_competitor": "string",
      "submission_url": "string"
    }
  ],
  "quick_wins": ["under-30-min submissions"]
}
```

### `output/backlinks/submission-tracker.md`
Markdown table for tracking progress:

```markdown
# Backlink Submission Tracker

| Directory | URL | Status | Date Submitted | Date Listed | Notes |
|-----------|-----|--------|---------------|-------------|-------|
| Google Business Profile | ... | not-listed | — | — | PRIORITY |
...
```

Print summary to user:
```
✅ Backlink research saved to output/backlinks/

Directories found:     N (N already listed, N to submit)
Outreach targets:      N
Competitor gaps:       N
Quick wins (<30 min):  N

Top 5 quick wins:
1. [name] — [submission_url]
...
```

---

## Constraints
- Only include real, quality sites — no link farms
- Every directory entry must include a direct submission URL
- NAP must match exactly: same phone, address format as carmica.in
- Do not modify any source files
