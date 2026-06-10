# Week 13 SEO Performance — Carmica

**Date:** 2026-06-04
**GSC Period:** 2026-05-07 → 2026-06-03
**Keywords tracked:** 25

---

## Overall

| Metric | This Week | vs Last Week |
|--------|-----------|-------------|
| Clicks | 10 | flat |
| Impressions | 675 | flat |
| Avg CTR | 1.48% | flat |
| Avg Position | 21.9 | **+0.9 improvement** |

*(Note: 28-day windows overlap by 27 days — week-over-week changes are minimal by design. Page-level and keyword-level signal is more meaningful this week.)*

---

## Big Finding — Legacy WordPress Site

**Three WordPress pages (`/ceramic-coating/`, `/graphene-coating/`, `/ceramic-coating-in-pune-worth-it/`) are ranking in Google alongside the React site.** GSC is tracking `www.carmica.in` separately from `carmica.in` — the old WordPress site appears to still be live or at least indexed. These legacy pages are:

- `/ceramic-coating/` — pos 9.6, 25 impressions
- `/ceramic-coating-in-pune-worth-it/` — pos 3.8, 23 impressions (better ranked than the React service page)
- `/ceramic-coating-bikes/` — pos 14.0, 23 impressions
- `/graphene-coating/` — pos 6.4, 10 impressions
- `/category/carmica/` — pos 2.2, 16 impressions

**This is likely the main reason `/ceramic-coating-pune` (React) hasn't indexed in 13 weeks — Google sees duplicate content between old WordPress URLs and new React URLs.** Fix this first.

---

## What's Working

**Area pages are getting traction.** Three area pages now have page-1 positions:

| Page | Impressions | Position | Clicks |
|------|-------------|----------|--------|
| /areas/kharadi | 43 | 7.2 | **0** ← fix meta |
| /areas/hadapsar | 31 | 5.9 | **0** ← fix meta |
| /areas/koregaon-park | 26 | 3.9 | **0** ← fix meta |

These pages are ranking but getting no clicks because the title tags and meta descriptions are likely weak or generic. This is the single highest-leverage action this week — rewriting metas costs 30 min and could generate daily WhatsApp leads.

**PPF and monsoon articles are ranking:**
- `/articles/ppf-installation-pune` — pos 6.6 (page 1), 12 impressions, 0 clicks
- `/articles/monsoon-car-care-pune-paint-protection` — pos 10.0 (page 1), 12 impressions, 0 clicks

Same problem — page 1 positions with 0 CTR. Meta rewrites needed.

**Hidden #1 ranking:**
- `car rubbing and polishing near me` — pos 1.5, ranked first or second, but still 0 clicks. Something is wrong with the meta or the page is mismatched for intent.

---

## What's Not Working

**Primary money pages still not indexed:**
- `/ceramic-coating-pune` — Discovered but not indexed (13 weeks)
- `/ppf-paint-protection-film-pune` — Discovered but not indexed
- `/car-detailing-pune` — Unknown to Google

The WordPress overlap is the most likely cause. Until www.carmica.in is redirected to carmica.in, Google may be treating them as duplicates.

**`ceramic coating vs ppf` article is deep in results:**
- `/articles/ppf-vs-ceramic-coating-which-is-right-for-your-car` — 62 impressions (highest of any content page), pos 50.1 (page 5)
- This keyword has real search volume. The article needs major improvement or the WordPress `/ceramic-coating/` legacy page is outranking it.

---

## New Keyword Entries This Week

| Keyword | Position | Impressions | Opportunity |
|---------|----------|-------------|-------------|
| car washing center in vadgaon sheri pune | 17.2 | 21 | Easy win — add area page |
| ceramic coating vs ppf | 66.0 | 18 | High volume — improve article |
| car ppf installation service in wagholi pune | 36.4 | 13 | Wagholi page needs stronger content |
| ceramic coating pune | 22.3 | 4 | Primary money keyword now tracking |
| ceramic coating hinjewadi pune | 34.5 | 4 | Demand signal — no Hinjewadi page |
| car rubbing and polishing near me | 1.5 | 2 | Ranked #1 — fix meta |
| car washing services in pune kalyani nagar | 11.0 | 2 | Easy win — meta rewrite |
| ceramic coating near me for bike | 12.0 | 2 | Easy win — fix bike page |

---

## This Week's Actions (Priority Order)

1. **Rewrite meta for /areas/kharadi** — meta-generator — 30 min
   - Currently: pos 7.2, 43 impressions, 0 clicks
   - Target title: "Ceramic Coating & PPF in Kharadi, Pune | Carmica Auto Detail"

2. **Rewrite meta for /areas/koregaon-park** — meta-generator — 30 min
   - Currently: pos 3.9, 26 impressions, 0 clicks
   - Almost top 3 — one good meta change could bring in daily leads

3. **Investigate WordPress legacy site (www.carmica.in)** — seo-audit — 2 hrs
   - Check if old WordPress is still live
   - Set up 301 redirects: www → non-www, and /ceramic-coating/ → /ceramic-coating-pune etc.
   - This is the likely root cause of the 13-week indexing failure

4. **Rewrite meta for /articles/ppf-installation-pune** — meta-generator — 30 min
   - Page 1 ranking with 0 clicks

5. **Add Vadgaon Sheri area page** — content-writer — 2 hrs
   - "car washing center in vadgaon sheri pune" at pos 17.2 — Carmica's immediate neighborhood
   - High opportunity for local first-page ranking

6. **Write Week 15 blog: PPF Monsoon Pune** — content-writer — 2 hrs
   - Calendar item due; pre-monsoon timing is perfect
   - Monsoon article already at pos 10 — PPF-specific piece fills a gap

---

## Published vs Calendar

| Week | Title | Status |
|------|-------|--------|
| 1 | Ceramic Coating in Pune | ✅ Published |
| 2 | PPF in Pune | ✅ Published |
| 3 | Paint Correction Pune | ✅ Published |
| 4 | Car Detailing Packages | ✅ Published |
| 5 | Ceramic Coating Kalyani Nagar | ✅ Published |
| 6 | Car Detailing Viman Nagar | ✅ Published |
| 7 | Ceramic Coating Kharadi | ✅ Published |
| 8 | PPF Koregaon Park | ✅ Published |
| 9 | Ceramic Coating Wagholi | ✅ Published |
| 10 | Car Detailing Yerwada | ✅ Published |
| 11 | PPF Lohegaon | ✅ Published |
| 12 | Ceramic Coating & PPF FAQ | ✅ Published |
| 13 | PPF vs Ceramic Coating (blog) | ✅ Published |
| 14 | How Long Does Ceramic Coating Last | ✅ Published today |
| 15 | Why Monsoon Season is Best for PPF | ⏳ **Due this week** |
| 16 | New Car Paint Protection | ✅ Published (ahead of schedule as landing page) |

**Calendar status: 1 piece due this week (Week 15). All else on track.**
