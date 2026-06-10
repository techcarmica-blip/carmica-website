# rank-tracker

## Purpose
Parse keyword ranking data and turn it into a clear weekly action plan.
No raw data dumps — only insights that drive next actions.

## Input Options
The skill handles two scenarios:

### Option A — Google Search Console CSV
Expected columns: Query, Clicks, Impressions, CTR, Position
Parse and cross-reference against /output/keywords.json

### Option B — Manual ranking check
If no GSC data provided:
For each keyword in /output/keywords.json (transactional + commercial only),
web search the keyword and find Carmica's position.
Record: position number or "not in top 100"

## Analysis Framework

### Movement Categories
Compare current week vs previous week (/output/rankings/week-[N-1]-report.json):

RISING (improved 5+ positions):
→ Page is gaining momentum
→ Action: Add 2-3 more internal links pointing to it
→ Consider expanding content by 200-300 words

STABLE (changed less than 5 positions):
→ No urgent action needed
→ If stuck in positions 11-20: rewrite meta description for CTR
→ If stuck in positions 5-10: add FAQ schema + more content

FALLING (dropped 5+ positions):
→ Investigate immediately
→ Check: was the page recently edited? Any technical issues?
→ Common causes: thin content, competitor published better page
→ Action: run page-auditor skill on that page

NEW ENTRY (appeared in top 100 for first time):
→ Google has indexed and ranked the page
→ Action: add internal links from related pages to accelerate
→ Monitor weekly — should keep rising if content is solid

NOT RANKING (not in top 100):
→ Check if page is indexed (web search: site:[page-url])
→ If not indexed: check robots.txt, check if page is published
→ If indexed but not ranking: content needs significant improvement

### CTR Analysis
For keywords in positions 1-20 with CTR under 3%:
→ Title tag or meta description is failing to attract clicks
→ Action: run meta-generator skill, rewrite both
→ A/B test new meta within 2 weeks

For keywords in positions 1-3 with CTR under 10%:
→ Something is wrong — investigate SERP features (ads, map pack)
→ May not be fixable with on-page changes

### Velocity Score
Calculate for each keyword:
Velocity = (current position - previous position) / weeks tracked
Negative velocity = rising (good)
Positive velocity = falling (bad)

High negative velocity = prioritize these pages for more internal links

## Output Format

### Section 1 — Executive Summary
3-5 bullet points. Plain English. Written for Dinesh, not an SEO agency.
What's winning. What's losing. Top priority for this week.

### Section 2 — Keyword Movement Table
| Keyword | Last Week | This Week | Change | Category | Action |

### Section 3 — Action List (sorted by priority)
{
  "week": N,
  "actions": [
    {
      "priority": 1,
      "action": "specific task description",
      "page": "url or slug",
      "agent_to_use": "on-page-optimizer|content-writer|seo-audit",
      "expected_impact": "string",
      "effort": "30min|2hrs|half-day"
    }
  ]
}

### Section 4 — Wins to Note
Keywords that moved into top 10 or top 3 this week.
Acknowledge progress — this keeps the system running.
