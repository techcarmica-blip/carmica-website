# GSC Metrics Skill

## What this skill does
Fetches all available Google Search Console metrics for carmica.in and saves a full report to `gsc-metrics-report.md` in the project root.

Covers: search analytics (queries, pages, devices, countries, trends), index coverage spot-check, sitemap status, and easy-win opportunities.

---

## Prerequisites check (do this first)

Before running anything, verify these files exist in the project root:
- `gsc-oauth-client.json` — OAuth2 client credentials
- `gsc-token.json` — saved refresh token

If either is missing, stop and output:
```
⚠️ Missing credentials. Run `node gsc-auth-setup.js` first to authenticate.
```

Also check if `googleapis` is available. Try:
```bash
node --input-type=module -e "import { google } from './node_modules/googleapis/build/src/index.js'; console.log('ok')" 2>/dev/null \
  || node --input-type=module -e "import { google } from '/tmp/gsc-node-test/node_modules/googleapis/build/src/index.js'; console.log('ok')"
```

Use whichever path works. If neither works, run:
```bash
npm install --save-dev googleapis
```
Then use `./node_modules/googleapis/build/src/index.js`.

---

## Step 1 — Determine date range

Default: last 28 days ending yesterday.

If an argument was passed (e.g. `30d`, `90d`, `2026-01-01:2026-05-01`), parse it:
- `28d` → last 28 days
- `90d` → last 90 days
- `YYYY-MM-DD:YYYY-MM-DD` → explicit range

Calculate `startDate` and `endDate` as `YYYY-MM-DD` strings. Use today's date minus 1 day as `endDate` (GSC data has a 1–2 day lag).

---

## Step 2 — Fetch all metrics via Node.js

Write and execute a single Node.js script using `--input-type=module`. Use the googleapis path confirmed in the prerequisites check.

Credentials setup (reuse in all calls):
```js
import { google } from '<GOOGLEAPIS_PATH>';
import fs from 'fs';

const { client_id, client_secret } = JSON.parse(fs.readFileSync('./gsc-oauth-client.json')).installed;
const tokens = JSON.parse(fs.readFileSync('./gsc-token.json'));
const oauth2Client = new google.auth.OAuth2(client_id, client_secret);
oauth2Client.setCredentials(tokens);
const sc = google.searchconsole({ version: 'v1', auth: oauth2Client });
const siteUrl = 'sc-domain:carmica.in';
```

### 2a. Overall totals
```js
// dimensions: ['date'] — sum clicks/impressions across all dates
```
Compute: total clicks, total impressions, average CTR, average position.

### 2b. Top 25 queries by impressions
```js
dimensions: ['query'], rowLimit: 25, orderBy: impressions DESC
```
For each row capture: query, clicks, impressions, ctr, position.

### 2c. Top 25 queries by clicks
```js
dimensions: ['query'], rowLimit: 25, orderBy: clicks DESC
```

### 2d. Easy-win queries (position 4–20, impressions > 0)
Filter from 2b: `position >= 4 && position <= 20` — these are ranking but not on page 1, worth targeting.

### 2e. Top 20 pages by impressions
```js
dimensions: ['page'], rowLimit: 20, orderBy: impressions DESC
```
Strip `https://carmica.in` from URL for readability.

### 2f. Device breakdown
```js
dimensions: ['device']
```
mobile / desktop / tablet — clicks + impressions each.

### 2g. Country breakdown
```js
dimensions: ['country'], rowLimit: 10, orderBy: impressions DESC
```

### 2h. Search appearance
```js
dimensions: ['searchAppearance']
```
Rich results, AMP, image packs, etc.

### 2i. Daily trend (last 28 days always, regardless of arg)
```js
dimensions: ['date'], rowLimit: 28, orderBy: date ASC
```
Show last 7 days and last 28 days totals separately.

### 2j. Search type breakdown
Run the same totals query for each type: `web`, `image`, `video`, `news`.

