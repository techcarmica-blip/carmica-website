# page-auditor

## Purpose
Run a complete on-page SEO audit on a single page.
Returns a scored checklist with specific fixes — not vague suggestions.

## Input
- Page HTML or URL (fetch if URL provided)
- Target keyword for this page

## Audit Checklist

### Title Tag (20 points)
- [ ] Exists: +5
- [ ] Under 60 characters: +5
- [ ] Contains primary keyword: +5
- [ ] Keyword in first 40 chars: +5

### Meta Description (15 points)
- [ ] Exists: +5
- [ ] 150-160 characters: +5
- [ ] Contains primary keyword + CTA: +5

### H1 Tag (15 points)
- [ ] Exactly one H1: +5
- [ ] Contains primary keyword: +5
- [ ] Different from title tag: +5

### Heading Structure (10 points)
- [ ] H2s present (minimum 3): +4
- [ ] H2s contain secondary keywords: +3
- [ ] No heading hierarchy violations (H3 without H2): +3

### Content (20 points)
- [ ] Word count 1200+ (service page) or 600+ (blog/location): +5
- [ ] Primary keyword in first 100 words: +5
- [ ] Keyword density 1-2%: +5
- [ ] No keyword stuffing over 3%: +5

### Images (10 points)
- [ ] All images have alt text: +5
- [ ] Alt text contains keywords naturally: +5

### Internal Links (10 points)
- [ ] Minimum 2 internal links: +5
- [ ] Anchor text is descriptive (not "click here"): +5

### Schema (10 points)
- [ ] Schema markup present: +5
- [ ] Correct schema type for page: +5
- [ ] No schema errors: +0 (flag only)

### Local SEO (10 points — service/location pages only)
- [ ] "Pune" mentioned in body: +4
- [ ] NAP (Name, Address, Phone) present: +3
- [ ] Local context in content: +3

## Scoring
90-100: Excellent — minor tweaks only
70-89: Good — fix medium issues
50-69: Needs work — significant optimization required
Under 50: Poor — full rewrite recommended

## Output Format
Return as JSON:
{
  "page_url": "string",
  "target_keyword": "string",
  "total_score": N,
  "grade": "Excellent|Good|Needs Work|Poor",
  "checks": {
    "title_tag": { "score": N, "max": 20, "issues": [], "fixes": [] },
    "meta_description": { "score": N, "max": 15, "issues": [], "fixes": [] },
    "h1": { "score": N, "max": 15, "issues": [], "fixes": [] },
    "headings": { "score": N, "max": 10, "issues": [], "fixes": [] },
    "content": { "score": N, "max": 20, "issues": [], "fixes": [] },
    "images": { "score": N, "max": 10, "issues": [], "fixes": [] },
    "internal_links": { "score": N, "max": 10, "issues": [], "fixes": [] },
    "schema": { "score": N, "max": 10, "issues": [], "fixes": [] },
    "local_seo": { "score": N, "max": 10, "issues": [], "fixes": [] }
  },
  "priority_fixes": ["top 3 fixes that will have most impact"],
  "estimated_improvement": "score after fixing priority issues"
}
