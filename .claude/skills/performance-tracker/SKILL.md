# Performance Tracker Agent

## What this skill does
Weekly ranking and traffic monitor. Pulls live data from Google Search Console via
the gsc-metrics skill, compares to last week, and tells you what's winning, losing,
and exactly what to do next week. Saves report to `output/rankings/`.

## Skills used internally
- gsc-metrics (primary data source — live GSC API pull)
- rank-tracker (movement analysis)

---

## Step 1 — Pull fresh GSC data via gsc-metrics

**Always use gsc-metrics as the data source. Do not use CSV files or web search.**

Execute the gsc-metrics skill to fetch:
- Top 25 queries by impressions (query, clicks, impressions, CTR, position)
- Top 25 queries by clicks
- Top 20 pages by impressions
- Easy-win queries (position 4–20)
- Daily trend for last 28 days
- Index coverage spot-check

The gsc-metrics skill will:
1. Verify `gsc-oauth-client.json` and `gsc-token.json` exist
2. Use googleapis at `./node_modules/googleapis/build/src/index.js`
3. Fetch all data for the last 28 days ending yesterday
4. Return structured data (queries, pages, devices, countries, trends)

**If gsc-metrics returns zero data** (new site, not yet indexed):
- Note it clearly: "No ranking data yet — site is in early indexing stage"
- Still run Step 2 (load previous week) and Step 4 (calendar check)
- Skip movement analysis (Step 3) — no data to compare
- Output baseline report with indexing status

**Extract from gsc-metrics output:**
```
current_queries = gsc_data.topQueries  // [{query, clicks, impressions, ctr, position}]
current_pages   = gsc_data.topPages    // [{page, clicks, impressions, ctr, position}]
easy_wins       = gsc_data.easyWins    // position 4–20
index_status    = gsc_data.indexSpot   // 5 key URLs
sitemap_status  = gsc_data.sitemaps
```

---

## Step 2 — Load previous week data

Check `output/rankings/` for the most recent `week-[N]-report.json`.
If it exists, load `prev_queries` from it for week-over-week comparison.
If it doesn't exist, this is week 1 — no comparison, just baseline.

Also read `output/content-strategy/calendar.md` to check what was supposed to be published.

---

## Step 3 — Movement analysis (rank-tracker logic)

Join `current_queries` (from gsc-metrics) with `prev_queries` (from last week's report) on keyword.

Categorize each keyword:

- **RISING** (improved 5+ positions) → page gaining momentum → add more internal links
- **STABLE** (changed < 5 positions) → if pos 11–20: rewrite meta; if pos 5–10: add FAQ + content
- **FALLING** (dropped 5+ positions) → investigate → check if page was edited, run page-auditor
- **NEW ENTRY** (in current but not in previous report) → first time in top 100 → add internal links from related pages
- **NOT RANKING** (in `output/keywords.json` but absent from gsc-metrics results) → check indexing → run seo-audit if indexed but still not ranking

**CTR audit (from gsc-metrics data):**
For any keyword in positions 1–20 with CTR under 3% → flag for meta-generator rewrite.

**Velocity score:**
`velocity = (previous_position - current_position) / weeks_tracked`
Positive velocity = rising (good). Negative = falling.

**Easy wins (from gsc-metrics easyWins):**
These are already pre-filtered (position 4–20). Prioritize them in the action list — they need content improvement or meta rewrite to break into top 3.

---

## Step 4 — Content calendar check

Cross-reference `output/content-strategy/calendar.md` against what's actually live.
Flag any content due this week that hasn't been published.
Note publishing delays — if week 3 content is in week 5, adjust calendar.

---

## Step 5 — Build action list

Based on data, generate prioritized next actions:
- Pages to publish next week (from calendar)
- Pages to optimize (falling ranks → run on-page-optimizer)
- Meta descriptions to rewrite (low CTR → run meta-generator)
- Pages to push with internal links (rising ranks → accelerate)

---

## Step 6 — Save outputs

Determine week number N from existing files in `output/rankings/`.

### `output/rankings/week-[N]-report.json`
```json
{
  "week": N,
  "report_date": "YYYY-MM-DD",
  "data_source": "gsc-metrics-api",
  "gsc_period": { "start": "YYYY-MM-DD", "end": "YYYY-MM-DD" },
  "overall": { "clicks": N, "impressions": N, "ctr": "N%", "avg_position": N },
  "keywords_tracked": N,
  "rising": [{ "keyword": "", "prev": N, "curr": N, "change": N }],
  "stable": [...],
  "falling": [...],
  "new_entries": [...],
  "not_ranking": [...],
  "ctr_issues": [{ "keyword": "", "position": N, "ctr": N, "fix": "rewrite meta" }],
  "actions_this_week": [
    {
      "priority": 1,
      "action": "string",
      "page": "url or slug",
      "skill_to_use": "on-page-optimizer|meta-generator|content-writer|seo-audit",
      "expected_impact": "string",
      "effort": "30min|2hrs|half-day"
    }
  ]
}
```

### `output/rankings/week-[N]-summary.md`
One-page plain English summary:

```markdown
# Week [N] SEO Performance — Carmica

**Date:** YYYY-MM-DD
**Keywords tracked:** N

## What Improved
[rising keywords with position change]

## What Dropped
[falling keywords + reason]

## This Week's Actions
1. [action] — [skill] — [effort]
2. ...

## Published vs Scheduled
- Due this week: [N] pieces
- Published: [N]
- Behind: [list]
```

Print to user:
```
✅ Week N report saved to output/rankings/

Rising:       N keywords
Stable:       N keywords
Falling:      N keywords (investigate)
New entries:  N keywords
Not ranking:  N keywords

CTR issues:   N pages need meta rewrite
Actions:      N tasks queued

Top action: [first priority action]
```

---

## Constraints
- Always use gsc-metrics as data source — never CSV, never manual web search
- Never show raw position numbers without context (change vs last week)
- Every falling keyword must have a suggested action
- Every easy-win keyword must have a specific action (content update or meta rewrite)
- Content calendar check is mandatory every run
- Do not modify any source files
- If gsc-metrics fails (missing credentials, API error) — halt and report the error clearly, do not fall back to web search silently
