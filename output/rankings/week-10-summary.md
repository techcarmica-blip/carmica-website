# Week 10 SEO Performance — Carmica

**Date:** 2026-05-30  
**Period:** 2026-05-02 → 2026-05-29  
**Keywords Tracked:** 25

---

## What Improved

- **Impressions:** +120 (+33%) — from 359 → 479
- **Clicks:** +2 (+28%) — from 7 → 9  
- **Brand momentum:** "carmica" improved from pos 5.9 → 5.0, clicks 1 → 2
- **New entries:** 10 ceramic coating + area-specific keywords now appearing (positions 10–20)

---

## What Dropped

- **Kharadi page regression:** "auto detailing in kharadi pune" fell from pos 17.3 → 20.9 (13 impressions, 0 clicks)
- **CTR slightly down:** 1.95% → 1.88% (minor, likely volume effect)

---

## Critical Issues Found

### 1. Homepage Canonicalization Split (UNRESOLVED)
- **Problem:** `www.carmica.in` is getting 266 impressions while `carmica.in/` gets 96
- **Impact:** Authority is split across two URLs instead of consolidated
- **Fix:** Verify Vercel `vercel.json` redirects www → non-www, and canonical tag in `src/index.html` points to non-www
- **Effort:** 30 min

### 2. Desktop vs Mobile Ranking Disparity
- **Mobile:** 164 impressions, 3.66% CTR, avg position 7.8
- **Desktop:** 315 impressions, 0.95% CTR, avg position 28.3
- **Issue:** Desktop rankings are 20+ positions worse — unusual pattern
- **Possible causes:** Mobile-first indexing issue, desktop crawl discovery problem, or rendering difference
- **Fix:** Run SEO audit + compare desktop vs mobile Lighthouse scores
- **Effort:** 1 hour

### 3. Easy-Win Keywords Not Converting
- **Car PPF Kharadi (pos 11):** 13 impressions, 0 clicks
- **Auto Detailing Kharadi (pos 20.9):** 11 impressions, 0 clicks
- **Car Washing Vadgaon Sheri (pos 16.4):** 13 impressions, 0 clicks
- **Root cause:** Meta titles/descriptions not enticing enough to click
- **Fix:** Rewrite meta using meta-generator skill
- **Effort:** 30 min per page

### 4. Position 1 Keywords with Zero Clicks
- **"Bike PPF Pune"** (pos 1): 1 impression, 0 clicks
- **"Car Painting Pune"** (pos 1): 1 impression, 0 clicks
- **Issue:** Ranking but no content to satisfy the query
- **Fix:** Add dedicated bike PPF section + audit what page ranks for car painting
- **Effort:** 30 min

---

## This Week's Actions

### Priority 1 (Do First)
1. **Fix www canonicalization** — Vercel redirect + canonical tag  
   *Skill:* seo-audit  
   *Effort:* 30 min  
   *Impact:* +266 impressions consolidated to main domain

### Priority 2  
2. **Debug desktop vs mobile ranking gap**  
   *Skill:* seo-audit  
   *Effort:* 1 hour  
   *Impact:* Unlock desktop traffic (currently underperforming 20+ positions)

### Priority 3
3. **Rewrite Kharadi landing page meta** → target PPF + auto detailing keywords  
   *Skill:* meta-generator  
   *Effort:* 30 min  
   *Impact:* ~3–5 clicks/week from existing easy-win impressions

4. **Write Car Detailing in Yerwada, Pune** (Week 10 calendar item)  
   *Skill:* content-writer  
   *Effort:* 1.5 hours  
   *Impact:* Maintain location page cadence, capture Yerwada local search

### Priority 4
5. **Add internal links** from Home + Contact to Kharadi / Koregaon Park location pages  
   *Skill:* on-page-optimizer  
   *Effort:* 1 hour  
   *Impact:* Pass authority to location pages currently getting impressions but zero clicks

---

## Published vs Scheduled

| Week | Due | Item | Status |
|------|-----|------|--------|
| 9 | 2026-05-28 | Ceramic Coating in Wagholi, Pune | ✅ Published 2026-05-29 |
| 10 | This week | Car Detailing in Yerwada, Pune | ⏳ Pending |

---

## Key Metrics

| Metric | Week 9 | Week 10 | Change |
|--------|--------|--------|--------|
| Clicks | 7 | 9 | +28% |
| Impressions | 359 | 479 | +33% |
| CTR | 1.95% | 1.88% | -0.07% |
| Avg Position | 23.3 | 22.2 | ↑ -1.1 |

**Velocity:** +2 clicks and +120 impressions is strong growth. Next week's focus should be on fixing canonicalization + meta optimization to convert the easy-win traffic already appearing.

---

## Next Steps

1. **Today:** Fix canonicalization + start Yerwada page
2. **This week:** Debug desktop gap + rewrite Kharadi meta
3. **Next week:** Review Week 11 results, check if canonicalization fix consolidated 266 impressions
