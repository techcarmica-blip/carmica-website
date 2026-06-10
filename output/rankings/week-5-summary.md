# Week 5 SEO Performance — Carmica Auto Detail

**Date:** 2026-05-24  
**GSC Period:** 2026-04-26 → 2026-05-23  
**Active Data Days:** 6 (May 18–23)  
**Keywords Tracked:** 25

---

## Overall Numbers

| Metric | Week 4 | Week 5 | Change |
|--------|--------|--------|--------|
| Clicks | 3 | 5 | +67% |
| Impressions | 154 | 290 | +88% |
| CTR | 2.18% | 1.72% | -0.46% |
| Avg Position | ~22.7 | ~22.0 | Slight improvement |

**Headline:** Impressions nearly doubled. Clicks up 67%. CTR dipped because several high-position pages are getting impressions but zero clicks — that's the problem to fix this week.

---

## What Improved

| Keyword | Prev Pos | Curr Pos | Change |
|---------|----------|----------|--------|
| carmica (brand) | 6.9 | 5.3 | +1.6 — 3rd consecutive week rising |
| bike ppf pune | NEW | 1 | Ranked #1 on first appearance |
| ceramic coating near me | NEW last wk | 16 | Holding — emerging keyword |
| ceramic coating near me for bike | NEW | 12 | 2nd bike coating keyword confirmed |
| auto detailing in kharadi pune | 17.7 | 17.3 | Marginal gain |

**Best finding of the week:** `/areas/koregaon-park` is now appearing — 8 impressions at pos 7.6 with no action taken. Area pages are organically gaining traction.

---

## What Dropped

| Keyword | Prev Pos | Curr Pos | Change |
|---------|----------|----------|--------|
| car ppf installation service in pune | 41 | 49.6 | -8.6 |
| auto body shop in pune | 16 | 26 | -10 |

Both are non-core keywords. The PPF generic keyword drop is likely a signal redistribution while new service pages get indexed — should stabilize. No action needed.

**Concerning but stable:** `car ppf installation service in kharadi pune` slipped from pos 6 → 9.9. Still within stable range but approaching the falling threshold. Redirect fix on /areas/kharadi is now urgent.

---

## CTR Crisis — 5 Pages Generating Impressions with 0 Clicks

This is where the week's effort should go:

| Page / Keyword | Position | Impressions | CTR | Fix |
|----------------|----------|-------------|-----|-----|
| /contact | 4.3 | 29 | 0% | **Meta rewrite — highest priority** |
| /ceramic-coating-in-pune-worth-it/ | 3.8 | 19 | 0% | Old WP URL — monitor 301 redirect |
| /areas/kharadi | 6.7 | 15 | 0% | Fix redirect first, then meta |
| /areas/hadapsar | 6.3 | 11 | 0% | Meta rewrite — quick win |
| /ceramic-coating-bikes/ | 11.6 | 10 | 0% | Meta rewrite — 2 keywords pulling here |
| /areas/koregaon-park | 7.6 | 8 | 0% | Meta rewrite — new this week |
| carmica (brand) | 5.3 | 18 | 0% | Homepage meta — applied Week 4, monitor |

---

## Critical Technical Flag: www Split

`www.carmica.in/` is appearing as a **separate entity** with **150 impressions at avg pos 24.1**. The non-www homepage gets 54 impressions at avg pos 3.6. These should be one property. The www version is diluting domain authority. Check vercel.json for `www → carmica.in` 301 redirect and fix if missing.

---

## Published vs Scheduled

| Piece | Status |
|-------|--------|
| Ceramic Coating service page | Written (output/content/) — **NOT live on site** |
| PPF service page | Written (output/content/) — **NOT live on site** |
| Paint Correction service page | Written today (Day 5) — **NOT live on site** |
| Car Detailing Packages page | Pending (Day 6) |
| Ceramic Coating in Kalyani Nagar | Not yet due (Month 2) |

**All 3 completed service pages need to be published as JSON to `public/content/` and committed to git.** Until they're live, Google cannot index them, and the core money keywords (ceramic coating Pune, PPF Pune, paint correction Pune) will remain in "Not Ranking."

---

## This Week's Action List

| Priority | Action | Effort | Skill |
|----------|--------|--------|-------|
| 1 | Rewrite /contact meta — 29 imp, pos 4.3, 0% CTR | 30min | meta-generator |
| 2 | Fix /areas/kharadi redirect coverage issue | 30min | seo-audit |
| 3 | Verify www → non-www Vercel redirect | 15min | seo-audit |
| 4 | Rewrite /areas/hadapsar meta — 11 imp, pos 6.3, 0% CTR | 30min | meta-generator |
| 5 | Rewrite /ceramic-coating-bikes/ meta — 10 imp, 2 bike keywords | 30min | meta-generator |
| 6 | Publish 3 service pages to public/content/ + update sitemap + submit to GSC | 2hrs + 15min | content-writer |
| 7 | Write Car Detailing Packages page (Day 6 task) | 2hrs | content-writer |
| 8 | Rewrite /areas/koregaon-park meta — 8 imp, pos 7.6, 0% CTR | 30min | meta-generator |

**Total estimated effort: ~6.5 hours**

---

## Next Report

**Date:** 2026-05-31  
**Watch for:**
- `/contact` CTR — should show clicks if meta rewrite works
- `/areas/kharadi` — if redirect is fixed, expect pos improvement
- `carmica` brand keyword — should break into pos 3-4 by Week 6-7
- New service pages — first indexing signals for ceramic coating, PPF, paint correction Pune keywords
- www/non-www consolidation impact on overall impressions
