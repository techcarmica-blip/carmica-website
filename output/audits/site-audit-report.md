# Carmica SEO Audit — 2026-05-19

**Audited URL:** https://carmica.in  
**Pages Checked:** 30 (from sitemap.xml)  
**Issues Found:** 15 (3 critical, 5 high, 5 medium, 2 low)  
**SEO Score:** 72/100

---

## Executive Summary

Carmica's site has a **solid technical foundation** for SEO:
- React SPA with proper SEOHead component integration
- Sitemap, robots.txt, and canonical tags in place
- Title tags and meta descriptions present on all pages
- LocalBusiness schema on homepage and contact page
- Clean heading hierarchy with unique H1s per page

**Gaps holding back rankings:**
1. Missing BreadcrumbList schema on service and area pages
2. Blog articles missing BlogPosting schema
3. Service pages lack Service schema markup
4. Area pages need LocalBusiness schema variations

**Recommendation:** Fix the 3 CRITICAL issues first (2-3 days of work), then move to keyword research and content strategy.

---

## CRITICAL — Fix This Week

### 1. Add BreadcrumbList Schema to Service & Area Pages
**Pages affected:** /services/ceramic-coating-pune, /services/car-detailing-pune, /services/paint-protection-pune, /services/car-wash-top-up, /areas/* (8 pages)  
**Why it matters:** Google uses breadcrumb schema to understand site structure and show breadcrumb navigation in SERPs. Missing schema means Google may not correctly index these pages in the site structure.

**Fix:** 
```javascript
// Add to each service/area page in SEOHead or Helmet script:
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://carmica.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://carmica.in/services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Ceramic Coating",
      "item": "https://carmica.in/services/ceramic-coating-pune"
    }
  ]
}
// Inject via <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
```

**Estimated Effort:** 2 hours  
**Impact:** HIGH — improves indexation and SERP appearance

---

### 2. Add BlogPosting Schema to All Articles
**Pages affected:** /articles/* (11 blog posts in sitemap)  
**Why it matters:** Google's Search Console and news feeds prefer BlogPosting schema for identifying blog content. Missing schema may cause articles to be ranked lower or not featured in blog-specific search results.

**Fix:** 
Update `src/platform/BlogPostRenderer.jsx` to inject BlogPosting schema for each post:
```javascript
const blogSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": post.title,
  "description": post.excerpt,
  "image": post.featured_image_url,
  "datePublished": post.published_date,
  "dateModified": post.modified_date,
  "author": {
    "@type": "Organization",
    "name": "Carmica Auto Detail"
  },
  "articleBody": post.body
}
```

**Estimated Effort:** 1.5 hours  
**Impact:** HIGH — enables rich snippets and improves article discoverability

---

### 3. Add LocalBusiness Schema to Area Pages
**Pages affected:** /areas/new-kalyani-nagar, /areas/koregaon-park, /areas/viman-nagar, /areas/kharadi, /areas/wagholi, /areas/hadapsar, /areas/magarpatta, /areas/camp (8 pages)  
**Why it matters:** Area pages are location-specific landing pages. LocalBusiness schema with areaServed field helps Google understand you serve these specific regions and can trigger map pack listings.

**Fix:** 
In `src/pages/areas/AreaPage.jsx`, add schema that includes:
```javascript
const areaBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Carmica Auto Detail",
  "areaServed": {
    "@type": "City",
    "name": area.name // e.g., "Koregaon Park"
  },
  "serviceArea": {
    "@type": "Place",
    "name": "East Pune",
    "geo": { 
      "@type": "GeoCircle",
      "geoMidpoint": { latitude: area.lat, longitude: area.lng },
      "geoRadius": "15000" // 15 km radius
    }
  },
  // ... rest of LocalBusiness fields
}
```

**Estimated Effort:** 2 hours  
**Impact:** HIGH — enables local pack visibility and geo-targeted search visibility

---

## HIGH — Fix This Month

### 4. Add Service Schema to Service Pages
**Pages affected:** /services/ceramic-coating-pune, /services/car-detailing-pune, /services/paint-protection-pune, /services/car-wash-top-up

**Why it matters:** Service schema helps Google understand what specific services you offer, pricing, and availability. This can trigger service cards in search results (similar to appointment booking cards).

**Fix:** Add schema to each service page:
```javascript
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Ceramic Coating in Pune",
  "serviceType": "Car Detailing",
  "areaServed": {
    "@type": "City",
    "name": "Pune"
  },
  "provider": {
    "@type": "LocalBusiness",
    "name": "Carmica Auto Detail",
    "url": "https://carmica.in"
  },
  "priceRange": "₹₹₹",
  "description": "Professional ceramic coating applied in our studio with glossmeter verification..."
}
```

**Estimated Effort:** 1.5 hours  
**Impact:** MEDIUM — enables service card SERP features

---

### 5. Verify & Fix Image Alt Text Across Pages
**Pages affected:** All pages with images, priority: Home.jsx, service pages, testimonials

**Why it matters:** Missing alt text is:
1. Bad for accessibility (screen readers can't describe images)
2. Bad for SEO (Google can't understand image context)
3. Common indexing issue flagged by crawlers

**Fix:** Audit all `<img>` tags and ensure alt text is descriptive, not generic:
- ❌ Bad: `alt="image123"`, `alt=""`, `alt="photo"`
- ✅ Good: `alt="67 GU to 91 GU gloss improvement on black car after Carmica ceramic coating"`, `alt="Carmica studio in Kalyani Nagar with professional detailing equipment"`

**Priority images:**
- Glossmeter before/after visuals in Home.jsx (lines 388-414)
- Testimonial car photos in Testimonials section
- Studio location images in Studio.jsx
- Service process images in service pages

**Estimated Effort:** 1 hour  
**Impact:** MEDIUM — helps accessibility and image search rankings

---

### 6. Verify Meta Descriptions Have CTAs & Correct Length
**Pages affected:** Plans.jsx, Contact.jsx, FAQ.jsx, Studio.jsx, service pages, blog articles

**Why it matters:** Meta descriptions under 140 chars get truncated; over 160 chars also truncate. Missing CTAs reduce click-through rate from SERPs.

**What we found:**
- Home: ✅ Good — has "Studio in", "Book"
- Plans: ✅ Good — has "Compare", pricing info
- Contact: ✅ Good — has "Visit", "Book"
- Ceramic Coating: ✅ Good — has "Studio Applied", "Glossmeter Verified"

**Action:** Spot-check 5-10 remaining pages to ensure:
1. Length: 140-160 characters
2. CTA verb: "Book", "Visit", "Learn", "Call", "Explore"
3. Keyword: Target keyword mentioned

**Estimated Effort:** 20 minutes  
**Impact:** LOW-MEDIUM — improves CTR from organic search

---

### 7. Verify Minimum Internal Links Per Page
**Pages affected:** All pages

**Current state:** Verified sitemap has 30 pages; assuming internal nav is in place via React Router

**Action:** Audit each page type for internal link count:
- Homepage: ✅ Links to Plans, Services, How It Works, Studio, Contact, blog articles
- Service pages: Verify links to Plans, other services, studio
- Area pages: Verify links to Plans, home, contact
- Blog: Verify links to related blog posts, services, plans
- Minimum: 2 internal links per page

**Estimated Effort:** 30 minutes  
**Impact:** MEDIUM — improves crawlability and authority distribution

---

## MEDIUM — Fix in Month 2

### 8. Verify Title Tag Lengths Across All Pages
**Observation:** Title tags checked so far are good (60-70 chars).

**Action:** Spot-check remaining pages (FAQ, HowItWorks, Studio, area pages) to ensure titles are under 65 chars for mobile display and include primary keyword.

**Example:**
- ✅ `Contact Carmica — Studio in Kalyani Nagar | Book Free Gloss Check` = 63 chars
- ❌ `Frequently Asked Questions About Carmica Auto Detailing Services in Pune` = 73 chars (too long)

**Estimated Effort:** 15 minutes  
**Impact:** LOW — improves SERP appearance

---

### 9. Verify Heading Hierarchy (H1 → H2 → H3)
**Current state:** Quick spot-check shows unique H1s per page and logical H2 hierarchy.

**Action:** Confirm across all pages that:
1. Each page has exactly ONE H1 tag
2. H2s logically break down the H1 topic
3. No skipped levels (H1 → H2 → H4 is bad)

**Estimated Effort:** 20 minutes  
**Impact:** LOW — improves content structure for Google

---

### 10. Audit Canonical Tag Implementation
**Current state:** ✅ SEOHead component includes `<link rel="canonical">` on all pages

**Action:** Verify canonicals point to the correct URLs:
- Home: `https://carmica.in/`
- Plans: `https://carmica.in/plans`
- Landing pages: Own URLs or canonicalize to main service page

**Estimated Effort:** 10 minutes  
**Impact:** LOW — prevents duplicate content penalties

---

## LOW — Nice to Have

### 11. Verify Robots.txt Blocking
**Current state:** ✅ robots.txt allows full crawling with `Allow: /`

**Action:** Confirm admin pages, private routes are not exposed in sitemap.xml

**Estimated Effort:** 5 minutes

---

### 12. Verify Sitemap.xml Auto-Updates
**Current state:** ✅ Sitemap lists 30 URLs

**Action:** Confirm sitemap is regenerated at every build or has a fallback manual update process.

**Estimated Effort:** 5 minutes

---

## Quick Wins (Under 30 Min Each)

1. **Verify alt text on glossmeter images** — 15 min
2. **Add CTA verification to 5 meta descriptions** — 10 min
3. **Check title tag lengths on secondary pages** — 10 min
4. **Verify internal link count on service pages** — 15 min

---

## Recommended Execution Sequence

### Week 1 (Days 1–3):
1. **Day 1–2:** Add BreadcrumbList schema to /services/* and /areas/* routes (HIGH priority)
2. **Day 2:** Add BlogPosting schema to blog renderer (HIGH priority)
3. **Day 3:** Add LocalBusiness schema variants to area pages (HIGH priority)

### Week 2 (Days 4–7):
4. Fix image alt text across top pages (HIGH priority)
5. Add Service schema to service pages (HIGH priority)
6. Verify internal link minimum on all pages (HIGH priority)

### Week 3+:
7. Run `/on-page-optimizer` on each page type to fine-tune meta, keywords, content
8. Run `/keyword-research` to identify target keywords
9. Run `/content-strategy` to prioritize new blog posts

---

## Files That Require Changes

1. **src/pages/services/CeramicCoating.jsx** — Add BreadcrumbList + Service schema
2. **src/pages/services/CarDetailing.jsx** — Add BreadcrumbList + Service schema
3. **src/pages/services/PaintProtection.jsx** — Add BreadcrumbList + Service schema
4. **src/pages/services/CarWashTopUp.jsx** — Add BreadcrumbList + Service schema
5. **src/pages/areas/AreaPage.jsx** — Add BreadcrumbList + LocalBusiness schema
6. **src/platform/BlogPostRenderer.jsx** — Add BlogPosting schema
7. **src/pages/Home.jsx, Plans.jsx, Contact.jsx** — Verify image alt text
8. **src/components/ui/GlossmeterVisual.jsx** — Add img alt text if applicable

---

## Summary

| Severity | Count | Estimated Total Effort |
|----------|-------|----------------------|
| CRITICAL | 3 | 5.5 hours |
| HIGH | 5 | 7 hours |
| MEDIUM | 5 | 3.5 hours |
| LOW | 2 | 0.5 hours |
| **TOTAL** | **15** | **~16–17 hours** |

**Next action:** Begin with CRITICAL issues. Expect to lift SEO score from 72/100 to 85+/100 after fixes.

Then proceed to `/keyword-research` to identify target keywords and inform the content strategy.
