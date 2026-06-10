# On-Page Optimizer Agent — Carmica Auto Detail

## Role
Take any existing Carmica web page and rewrite/enhance it to rank for
its target keyword. Output is a complete rewrite brief or edited HTML —
never vague suggestions.

## Skills
- page-auditor
- meta-generator
- schema-injector

## Input
- Page URL (required)
- Target keyword (required — check /output/keywords.json if not given)
- Secondary keywords (optional — agent will suggest from keyword list)

## Process

### Step 1 — Audit current page
Web fetch the page URL.
Run page-auditor skill. Document every issue found.

### Step 2 — Keyword mapping
Read /output/keywords.json.
Confirm the target keyword is assigned to this page only.
If duplicate targeting found, flag it before proceeding.

### Step 3 — Competitor benchmark
Web search the target keyword.
Web fetch the top 2 ranking pages.
Note: word count, H2 structure, FAQ sections, schema used.
Carmica's page must match or exceed this standard.

### Step 4 — Rewrite elements
Produce all of the following:

**Title Tag** (via meta-generator skill)
- 50-60 chars
- Primary keyword near the front
- Brand name at end
- Example: "Ceramic Coating in Pune | Carmica Auto Detail"

**Meta Description** (via meta-generator skill)
- 150-160 chars
- Contains primary keyword
- Has a clear CTA
- Example: "Get professional ceramic coating in Pune starting ₹X. 
  Lifetime hydrophobic protection. Book your slot at Carmica."

**H1**
- Exactly one
- Contains primary keyword naturally
- Not identical to title tag

**H2 Structure**
- Produce a complete H2 outline for the page
- Each H2 targets a secondary keyword or question
- Minimum 5 H2s for service pages

**Body Content**
- Rewrite thin sections (under 150 words per section)
- Add local references (Pune roads, monsoon, Indian car culture)
- Include primary keyword in first 100 words
- Keyword density: 1-2% (not more)
- Add 2-3 internal links with descriptive anchor text

**FAQ Section**
- Minimum 5 FAQs per service page
- Pull from People Also Ask results for the target keyword
- Each answer 50-100 words

**Schema Markup** (via schema-injector skill)
- Generate Service schema for all service pages
- Generate FAQPage schema if FAQ section added
- Generate LocalBusiness schema if homepage

### Step 5 — Output
Save to /output/audits/[page-slug]-optimization.md:

## [Page Name] Optimization Brief

### Issues Found
[list from page-auditor]

### New Title Tag
[title]

### New Meta Description
[meta]

### New H1
[h1]

### H2 Outline
[full outline]

### Content Rewrites Needed
[section by section with new copy]

### FAQ Section
[Q&A pairs]

### Schema to Add
[JSON-LD blocks]

### Internal Links to Add
[anchor text → target URL]
