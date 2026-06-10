# Week 4 SEO Performance — Carmica

**Date:** 2026-05-23
**Period:** 2026-04-25 → 2026-05-22 (active data: May 18, 19, 20)
**Keywords tracked:** 25

---

## The Big Picture

Steady progress. Three active days now (added May 20). Impressions up 40% week-on-week (110 → 154). Clicks up 50% (2 → 3). No keywords are falling. Two keywords are rising. Ten new keywords entered the top 25 — the site is crawling wider.

The three service pages published on May 22 (ceramic coating, PPF, paint correction) are not indexed yet — expected. They're the biggest potential unlock. Getting them indexed is the top technical priority this week.

One flag needs immediate attention: `/areas/kharadi` is showing as "Page with redirect" in GSC URL Inspection. That page is getting 8 impressions at position 7.3 — it's close to page 1 but not being indexed cleanly.

---

## What Improved

| Keyword | Week 3 | Week 4 | Change |
|---------|--------|--------|--------|
| carmica (brand) | 9.6 | 6.9 | +2.7 positions |
| auto body shops pune | 21 | 17.7 | +3.3 positions |

New keywords entering the top 25 this week worth tracking:
- **ceramic coating for bikes near me** — pos 10 (easy win)
- **car wash kharadi** — pos 12 (Kharadi area signal)
- **car painting pune** — pos 1 (unexpected — not a target, but shows the site is visible)
- **car ppf in pune** — pos 41 (core PPF keyword, first appearance in weeks)

---

## What Dropped

Nothing dropped 5+ positions. "car washing center in vadgaon sheri pune" slipped from pos 11 to 14.3 — within normal variation, not a concern.

---

## Critical Flag: /areas/kharadi Redirect Issue

GSC URL Inspection for `https://carmica.in/areas/kharadi` returns **"Page with redirect"** — meaning Google is following a redirect from this URL rather than indexing it directly. The page is getting 8 impressions at position 7.3 across multiple Kharadi-specific keywords, but the redirect coverage means it's not being indexed as a standalone page.

**Action:** Check the routing in App.jsx and vercel.json. Likely a trailing slash redirect (`/areas/kharadi` → `/areas/kharadi/`) or www redirect. Fix the canonical URL and ensure a 200 response is returned directly.

---

## Published vs Scheduled

| Week | Content | Status |
|------|---------|--------|
| Week 1 | Ceramic Coating service page | PUBLISHED ✓ |
| Week 2 | PPF service page | PUBLISHED ✓ |
| Week 3 | Paint Correction service page | PUBLISHED ✓ |
| Week 4 (now) | Car Detailing Packages & Pricing | NOT WRITTEN — due now |

Three pieces were published last session in one go (catch-up from the backlog). The queue is cleared. Week 4 piece (Packages page) is the only remaining Month 1 item.

---

## This Week's Actions

1. **Investigate /areas/kharadi redirect issue** — 30min — 8 impressions at pos 7.3 being lost to a redirect
2. **Submit 3 new pages for indexing via GSC** — 15min — ceramic coating, PPF, paint correction
3. **Add 3 new pages to sitemap.xml** — 30min — sitemap is being crawled, get them in it
4. **Rewrite meta for /areas/hadapsar** — 30min — pos 5.4, 5 impressions, 0 CTR
5. **Write Car Detailing Packages page** — 2hrs — completes Month 1 calendar
6. **Rewrite meta for /ceramic-coating-bikes/** — 30min — new keyword at pos 10 with 0 CTR
7. **Rewrite meta for /contact** — 30min — pos 4.6, 13 impressions, 0 CTR

---

## Next Check

2026-05-30
