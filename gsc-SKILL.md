---
name: gsc-keyword-intelligence
description: >
  Fetches keyword rankings, impressions, and CTR data from Google Search Console
  API for a given page. Use this skill before running SEO optimization to get
  real ranking data. Triggers on: keyword rankings, current positions, GSC data,
  search console data, keyword performance, impressions, CTR, what keywords am
  I ranking for, which keywords to target, keyword intelligence.
---

# GSC Keyword Intelligence Skill

## What this skill does
Hits the Google Search Console API for a specific page URL, returns current
keyword positions, impressions, and CTR — then classifies each keyword by
optimization priority so the SEO skill knows what to target.

Read `references/gsc-setup.md` for one-time service account setup instructions.

---

## Prerequisites

Credentials file must exist at: `gsc-credentials.json` in project root.
If missing → stop and tell the user to follow `references/gsc-setup.md`.

---

## Step 1 — Inputs

- **Page URL**: full URL of the page, e.g. `https://carmica.in/ceramic-coating`
- **Site property**: the GSC property, e.g. `https://carmica.in`
- **Date range**: default last 90 days

---

## Step 2 — Fetch data via GSC API

Run this script to pull keyword data for the page:

```python
#!/usr/bin/env python3
# Usage: python3 gsc_fetch.py <site_url> <page_url> <output_file>

import sys
import json
from google.oauth2 import service_account
from googleapiclient.discovery import build
from datetime import date, timedelta

SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly']
CREDENTIALS_FILE = 'gsc-credentials.json'

def fetch_keywords(site_url, page_url, output_file):
    creds = service_account.Credentials.from_service_account_file(
        CREDENTIALS_FILE, scopes=SCOPES
    )
    service = build('searchconsole', 'v1', credentials=creds)

    end_date = date.today()
    start_date = end_date - timedelta(days=90)

    request = {
        'startDate': start_date.isoformat(),
        'endDate': end_date.isoformat(),
        'dimensions': ['query'],
        'dimensionFilterGroups': [{
            'filters': [{
                'dimension': 'page',
                'operator': 'equals',
                'expression': page_url
            }]
        }],
        'rowLimit': 50
    }

    response = service.searchanalytics().query(
        siteUrl=site_url, body=request
    ).execute()

    rows = response.get('rows', [])
    keywords = []
    for row in rows:
        keywords.append({
            'keyword': row['keys'][0],
            'position': round(row['position'], 1),
            'impressions': row['impressions'],
            'clicks': row['clicks'],
            'ctr': round(row['ctr'] * 100, 2)
        })

    with open(output_file, 'w') as f:
        json.dump(keywords, f, indent=2)

    print(f"Fetched {len(keywords)} keywords → {output_file}")

if __name__ == '__main__':
    fetch_keywords(sys.argv[1], sys.argv[2], sys.argv[3])
```

Install dependency if needed:
```bash
pip install google-auth google-auth-httplib2 google-api-python-client
```

Run:
```bash
python3 .claude/skills/gsc/gsc_fetch.py \
  "https://carmica.in" \
  "https://carmica.in/ceramic-coating" \
  "gsc-output.json"
```

---

## Step 3 — Classify keywords by priority

Read `gsc-output.json` and classify each keyword:

| Position | Classification | Action |
|----------|---------------|--------|
| 1–3 | 🟢 **Ranking well** | Maintain — don't over-optimize |
| 4–10 | 🟡 **Page 1, low CTR** | Improve title/meta to increase clicks |
| 11–20 | 🔴 **Page 2 — high leverage** | Optimize hard — small push = page 1 |
| 21–50 | ⚪ **Too far** | Note only, skip for now |

Also flag:
- **High impressions + low CTR** (any position): title/meta not compelling enough
- **Zero clicks despite impressions**: schema or rich snippet opportunity

---

## Step 4 — Output

Write `gsc-keyword-report.json` in project root:

```json
{
  "page_url": "https://carmica.in/ceramic-coating",
  "fetched_at": "2026-05-19",
  "date_range": "last 90 days",
  "priority_targets": [
    {
      "keyword": "ceramic coating Pune",
      "position": 14.2,
      "impressions": 340,
      "clicks": 4,
      "ctr": 1.18,
      "classification": "high_leverage",
      "action": "Optimize title, h1, and meta description"
    }
  ],
  "maintain": [...],
  "skip": [...]
}
```

Also print a summary to terminal:
```
GSC Report — https://carmica.in/ceramic-coating
------------------------------------------------
🔴 High leverage (pos 11-20): 3 keywords
🟡 Page 1 low CTR (pos 4-10): 2 keywords
🟢 Ranking well (pos 1-3):    1 keyword
⚪ Too far (pos 21-50):        8 keywords

Top target: "ceramic coating Pune" — pos 14.2, 340 impressions, 1.18% CTR
```

---

## Integration with SEO skill

After this skill runs, the SEO optimizer skill should:
1. Read `gsc-keyword-report.json`
2. Use `priority_targets[0].keyword` as the primary keyword
3. Use remaining `priority_targets` keywords as secondary
4. **Ignore** keywords in `maintain` (already ranking well — don't disrupt)
5. **Ignore** keywords in `skip`

This replaces manual keyword lookup from `seo-keywords.json` when GSC data is available.
If GSC data is not available, fall back to `seo-keywords.json`.

---

## Constraints
- Read-only GSC access — never request write scopes
- Never commit `gsc-credentials.json` to git (add to `.gitignore`)
- Cache output in `gsc-output.json` — don't re-fetch if file is less than 24h old
