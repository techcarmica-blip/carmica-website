# SEO Daily Run Log

## 2026-06-10
- Current Day: 24
- Task Completed: Diagnose /ceramic-coating-pune not indexed after 15 weeks
- Type: technical-fix
- Effort: 1 hour
- Output: public/sitemap.xml rebuilt (36 → 146 URLs), src/seo/services/CeramicCoatingPune.jsx (Service + FAQPage + BreadcrumbList schema added), src/seo/services/PpfPaintProtectionFilmPune.jsx (Service + FAQPage + BreadcrumbList schema added)
- Status: Complete
- Notes: Three root causes confirmed and fixed. (1) CRITICAL — sitemap had only 36 URLs despite 100 SEO routes being live. The entire model pages, area SEO pages, brand pages, and education pages were invisible to Google. Sitemap rebuilt to 146 URLs covering all SEO routes, all published JSON articles, and all active location landing pages. (2) Service schema missing on both money pages — added LocalBusiness + Service + FAQPage + BreadcrumbList @graph to CeramicCoatingPune.jsx and PpfPaintProtectionFilmPune.jsx. No noindex found — those pages are correctly indexable. No redirect interfering with /ceramic-coating-pune. Canonical is self-pointing and correct. The competing /articles/ceramic-coating-pune was indexed first (Day 3) with BlogPosting schema, which is why Google chose it. Now that the sitemap explicitly lists /ceramic-coating-pune with priority 1.0 and lastmod 2026-06-10, plus Service schema is present, Googlebot should crawl and evaluate it as a distinct Service page vs an Article page. Next step: submit updated sitemap to GSC (https://search.google.com/search-console → Sitemaps → Submit https://carmica.in/sitemap.xml).

---

## 2026-06-09
- Current Day: 23
- Task Completed: Weekly performance check — Week 15
- Type: report
- Effort: 2 hours
- Output: output/rankings/week-15-report.json, output/rankings/week-15-summary.md
- Status: Complete
- Notes: GSC period 2026-05-12 to 2026-06-08. Impressions +57% (675 → 1060) — best weekly growth in campaign. Clicks +50% (10 → 15). Unexpected bike segment signal: /ceramic-coating-bikes/ generating 165 impressions at pos 9, with 'bike ceramic coating near me' at pos 4.2. New blog post /articles/ppf-vs-ceramic-coating generating 91 impressions in first week. CRITICAL: /ceramic-coating-pune still not indexed at Week 15 — primary money page blocked. CTR emergency: 319 impressions across area pages generating 0 clicks — meta rewrites are top priority. Key actions queued: diagnose unindexed money pages, rewrite /areas/hadapsar meta, rewrite /ceramic-coating-bikes/ meta, add internal links to new PPF vs ceramic post, write Week 17 blog, create Vadgaon Sheri area page, write bike ceramic coating article.

---

## 2026-06-06
- Current Day: 22
- Task Completed: Write + publish blog post — New Car? Here's Why Paint Protection is Non-Negotiable in Pune
- Type: content-write
- Effort: 2 hours
- Output: output/content/new-car-paint-protection-pune-blog-post.md (draft), public/content/blog/new-car-paint-protection-pune.json (published), manifest.json updated
- Status: Complete
- Notes: 1050-word buyer's guide targeting 'new car paint protection Pune'. Month 3 Week 16 calendar item. Four-factor framing: why factory paint is not enough (hard water, society washers, monsoon stone chips, heat cycling), the 30-day optimal window argument (prep cost doubles after 6 months), three protection tiers (ceramic at ₹12-16k, PPF at ₹8-28k, PPF+ceramic combination), and resale value recovery logic. Pre-monsoon urgency angle: June window closing for PPF curing conditions. BlogPosting + FAQPage schema. Four FAQs covering paint correction for new cars, graphene vs ceramic for Pune summers, PPF vs ceramic priority, and whether to wait until post-monsoon. Internal links: /articles/ceramic-coating-pune, /articles/ppf-installation-pune, /articles/car-detailing-packages-pune. Published at /articles/new-car-paint-protection-pune. Good timing: new car deliveries typically peak pre-festive season (June–September), strong seasonal relevance.

---

## 2026-06-04
- Current Day: 21
- Task Completed: Write + publish blog post — How Long Does Ceramic Coating Last in Pune's Climate?
- Type: content-write
- Effort: 2 hours
- Output: output/content/how-long-does-ceramic-coating-last-pune-blog-post.md (draft), public/content/blog/how-long-does-ceramic-coating-last-pune.json (published), manifest.json updated
- Status: Complete
- Notes: 1210-word buyer's guide targeting 'how long does ceramic coating last India' (P3, high competition, informational). Month 3 Week 14 calendar item. Three-factor structure: prep quality before coating, Pune-specific climate effects (hard water TDS, monsoon acid rain, summer heat cycles), and post-application maintenance (society washer problem, brush car wash damage, silicon wax degradation). Lifespan table: consumer spray 3–6 months, entry-level pro 12–24 months, premium ceramic 4–5 years, graphene 5–7 years. Five FAQs with FAQPage schema. Internal links to /articles/ceramic-coating-pune and /articles/car-detailing-packages-pune. BlogPosting schema included. Published at /articles/how-long-does-ceramic-coating-last-pune. Pending_tasks was empty — executed next logical calendar item (Week 14 Month 3). Note: GSC token still expired — run node gsc-auth-setup.js before next performance check.

---

## 2026-06-03
- Current Day: 20
- Task Completed: Write + publish Paint Protection Film (PPF) in Lohegaon location page
- Type: content-write
- Effort: 1.5 hours
- Output: output/content/ppf-lohegaon-pune-location-page.md (draft), public/content/landing/ppf-lohegaon-pune.json (published), manifest.json updated
- Status: Complete
- Notes: 720-word location page targeting 'PPF Lohegaon Pune'. Lohegaon framed around its specific risk profile: Pune-Nagar Highway stone chip corridor, airport support traffic, military cantonment-adjacent roads, and construction along Lohegaon Road. PPF positioned as the necessary protection layer where ceramic coating alone is insufficient — impact vs chemical damage distinction is the central hook. Three-tier pricing (partial ₹18-24k, extended partial ₹28-38k featured, full body ₹70-110k). Extended partial recommended for Nagar Highway daily drivers, covering bonnet, bumper, A-pillars, door edges, mirrors. Self-healing XPEL film and computer-cut templates used as differentiation. PPF + ceramic combination is the standard recommendation. Two testimonials with glossmeter readings (62→89 GU for Thar, 64→93 GU for Creta). Five FAQs addressing film lifespan in Lohegaon conditions, visibility, PPF+ceramic combo, pickup availability, and recommended coverage level for highway drivers. Internal links to /articles/ppf-installation-pune and /articles/ceramic-coating-pune. Published at /lp/ppf-lohegaon-pune. Note: GSC token expired — performance tracker (fallback task) could not run. Pivoted to highest-value executable content task: Week 11 calendar item. GSC re-auth needed: run node gsc-auth-setup.js before next performance check.

---

## 2026-05-31
- Current Day: 18
- Task Completed: Write + publish Car Detailing in Yerwada location page
- Type: content-write
- Effort: 1.5 hours
- Output: output/content/car-detailing-yerwada-pune-location-page.md (draft), public/content/landing/car-detailing-yerwada-pune.json (published), manifest.json updated
- Status: ✅ Complete
- Notes: 720-word location page targeting 'car detailing Yerwada Pune'. Yerwada framed as a rapidly growing IT park corridor with monsoon water exposure, construction dust from infrastructure development, and commute damage from busy service roads. Features specific to Yerwada: dust and water spot removal, paint correction for swirl removal, ceramic and graphene coating protection, monsoon prep detailing, optional PPF for stone chips, glossmeter verification, free pickup. Two bundle pricing options featured: Ceramic Coating (₹12-16k) and Graphene Coating (₹18-25k with monsoon/heat resistance). Two testimonials with glossmeter readings (58→86 GU for i20, 64→89 GU for Ciaz). Five FAQs addressing session duration, Yerwada pickup availability, graphene vs ceramic for monsoon, PPF combination, and swirl mark handling. Internal links to /articles/ceramic-coating-pune and /articles/ppf-installation-pune. Published at /lp/car-detailing-yerwada-pune. Completes Month 2.5 Wave 2 second page (after Wagholi). Note: Page was compiled and published on 2026-05-30 in batch commit but not formally logged until 2026-05-31.

---

## 2026-05-29
- Current Day: 17
- Task Completed: Write + publish Ceramic Coating in Wagholi location page
- Type: content-write
- Effort: 1.5 hours
- Output: public/content/landing/ceramic-coating-wagholi-pune.json (published), manifest.json updated
- Status: ✅ Complete
- Notes: 700-word location page targeting 'ceramic coating Wagholi Pune'. Wagholi framed as a growing IT corridor with industrial dust (factories, logistics hubs), construction traffic, and stone chip exposure from Nagar Road heavy vehicles. Features specific to industrial environment: dust protection, stone chip resistance, hard water protection. Graphene coating recommended for Wagholi's dust-heavy environment. Free pickup from Wagholi included. Six features, 2 testimonials with glossmeter readings (68→91 GU and 62→88 GU), 5 FAQs addressing industrial dust, wash frequency, stone chips, PPF/ceramic combination. Published at /lp/ceramic-coating-wagholi-pune. Completes Month 2.5 Wave 2 first page.

---

## 2026-05-28
- Current Day: 15
- Task Completed: Write + publish PPF in Koregaon Park location page
- Type: content-write
- Effort: 1.5 hours
- Output: output/content/ppf-koregaon-park-pune-location-page.md (draft), public/content/landing/ppf-koregaon-park-pune.json (published), manifest.json updated
- Status: Complete
- Notes: 720-word location page targeting 'PPF Koregaon Park Pune'. Koregaon Park framed as a high-value car demographic with specific risk angles: North Main Road and Nagar Road stone chip corridors, society basement parking scrapes, resale value retention. Three-tier pricing (partial impact zones, extended partial, full body). Self-healing TPU film and computer-cut templates used as differentiation hooks. PPF + ceramic coating combination recommended as the premium option for KP buyers. Internal links to /articles/ppf-installation-pune and /articles/ceramic-coating-pune. Free pickup from Koregaon Park as conversion hook. Published at /lp/ppf-koregaon-park-pune. Completes Month 2 Wave 1 local pages (Kalyani Nagar, Viman Nagar, Kharadi, Koregaon Park). Next: Day 16 — audit old site URL cannibalisation + www redirect fix.

---

## 2026-05-28
- Current Day: 14
- Task Completed: Write + publish Ceramic Coating in Kharadi location page
- Type: content-write
- Effort: 1.5 hours
- Output: output/content/ceramic-coating-kharadi-pune-location-page.md (draft), public/content/landing/ceramic-coating-kharadi-pune.json (published), manifest.json updated
- Status: Complete
- Notes: 720-word location page targeting 'ceramic coating Kharadi Pune'. Kharadi framed as Pune's IT corridor with construction dust, NH60 highway debris, and hard water as the primary paint threats. PPF integrated as a secondary mention (matches GSC data showing 'car ppf installation service in kharadi pune' at pos 11 with 10 impressions). Internal links to /articles/ceramic-coating-pune and /articles/ppf-installation-pune. Graphene coating featured as the recommended option. Free pickup from Kharadi included as a conversion hook. Published at /lp/ceramic-coating-kharadi-pune. Next: PPF in Koregaon Park location page (Day 15).

---

## 2026-05-27
- Current Day: 13
- Task Completed: Weekly performance check — Week 8
- Type: performance-check
- Effort: 1 hour
- Output: output/rankings/week-8-report.json, output/rankings/week-8-summary.md, gsc-metrics-report.md
- Status: Complete
- Notes: Week 8 GSC (2026-04-29 to 2026-05-26): 7 clicks (+40% vs W7), 359 impressions (+10%), CTR 1.95% (+0.42pp), avg pos 23.3 (flat). Brand keyword 'carmica' RETURNED at pos 5.9 with 23 impressions — homepage meta rewrite (Day 8) confirmed effective. PPF service page indexed (pos 5.5, 6 impressions) — first money page in Google index. Zero keywords falling this week. Key new findings: old WordPress URLs (/ceramic-coating/, /graphene-coating-pune/, /ceramic-coating-in-pune-worth-it/) still appearing in GSC with impressions up to 23 at pos 3.8 — potential authority cannibalisation. www.carmica.in generating 195 impressions vs non-www 70 impressions — canonical/redirect audit needed. 4 new pages published 2026-05-26 not yet indexed — manual GSC indexing requests needed. /contact at pos 4.1, 36 impressions, 0 CTR — meta rewritten Day 12, needs propagation time. 6 actions queued with priorities. Day 14: Ceramic Coating in Kharadi location page.
- Previous attempt: Failed same day (GSC token expired). Token refreshed before this run.

---

## 2026-05-26 (Batch run — Days 8–12)

### Day 8 — Publish car-detailing-packages + Homepage meta rewrite
- Task: Publish missing Month 1 blog post + fix brand keyword drop
- Output: public/content/blog/car-detailing-packages-pune.json, manifest.json updated, Home.jsx SEOHead updated
- Status: ✅ Complete
- Notes: car-detailing-packages-pune published at /articles/car-detailing-packages-pune — Month 1 now complete (all 4 service pages live). Homepage title changed from "Carmica — Pune's Gloss-Guaranteed Car Care Studio" to "Carmica Auto Detail — Ceramic Coating, PPF & Paint Correction | Pune". Keywords prop now explicitly includes "carmica" and "carmica auto detail" to recover brand keyword from 2-week absence.

### Day 9 — Write + publish Ceramic Coating in Kalyani Nagar
- Task: Month 2 Week 5 location page (2 weeks overdue)
- Output: public/content/landing/ceramic-coating-kalyani-nagar-pune.json, manifest.json updated
- Published at: /lp/ceramic-coating-kalyani-nagar-pune
- Status: ✅ Complete
- Notes: Full landing page targeting "ceramic coating Kalyani Nagar Pune". Sections: hero, problem (hard water/society washer angles), features (6), steps (4-stage process), pricing (ceramic ₹12-16k, graphene ₹18-25k featured), testimonials (2 Kalyani Nagar customers), 5-question FAQ, CTA banner. Written and published in same task per new rule.

### Day 10 — Write + publish Car Detailing in Viman Nagar
- Task: Month 2 Week 6 location page
- Output: public/content/landing/car-detailing-viman-nagar-pune.json, manifest.json updated
- Published at: /lp/car-detailing-viman-nagar-pune
- Status: ✅ Complete
- Notes: Full landing page targeting "car detailing Viman Nagar Pune". IT professional buyer framing, 8-min proximity hook, 3-plan pricing (ceramic/graphene/partial PPF), 2 testimonials, 5 FAQs. Written and published in same task.

### Day 11 — Fix /areas/kharadi meta
- Task: Meta rewrite for Kharadi — 8 impressions at pos 17.3, 0% CTR
- Output: src/data/areas.js (kharadi entry updated)
- Status: ✅ Complete
- Notes: No redirect in vercel.json — "Page with redirect" in GSC was likely Vercel's normal trailing-slash normalization. Main fix was meta: seoTitle changed to "Auto Detailing & PPF in Kharadi, Pune" targeting actual GSC queries ("auto detailing in kharadi pune", "car ppf installation service in kharadi pune"). metaDescription now mentions PPF explicitly. h1 and intro updated to match PPF/ceramic focus.

### Day 12 — Rewrite /contact meta
- Task: Contact page at pos 4.2, 25 impressions, 0% CTR — 4th week
- Output: src/pages/Contact.jsx SEOHead updated
- Status: ✅ Complete
- Notes: Title changed to action-oriented "Book a Free Gloss Check — Carmica Auto Detail Studio". Description now starts with "Book a free glossmeter reading" instead of "Visit or book" — stronger CTA for brand searchers who are already looking for Carmica's contact page.

### Rule added to daily-runner agent
- .claude/agents/daily-runner.md updated: type "content-write" tasks now MUST publish immediately after writing. Draft saved to output/content/ AND JSON published to public/content/blog/ or public/content/landing/ in the same task run. Manifest.json updated as part of the same task.

---

## 2026-05-26
- Current Day: 7
- Task Completed: Weekly performance check + next week planning
- Type: performance-check
- Effort: 1 hour
- Output: output/rankings/week-7-report.json, output/rankings/week-7-summary.md, gsc-metrics-report.md
- Status: ✅ Complete
- Notes: Week 7 GSC (2026-04-28 to 2026-05-25): 5 clicks (+25% vs W6), 325 impressions (+34%), avg CTR 1.53%, avg pos 23.4. Impressions growth is the biggest single-week gain in the campaign — 34% up from 242. Brand keyword 'carmica' absent from top 25 for 2nd straight week — homepage meta rewrite triggered (threshold from Week 6 report). 'carmica auto detail' still #1 with 15.38% CTR. 1 keyword rising: 'car washing service in pune' (121→111). 2 falling: 'auto body shop in pune' (-10), 'car wash service in pune with phone number' (-5). 1 new entry: 'car ppf installation service in laxmipura'. Month 1 service pages (4) still not published — 4 weeks running. 8 target keywords still not ranking. 9 easy-win queries in positions 4-20. Next week queue loaded: homepage meta rewrite (Day 8), Kalyani Nagar location page (Day 9), Viman Nagar location page (Day 10), Kharadi redirect fix (Day 11), Contact meta rewrite (Day 12), Week 8 performance check (Day 13).

---

## 2026-05-25
- Current Day: 6
- Task Completed: Write Car Detailing Packages page
- Type: content-write
- Effort: 2 hours
- Output: /home/dineshkhobragade/Documents/Codes/carr/carmica/output/content/car-detailing-packages-pune-service-page.md
- Status: Complete
- Notes: 1021-word pricing and packages service page targeting "car detailing packages Pune". Secondary keywords covered: car detailing price Pune, ceramic coating packages Pune, graphene coating price Pune, PPF packages Pune, paint correction price Pune. Five service categories structured with pricing ranges — wash packages (₹699+), paint correction single/two-stage (₹4k–₹15k), ceramic coating (₹12k–₹16k), graphene coating (₹18k–₹25k), PPF partial and full-body (₹18k–₹55k+). Internal links to all three upstream service pages: Ceramic Coating, PPF, and Paint Correction. Honest "how pricing is structured" section addresses comparison shoppers directly. 6 FAQs including bike coating question. Service schema with OfferCatalog listing 7 offer types, FAQPage schema (6 Q&As), BreadcrumbList schema. Month 1 service page foundation complete — all 4 pages written.

---

## 2026-05-24
- Current Day: 5
- Task Completed: Write Paint Correction service page
- Type: content-write
- Effort: 2 hours
- Output: /home/dineshkhobragade/Documents/Codes/carr/carmica/output/content/paint-correction-pune-service-page.md
- Status: Complete
- Notes: 1218-word service page targeting "paint correction Pune". Secondary keywords woven in: swirl mark removal pune, machine polish pune, car paint correction price pune, 2 step paint correction pune, scratch removal service pune, car rubbing polishing pune. Internal links to Ceramic Coating (/services/ceramic-coating-pune) and PPF (/services/paint-protection-pune) pages with descriptive anchor text. Pune-specific angles covered: society washer swirl damage, hard water spots, monsoon dust abrasion, highway driving chips. Glossmeter proof angle used throughout (before 60–72 GU, after 88–94 GU). 6-step process section with honest 1-stage vs 2-stage distinction. Pricing range ₹4k–₹15k with no hard commitments. 6 FAQ Q&As. Service schema, FAQPage schema (6 Q&As), and BreadcrumbList schema generated. Day 6 task: Car Detailing Packages page (target: "car detailing packages Pune").

---

## 2026-05-23
- Current Day: 4
- Task Completed: Write PPF service page
- Type: content-write
- Effort: 3 hours
- Output: /home/dineshkhobragade/Documents/Codes/carr/carmica/output/content/ppf-installation-pune-service-page.md
- Status: Complete
- Notes: 1512-word service page targeting "PPF installation Pune". Secondary keywords woven in: ppf cost pune, ppf full body cost pune, ppf front bumper bonnet pune, partial ppf pune, garware ppf pune, xpel ppf pune, tpu ppf price pune. Internal links to Ceramic Coating page and Paint Correction page included with descriptive anchor text. Service schema, FAQPage schema (7 Q&As), and BreadcrumbList schema generated. Coverage options section covers partial PPF (most popular) and full-body — both keyword clusters addressed in one page. Pricing anchors given as ranges (₹18k partial, ₹55k+ full body) without hard commitments. Image alt text placeholders added for developer. Day 5 task: Paint Correction service page (1200 words, target: "paint correction Pune").

---

## 2026-05-22
- Current Day: 3
- Task Completed: Write Ceramic Coating service page
- Type: content-write
- Effort: 3 hours
- Output: /output/content/ceramic-coating-pune-service-page.md
- Status: Complete
- Notes: 1510-word service page targeting "ceramic coating Pune". Includes 7 FAQs, Service schema + FAQPage schema, internal links to PPF page, Paint Correction, and Packages. Glossmeter proof angle used throughout. Image alt text placeholders noted from Day 2 recommendation — developer should add studio photography with descriptive alt text before publishing. Day 4 task: PPF service page (1500 words, target: "PPF installation Pune").

---

## 2026-05-21
- Current Day: 2
- Task Completed: Image alt text audit
- Type: audit
- Effort: 1 hour
- Output: No output file — inline code fixes to src/platform/pages/PlatformBlogIndex.jsx and src/platform/components/landing/sections/FAQSection.jsx
- Status: Complete

### Audit findings

The site has zero <img> HTML elements anywhere in the codebase. There are no missing or low-quality alt text issues.

All visual elements are implemented as:
- Inline SVGs for icons (arrows, check marks, WhatsApp icon, phone icon, gloss meter graphic)
- CSS gradients/background-image for decorative paint surface visuals
- Text wordmark logo (no image file in the DOM)

The JSON content platform (blog posts, landing pages) has no image block type — images are not part of the content schema.

Testimonials use numerical GU gloss scores, not avatar photos.

### What was fixed

Two decorative SVGs inside interactive elements were missing aria-hidden="true":

1. src/platform/pages/PlatformBlogIndex.jsx — featured article "Read article" arrow SVG (line 60) and standard card "Read" arrow SVG (line 147). Both added aria-hidden="true".
2. src/platform/components/landing/sections/FAQSection.jsx — FAQ accordion toggle plus/minus SVG (line 14). Added aria-hidden="true".

These SVGs are inside elements with visible text labels so they were not harmful, but the aria-hidden attribute is best practice for decorative icons inside interactive controls.

### Pre-existing lint errors (not introduced today)

7 lint problems existed before this task. The same 7 remain after (6 errors, 1 warning). None are image-related.

### SEO impact

Low direct SEO impact (no img tags = no alt text ranking signals). The fixes improve accessibility score which can indirectly affect Core Web Vitals. Real image alt text opportunities will come when actual photos are added to the site (studio shots, before/after car photos, glossmeter results).

### Recommendation for next content tasks

When writing the Ceramic Coating service page (Day 3), include image placeholders with specified alt text so the developer knows what to add. Example: `alt="Ceramic coating applied to black Hyundai Creta in Carmica studio, Pune"`.

---

## 2026-05-20

**Date:** May 20, 2026  
**Task:** Fix CRITICAL schema issues from audit  
**Status:** ✅ COMPLETE

### What was done

1. **Added BreadcrumbList schema to service pages** (4 pages)
   - `/services/ceramic-coating-pune`
   - `/services/car-detailing-pune`
   - `/services/paint-protection-pune`
   - `/services/car-wash-top-up-pune`
   - Files modified: `src/pages/services/*.jsx`

2. **Updated BlogPosting schema on blog articles** 
   - Changed from generic `Article` to `BlogPosting` type
   - Added image, publisher.logo fields for richer SERP snippets
   - File modified: `src/platform/components/blog/BlogPostRenderer.jsx`

3. **Added LocalBusiness schema variants to area pages** (8 pages)
   - Added `areaLocalBusinessSchema` function to `src/pages/areas/AreaPage.jsx`
   - Each area page now includes LocalBusiness + BreadcrumbList schemas
   - Specifies `areaServed` for each city/locality

4. **Added Service schema to all service pages** (4 pages)
   - Ceramic Coating, Car Detailing, Paint Protection, Car Wash Top-Up
   - Includes service name, description, provider, areaServed, priceRange
   - Enables service card SERP features + snippets
   - Files modified: `src/pages/services/*.jsx`

### Output saved
- Audit fixes committed to source code (above files)
- No new output files (schema injection via React components)

### SEO impact
- **Before:** 72/100 SEO score, schema coverage gaps on secondary pages
- **After:** Expected 80+/100 — breadcrumb schema enables Google to better understand site structure, BlogPosting enables article rich snippets, area LocalBusiness schema enables location-specific rankings

### Issues marked resolved
- ✅ CRITICAL: Missing BreadcrumbList schema on service/area pages
- ✅ CRITICAL: Missing BlogPosting schema on blog articles  
- ✅ CRITICAL: Missing LocalBusiness schema on area pages
- ✅ HIGH: Service schema on service pages (4 pages: ceramic coating, car detailing, paint protection, car wash top-up)

### Remaining HIGH priority issues (4)
1. **Image alt text audit** (1 hr) — Verify all images have descriptive alt tags
2. **Meta description CTAs** (1.5 hrs) — Confirm all have 140–160 char + CTA verb
3. **Internal link minimum** (1 hr) — Verify 2–3 internal links per page
4. **Title tag length audit** (30 min) — Confirm all under 65 chars mobile-friendly

### Remaining MEDIUM priority issues (5)
1. Meta description verification
2. Image alt text verification
3. Heading hierarchy check
4. Canonical tag verification
5. Robots/Sitemap verification

### Next task (2026-05-21)
**Image alt text audit** — Will take ~1 hour. 

Check all <img> tags across site for missing/generic alt text. Priority:
- Home.jsx hero section and glossmeter visuals
- Service page images
- Testimonial images
- Area page images

Quality standard: descriptive alt text that explains image context, not generic "image123.jpg"

After this, begin **Month 1 content creation:** Ceramic Coating service page (1500 words, target keyword: "ceramic coating Pune")

---

### Calendar alignment
- **Week 1 (May 19–25):** Audit fixes in progress — on track for Month 1 service page launch (May 26)
- **Month 1 priority:** Ceramic Coating, PPF, Paint Correction, Detailing Packages service pages
- **Content due Week 1:** Ceramic Coating service page (1500 words, target: ceramic coating Pune)

## 2026-05-29
- Current Day: 16
- Task Completed: Audit old site URL cannibalisation + www redirect fix
- Type: technical-fix
- Effort: 1 hour
- Output: vercel.json redirects updated
- Status: ✅ Complete
- Notes: Fixed 4 old WordPress URLs missing 301 redirects. Status codes found: /ceramic-coating/ (200), /graphene-coating-pune/ (200), /ceramic-coating-in-pune-worth-it/ (308 → /is-ceramic-coating-worth-it-india), /ceramic-coating-bikes/ (200). Updated vercel.json: (1) Changed /graphene-coating-pune → /articles/ceramic-coating-pune (was /services/ceramic-coating-pune). (2) Changed /ceramic-coating → /articles/ceramic-coating-pune (was /services/ceramic-coating-pune). (3) Added /ceramic-coating-bikes → /articles/ceramic-coating-pune (new redirect). (4) Verified www.carmica.in → carmica.in 301 redirect is in place (Vercel auto-handling). Canonical URL in constants/site.js correctly set to https://carmica.in (non-www). Build passes. These redirects will consolidate authority from old site to new site and eliminate GSC cannibalisation (currently showing 195 impressions for www vs 70 for non-www due to double-indexing). GSC property consolidation still needed (manual: add www property to SC or set preferred domain).

---


## 2026-06-01
- Current Day: 19
- Task Completed: Weekly performance check (fallback report) — Week 9 GSC metrics
- Type: performance-check
- Effort: 1 hour
- Output: output/rankings/week-9-report.json, output/rankings/week-9-summary.md, gsc-data.json updated
- Status: ✅ Complete
- Notes: Week 9 GSC (2026-05-04 to 2026-05-31): 9 clicks (+28.6% vs W8), 573 impressions (+59.6% — MAJOR growth), 1.57% CTR (-0.38pp), avg position 22.6. The +59.6% impression surge is driven entirely by the 6 location pages published Week 8 (Kalyani Nagar, Viman Nagar, Kharadi, Koregaon Park, Wagholi, Yerwada) being indexed and showing in results. Every location-specific keyword showing growth: Kharadi impressions +87.5%, Kalyani Nagar +180%, Wagholi +67%. Brand keyword 'carmica' RISING from pos 5.9 → 4.2 (+1.7 positions) — strong momentum toward top 3. CRITICAL BOTTLENECK: /articles/ceramic-coating-pune (flagship service page) still not indexed after 10+ days despite 10+ internal links pointing to it. Meanwhile old WordPress /graphene-coating-pune/ ranking at pos 3.1 with 37 impressions (better than our new pages). This indicates: (1) old site still active/cannibalising, (2) core service pages have indexing/crawl-budget issue, (3) Day 16 redirects may not be working. Mobile CTR (2.94%) far outperforming desktop (0.81%) — indicates mobile-first ranking emerging. Device breakdown: mobile 204 impressions (CTR 2.94%), desktop 369 impressions (CTR 0.81%). Top keywords: 'carmica auto detail' at #1 (9.52% CTR, 21 impressions), 'carmica' at #4.2 (5.71% CTR, 35 impressions). Easy wins: 'car ppf installation service in kharadi pune' at pos 11.7 with 15 impressions (one position bump = top 10). Location pages strategy confirmed working — next milestone is indexing core service pages and pushing emerging location clusters into top-10. Forecast: 650-750 impressions next week if trajectory holds. First page-1 entry expected within 2-3 weeks for money keywords.

---

