# Week 8 SEO Performance — Carmica

**Date:** 2026-05-27
**Period:** 2026-04-29 to 2026-05-26
**Keywords tracked:** 25

---

## Overall Numbers

| Metric | Week 8 | Week 7 | Change |
|--------|--------|--------|--------|
| Clicks | 7 | 5 | +2 (+40%) |
| Impressions | 359 | 325 | +34 (+10%) |
| CTR | 1.95% | 1.53% | +0.42pp |
| Avg Position | 23.3 | 23.4 | flat |

Best week for clicks so far. Impressions growth slowing — expected until new pages get indexed.

---

## What Improved

**Brand keyword 'carmica' returned.** Was absent for 2 consecutive weeks (Weeks 6–7). Triggered homepage meta rewrite on Day 8 (2026-05-26). Result: pos 5.9, 23 impressions, 1 click (4.35% CTR). The fix worked. Now targeting top 3.

**PPF page indexed.** /articles/ppf-installation-pune now shows PASS in GSC index check (crawled 2026-05-25). Appearing at pos 5.5 with 6 impressions — first new service page in the index.

**No keywords fell.** Zero keywords in falling category this week. All movement is flat or minor.

---

## What Needs Attention

**Old WordPress URLs still in GSC — significant finding.**

These old site URLs are appearing with real impressions:
- `/ceramic-coating-in-pune-worth-it/` — pos 3.8, 23 impressions (same as 'carmica' brand keyword)
- `/graphene-coating-pune/` — pos 3.8, 13 impressions
- `/ceramic-coating/` — pos 4.8, 11 impressions
- `/ceramic-coating-bikes/` — pos 11.7, 15 impressions
- `/category/carmica/` — pos 2.3, 6 impressions

If these old URLs are returning 200 (old site still live somewhere), they are actively cannibalising the new site's authority. Action: check if they resolve. If they do, 301 redirect to new equivalents immediately.

**www vs non-www split.**

`https://www.carmica.in/` (with www) is generating 195 impressions at pos 24.7. The clean `https://carmica.in/` generates 70 impressions at pos 3.7. This looks like the www variant is catching broad/old queries. If www is not hard-redirecting to non-www via 301, authority is fragmented. Audit vercel.json.

**4 new pages not yet indexed.**

Published 2026-05-26 — these are "URL is unknown to Google":
- /articles/car-detailing-packages-pune
- /lp/ceramic-coating-kalyani-nagar-pune
- /lp/car-detailing-viman-nagar-pune

And still "Discovered - not indexed" after 5+ days:
- /articles/ceramic-coating-pune (highest priority money page)

Manual GSC indexing requests needed for all four.

**Contact page CTR still 0% at pos 4.1.**

36 impressions. Meta was rewritten Day 12 (2026-05-26) — give it 1 week to propagate before acting again. Do not rewrite again this week.

---

## This Week's Actions

1. **Request GSC indexing for 4 new URLs** — use URL Inspection tool for each. 15 min. Do today.
2. **Audit old site URLs** — check if /ceramic-coating/, /graphene-coating-pune/, /ceramic-coating-in-pune-worth-it/ return 200. If yes, set 301 redirects. 30 min.
3. **Verify www → non-www redirect** — check vercel.json + canonical tags. 30 min.
4. **Write + publish Ceramic Coating in Kharadi page** — Day 14, 700 words. 1.5 hrs.
5. **Monitor contact page CTR** — no action this week, check next week.
6. **Add /articles/paint-correction-pune to next GSC spot check** — was missed this week.

---

## Published vs Scheduled

| Calendar Item | Keyword | Status |
|---------------|---------|--------|
| Month 1 — Ceramic Coating service page | ceramic coating Pune | Published. Discovered, not indexed. GSC request needed. |
| Month 1 — PPF service page | PPF installation Pune | Published. INDEXED. Showing pos 5.5. |
| Month 1 — Paint Correction service page | paint correction Pune | Published. Index status unknown — check. |
| Month 1 — Car Detailing Packages | car detailing packages Pune | Published. Not yet known to Google. GSC request needed. |
| Month 2 W5 — Kalyani Nagar location | ceramic coating Kalyani Nagar Pune | Published 2026-05-26. Not yet indexed. |
| Month 2 W6 — Viman Nagar location | car detailing Viman Nagar Pune | Published 2026-05-26. Not yet indexed. |
| Month 2 W7 — Kharadi location | ceramic coating Kharadi Pune | DUE — Day 14 |
| Month 2 W8 — Koregaon Park location | PPF Koregaon Park Pune | DUE — Day 15 |

**Behind schedule:** 0 items behind schedule now. All Month 1 + Month 2 W5/W6 published. Kharadi and Koregaon Park due this week and next.
