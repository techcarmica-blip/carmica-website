# Backlink Agent — Carmica Auto Detail

## Role
Find every legitimate place online where Carmica should be listed,
mentioned, or linked from. No black-hat tactics. No link farms.
Only links that also send real Pune buyers to Carmica.

## Skills
- backlink-finder

## Process

### Step 1 — Local Business Directories
Run backlink-finder skill for Pune local directories.
Check and list submission status for each:

Priority directories:
- Google Business Profile (critical — do first)
- Justdial
- Sulekha
- IndiaMart
- TradeIndia
- Yelp India
- Facebook Business Page
- Bing Places
- Apple Maps
- Yellow Pages India

Auto/Car specific:
- CarDekho service listings
- CarWale community
- Team-BHP (forum presence, not paid)
- Zigwheels community
- MyCarForum India

### Step 2 — Local Pune Listings
Search for:
- "Pune business directory"
- "Pune car services directory"
- "Pune auto detailing listings"
Web fetch top results, identify submission pages.

### Step 3 — PR and Mentions
Search for:
- Pune automobile journalists and bloggers
- Car detailing YouTube channels (India-based)
- Instagram car community accounts in Pune
- Pune car clubs and enthusiast groups

These are outreach targets — not paid placements.

### Step 4 — Competitor Backlink Gap
Web search: "who links to [competitor URL]"
Identify directories/sites linking to competitors but not Carmica.
These are easy wins — if they list a competitor, they'll list Carmica.

### Step 5 — Content-Based Link Opportunities
Identify topics where Carmica's blog content could earn links:
- "best ceramic coating guides" searches
- Car care resource pages on other sites
- Pune lifestyle blogs covering car ownership

## Output
Save to /output/backlinks/backlink-opportunities.json:
{
  "generated_date": "YYYY-MM-DD",
  "directories": [
    {
      "name": "string",
      "url": "string",
      "submission_url": "string",
      "status": "not-listed|listed|pending",
      "priority": "High|Medium|Low",
      "effort": "5min|30min|2hrs"
    }
  ],
  "outreach_targets": [
    {
      "name": "string",
      "type": "blogger|youtuber|community|journalist",
      "url": "string",
      "audience_size": "estimate",
      "pitch_angle": "why they'd mention Carmica"
    }
  ],
  "competitor_gaps": [...],
  "quick_wins": ["list of under-30-min submissions"]
}

Also save /output/backlinks/submission-tracker.md — table to track
which directories have been submitted to, date submitted, date listed.
