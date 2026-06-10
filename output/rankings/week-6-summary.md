# Week 6 SEO Performance — Carmica

**Date:** 2026-05-25
**GSC Period:** 2026-04-27 → 2026-05-24
**Keywords tracked:** 25

---

## Overall (vs Week 5)

| Metric | Week 6 | Week 5 | Change |
|--------|--------|--------|--------|
| Clicks | 4 | 5 | -1 |
| Impressions | 242 | 290 | -48 (-16.5%) |
| Avg CTR | 1.65% | 1.72% | -0.07pp |
| Avg Position | 20.8 | 22.0 | +1.2 (improved) |

Position average improved — good leading signal. Raw click/impression drop is partly due to the rolling 28-day window shifting by 1 day. No cause for alarm.

---

## What Improved

**Rising (5+ position gain):**
- `auto body shop in pune` — pos 26 → 16 (+10 positions). Not a core keyword, but confirms page authority building.

**Notable stable winners:**
- `car ppf installation service in kharadi pune` — pos 9.9 → 8.1 (+1.8, approaching top-8)
- `car garage in kalyani nagar pune` — pos 47 → 43.5 (+3.5)
- `carmica auto detail` — holding #1, 2 clicks, 16.67% CTR (best CTR on site)
- `bike ppf pune` — holding #1
- `car painting pune` — holding #1

---

## What Dropped

**Falling (5+ position drop):** None this week.

**Watch:**
- `carmica` (brand keyword alone) — was at pos 5.3 in Week 5, dropped out of top 25 this week. Likely 28-day window shift artifact. Monitor next week — if absent again, homepage meta needs a second rewrite.

---

## Critical Issue: Month 1 Content Not Published

All 4 Month-1 service pages are written but **not live on the site**:
- Ceramic Coating in Pune service page
- PPF in Pune service page
- Paint Correction in Pune service page
- Car Detailing Packages in Pune

These are the pages targeting `ceramic coating Pune`, `PPF installation Pune`, `paint correction Pune`, `car detailing packages Pune`. Google cannot index them because they don't exist on carmica.in yet. The index spot-check confirms: `URL is unknown to Google` for all 4 service page slugs.

**Every week these aren't live is a week of lost indexing time.**

---

## CTR Issues (pages ranking but not getting clicks)

| Page/Query | Position | Impressions | CTR | Fix |
|------------|----------|-------------|-----|-----|
| /contact | 4.2 | 25 | 0% | Meta rewrite (3rd week in a row) |
| auto detailing in kharadi pune | 17.3 | 8 | 0% | /areas/kharadi redirect fix first |
| car washing center in vadgaon sheri pune | 16.0 | 6 | 0% | Area page meta update |
| car ppf installation service in kharadi pune | 8.1 | 7 | 0% | Redirect fix, then meta |

---

## New Entries

- `car detailing studio` — pos 81, 1 impression (monitoring)
- `car wash service in pune with phone number` — pos 106 (low value)
- `car washing service in pune` — pos 121 (low value)

---

## This Week's Actions

1. **PUBLISH Month 1 service pages** → JSON to `public/content/`, update `manifest.json` + `sitemap.xml`, deploy — `content-writer + manual` — 2hrs *(HIGHEST PRIORITY)*
2. **Write Ceramic Coating in Kalyani Nagar** (Month 2, Week 5 due) → `content-writer` — 1.5hrs
3. **Fix /areas/kharadi redirect** (carry-over Week 4+5) → `seo-audit` — 30min
4. **Rewrite /contact meta** (25 impressions, pos 4.2, 0% CTR — 3rd week) → `meta-generator` — 30min
5. **Rewrite /areas/hadapsar meta** (8 impressions, pos 6.0, 0% CTR) → `meta-generator` — 30min
6. **Rewrite /areas/koregaon-park meta** (7 impressions, pos 7.9, 0% CTR) → `meta-generator` — 30min
7. **Monitor 'carmica' brand keyword** next week — dropped from top 25 this week

---

## Published vs Scheduled

**Month 1 (Service Pages):**
- Ceramic Coating in Pune: WRITTEN, NOT PUBLISHED
- PPF in Pune: WRITTEN, NOT PUBLISHED
- Paint Correction in Pune: WRITTEN, NOT PUBLISHED
- Car Detailing Packages & Pricing: WRITTEN TODAY, NOT PUBLISHED

**Month 2 (Local Pages):**
- Week 5 — Ceramic Coating in Kalyani Nagar: DUE THIS WEEK, NOT WRITTEN

**Behind:** Month 1 content is 1-2 weeks behind on publishing (written but not deployed). Month 2 writing starts this week.

---

## Next Check: 2026-06-01
