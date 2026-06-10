# Week 15 SEO Performance — Carmica

**Date:** 2026-06-09
**GSC Period:** 2026-05-12 to 2026-06-08 (28 days)
**Keywords tracked:** 25

---

## Overall

| Metric | This Week | Last Week | Change |
|--------|-----------|-----------|--------|
| Clicks | 15 | 10 | +5 (+50%) |
| Impressions | 1060 | 675 | +385 (+57%) |
| CTR | 1.42% | 1.48% | -0.06% (noise — more low-CTR pages inflating denominator) |
| Avg Position | 21.9 | 22.8 | +0.9 (improving) |

> 57% impressions growth is the highest single-week growth in the campaign. Content volume is showing up in search.

---

## What Improved

**Brand keyword 'carmica'** — pos 4.0 → 3.4. Steady rise since homepage meta rewrite in Day 8.

**Clicks +50%** — 15 clicks vs 10 last week. Bike-segment query drove a 33% CTR click.

**New content generating impressions:**
- `/articles/ppf-vs-ceramic-coating-which-is-right-for-your-car` — 91 impressions at pos 50.8 in its first week of indexing. Highest-impression blog post so far.
- `/ceramic-coating-bikes/` (legacy WordPress) — 165 impressions at pos 9 for bike ceramic coating queries. Not on original keyword target list — unexpected traffic signal.

**New query entries:**
- `bike ceramic coating near me` at pos 4.2 (5 impressions) — top of page 1
- `ceramic coating for bike` at pos 14.3, 33.33% CTR (1 click from 3 impressions)
- `220 micron ppf` at pos 8.5 — technical buyer query, good signal for PPF article

**Image search:** 194 impressions (was 167 last week, +27) — studio photos continue to surface.

---

## What Dropped

No keywords showed significant rank drops.

**Not ranking (persistent):**
- `ceramic coating Pune` — absent from top 25 because /ceramic-coating-pune is still not indexed
- `PPF Pune` — /ppf-paint-protection-film-pune still not indexed
- `graphene coating Pune` — /graphene-coating-pune is indexed but keyword not surfacing in top 25

---

## Critical Issue — Unindexed Money Pages (Week 15)

These pages have been blocked for 15 consecutive weeks. This is the single biggest SEO blocker on the campaign.

| Page | Status | Impact |
|------|--------|--------|
| /ceramic-coating-pune | Discovered, not indexed | Primary money keyword locked out |
| /ppf-paint-protection-film-pune | Discovered, not indexed | Second money keyword locked out |
| /car-detailing-pune | Unknown to Google | Third money keyword locked out |

**Diagnosis checklist (run in this order):**
1. Is the route defined in App.jsx?
2. Is there a `<meta name="robots" content="noindex">` in the page component?
3. Is the URL in sitemap.xml?
4. Does robots.txt block these paths?
5. Is there a canonical tag pointing to a different URL?

---

## CTR Failures (Good Rank, Zero Clicks)

The impression count is growing but CTR is not — meta copy is the bottleneck:

| Page | Position | Impressions | CTR | Action |
|------|----------|-------------|-----|--------|
| /ceramic-coating-bikes/ | 9.0 | 165 | 1.21% | Rewrite meta — bike segment with strong demand |
| /areas/hadapsar | 5.7 | 52 | 0% | Top priority area page CTR fix |
| /areas/kharadi | 7.0 | 50 | 0% | 50 impressions, 0 clicks — meta failing |
| /areas/koregaon-park | 6.4 | 40 | 0% | Premium locality — high-value fix |
| /articles/ppf-installation-pune | 6.6 | 12 | 0% | Page 1, 0 clicks — meta mismatch |

> Combined: 319 impressions/month generating 0 clicks from good page-1 positions. This is a CTR emergency — meta rewrites before more content.

---

## Unexpected Signal: Bike Ceramic Coating Segment

The legacy WordPress page `/ceramic-coating-bikes/` is ranking at:
- pos 9.0 overall (165 impressions)
- pos 4.2 for `bike ceramic coating near me`
- pos 10.5 for `bike ceramic coating`
- pos 14.3 for `ceramic coating for bike` (only query generating a click this week at 33% CTR)

**This segment was not on the original keyword plan.** A dedicated article at `/articles/bike-ceramic-coating-pune` could consolidate all these rankings and drive bike owner leads.

---

## Easy Wins This Week

| Keyword | Position | Impressions | Action |
|---------|----------|-------------|--------|
| bike ceramic coating near me | 4.2 | 5 | Rewrite /ceramic-coating-bikes/ meta → immediate CTR fix |
| auto detailing in kharadi pune | 18.7 | 18 | Strengthen /areas/kharadi → push to page 1 |
| 220 micron ppf | 8.5 | 2 | Ensure /articles/ppf-installation-pune mentions "220 micron XPEL" |
| auto detailing | 6.5 | 2 | Meta optimization on whichever page holds this rank |
| best ceramic coating in pune | 18.0 | 1 | Will improve when /ceramic-coating-pune indexes |

---

## Published vs Scheduled

| Week | Title | Status |
|------|-------|--------|
| Week 13 | PPF vs Ceramic Coating | Published — 91 impressions in week 1 |
| Week 14 | How Long Does Ceramic Coating Last? | Published |
| Week 15 | Why Monsoon Season is Best for PPF | Published |
| Week 16 | New Car? Why Paint Protection is Non-Negotiable | Published |
| Week 17 | Is Ceramic Coating Worth It? | Next task |
| Week 18 | How to Choose a Ceramic Coating Installer | Pending |

Calendar is on schedule. 12+ posts live. No publishing delays.

---

## This Week's Actions (Prioritized)

| # | Action | Skill | Effort | Expected Impact |
|---|--------|-------|--------|-----------------|
| 1 | Diagnose why /ceramic-coating-pune is not indexed after 15 weeks | seo-audit | 1hr | Unlock primary money keyword |
| 2 | Rewrite /areas/hadapsar meta (pos 5.7, 52 impr, 0 clicks) | meta-generator | 30min | ~31 visits/month from one meta change |
| 3 | Rewrite /ceramic-coating-bikes/ meta (pos 9, 165 impr, 1.2% CTR) | meta-generator | 30min | Highest-impression page — CTR fix |
| 4 | Add internal links to /articles/ppf-vs-ceramic-coating from PPF + ceramic pages | technical-fix | 30min | Accelerate pos 50 → 20+ in 2-3 weeks |
| 5 | Rewrite /areas/koregaon-park meta (pos 6.4, 40 impr, 0 clicks) | meta-generator | 30min | Premium locality lead capture |
| 6 | Write Week 17 blog: Is Ceramic Coating Worth It? | content-writer | 2hrs | Buyer-intent authority post |
| 7 | Create /areas/vadgaon-sheri area page | content-writer | 1hr | Studio's nearest neighborhood |
| 8 | Write bike ceramic coating article | content-writer | 2hrs | New segment — unexpected GSC signal |