### 2k. Sitemap status
```js
sc.sitemaps.list({ siteUrl })
```

### 2l. Index coverage spot-check
Run `sc.urlInspection.index.inspect` for these 5 URLs:
- `https://carmica.in`
- `https://carmica.in/ceramic-coating-pune`
- `https://carmica.in/graphene-coating-pune`
- `https://carmica.in/ppf-paint-protection-film-pune`
- `https://carmica.in/car-detailing-pune`

For each: verdict, coverageState, lastCrawlTime, robotsTxtState.

---

## Step 3 — Build the report

Save to `gsc-metrics-report.md` in the project root. Use this structure:

```markdown
# GSC Metrics Report — carmica.in
**Period:** {startDate} to {endDate}
**Generated:** {datetime}

---

## Overall Performance
| Metric | Value |
|--------|-------|
| Total Clicks | ... |
| Total Impressions | ... |
| Average CTR | ...% |
| Average Position | ... |

---

## Search Type Breakdown
| Type | Clicks | Impressions |
|------|--------|-------------|
| Web | ... | ... |
| Image | ... | ... |
| Video | ... | ... |
| News | ... | ... |

---

## Top Queries by Impressions
| # | Query | Clicks | Impressions | CTR | Position |
|---|-------|--------|-------------|-----|----------|
| 1 | ... | ... | ... | ...% | ... |
...

---

## Top Queries by Clicks
(same table format)

---

## Easy Win Opportunities (Position 4–20)
Pages ranking but not on page 1 — low-effort improvement targets.

| Query | Position | Impressions | Clicks | CTR |
|-------|----------|-------------|--------|-----|
...

---

## Top Pages by Impressions
| Page | Clicks | Impressions | CTR | Avg Position |
|------|--------|-------------|-----|--------------|
...

---

## Device Breakdown
| Device | Clicks | Impressions | CTR | Position |
|--------|--------|-------------|-----|----------|
...

---

## Country Breakdown
| Country | Clicks | Impressions |
|---------|--------|-------------|
...

---

## Search Appearance
| Appearance Type | Clicks | Impressions |
|----------------|--------|-------------|
...

---

## Daily Trend (Last 28 Days)
| Date | Clicks | Impressions | CTR | Position |
|------|--------|-------------|-----|----------|
...

**Last 7 days:** {clicks} clicks / {impressions} impressions
**Last 28 days:** {clicks} clicks / {impressions} impressions

---

## Sitemap Status
| Sitemap | Submitted | Pending | Errors | Warnings |
|---------|-----------|---------|--------|----------|
...

---

## Index Coverage Spot-Check
| URL | Verdict | Coverage State | Last Crawled |
|-----|---------|----------------|--------------|
...

---

## Action Items
Based on the data above, list:
1. Any easy-win queries (position 4–20 with decent impressions)
2. Pages with high impressions but low CTR (< 2%) — need better title/description
3. Pages not yet indexed from the spot-check
4. Any sitemap errors or warnings
```

If there is no data (zero impressions/clicks), note clearly:
> No search traffic data yet. This is expected if the site was recently launched or the sitemap was just submitted. Check back in 7–14 days.

Still run the index coverage spot-check and sitemap status regardless.

---

## Step 4 — Output summary to user

After saving the report, print a brief summary:

```
✅ Report saved to gsc-metrics-report.md

Period: {startDate} → {endDate}
Clicks: {total} | Impressions: {total} | Avg CTR: {%} | Avg Position: {#}

Top query: "{query}" ({impressions} impressions, pos {position})
Top page:  {page} ({clicks} clicks)
Easy wins: {count} queries between position 4–20

Index spot-check: {X}/5 pages indexed
Sitemap: {status}
```

---

## Constraints
- Never hardcode dates — always calculate relative to today
- Always handle the zero-data case gracefully (new site)
- Do not modify any source files — this is read-only reporting
- Overwrite `gsc-metrics-report.md` each run (don't append)
- Round position to 1 decimal, CTR to 2 decimal places
