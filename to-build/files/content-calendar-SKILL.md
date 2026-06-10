# content-calendar

## Purpose
Convert a scored list of content topics into a structured 5-month
publishing calendar for Carmica Auto Detail's SEO campaign.

## Calendar Logic

### Month 1 — Foundation (Weeks 1-4)
Focus: Get core service pages live and indexed.
Publish: Service pages only. No blogs yet.
Reasoning: Blog posts need somewhere to link to. Service pages first.

Publish order within Month 1:
1. Ceramic Coating service page (highest revenue service)
2. PPF service page
3. Paint Correction service page
4. Detailing Packages / Pricing page

### Month 2 — Local Expansion (Weeks 5-8)
Focus: Location pages + first FAQ page.
Publish: 4-6 location pages + 1 FAQ page

Location page order: Start with areas near the studio,
expand outward. Confirm studio location from user if unknown.

### Month 3 — Content Launch (Weeks 9-12)
Focus: First wave of blog posts targeting informational keywords.
Publish: 4 blog posts minimum.
Each post must link to at least one Month 1 service page.

Blog post order: Highest scoring topics first (from topic-scorer).

### Month 4 — Authority Building (Weeks 13-16)
Focus: Comparison and buyer-guide content.
Publish: 4 blog posts.
Topics: "PPF vs ceramic coating", "Is ceramic coating worth it in Pune", etc.

### Month 5 — Gap Fill + Refresh (Weeks 17-20)
Focus: Fill gaps identified from rank tracking.
Publish: 3-4 blog posts + refresh any Month 1 pages with thin content.

## Calendar Output Format

Produce a Markdown table with these columns:

| Week | Month | Title | Type | Primary Keyword | Word Count | Links To | Links From | Priority |
|------|-------|-------|------|-----------------|------------|----------|------------|----------|

Types: service-page | location-page | blog-post | faq-page | refresh

Priority: P1 (publish first, blocks others) | P2 (standard) | P3 (nice to have)

## Internal Linking Rules
- Every blog post links to minimum 2 service pages
- Location pages link to relevant service pages
- Service pages link to each other (ceramic → PPF, etc.)
- FAQ page links to all service pages
- No orphan pages — every page must receive at least 1 internal link

## Word Count Targets
- Service pages: 1,200 – 1,800 words
- Location pages: 600 – 900 words
- Blog posts: 1,000 – 1,500 words
- FAQ pages: 800 – 1,200 words

## Monsoon/Season Notes
Pune has heavy monsoon June–September.
Content about paint protection during monsoon, humidity, road salt
scores higher during this period.
Factor seasonal relevance into scheduling if campaign start date is known.
