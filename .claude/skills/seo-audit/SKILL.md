# SEO Audit Agent

## What this skill does
Technical SEO auditor for carmica.in. Crawls the site, checks every page for
critical issues blocking Google, and outputs a prioritized fix list with exact actions.
Saves `output/audits/site-audit.json` and `output/audits/site-audit-report.md`.

## Skills used internally
- page-auditor
- schema-injector

---

## Step 1 — Parse input

If a URL is passed as argument, use it. Otherwise default to `https://carmica.in`.

---

## Step 2 — Technical crawl

Web fetch the homepage. Extract all internal links. For each linked page:
- Does it load? (flag 404s, redirect loops)
- Is HTTPS used?
- Is there a viewport meta tag (mobile-friendly check)?
- Is there a canonical tag? Does it point to itself or somewhere else?

Also check:
- `https://carmica.in/robots.txt` — is it blocking anything important?
- `https://carmica.in/sitemap.xml` — does it exist? How many URLs?

---

## Step 3 — Per-page audit (page-auditor logic)

For each page found, score across 9 categories:
- Title tag (exists, 50–60 chars, contains keyword)
- Meta description (exists, 140–160 chars, has CTA)
- H1 (exactly one, contains keyword)
- Heading structure (H2s present, logical hierarchy)
- Content (word count, keyword in first 100 words, density 1–2%)
- Images (all have alt text)
- Internal links (minimum 2)
- Schema markup (correct type for page)
- Local SEO (Pune mentioned, NAP present on contact/homepage)

---

## Step 4 — Duplicate check

Across all pages, flag:
- Duplicate title tags
- Duplicate meta descriptions
- Pages targeting the same keyword (duplicate targeting)

---

## Step 5 — Schema audit (schema-injector logic)

Check each page type for correct schema:
- Homepage / Contact: LocalBusiness (AutoRepair type)
- Service pages: Service schema
- FAQ sections: FAQPage schema
- All pages: BreadcrumbList

Flag missing schemas as HIGH severity issues.

---

## Step 6 — Severity classification

For every issue found, assign:
- **CRITICAL** — blocks indexing or ranking entirely (fix this week)
- **HIGH** — significantly hurts ranking (fix this month)
- **MEDIUM** — missed opportunity (fix in Month 2)
- **LOW** — nice to have (fix when time permits)

---

## Step 7 — Save outputs

### `output/audits/site-audit.json`
```json
{
  "audited_url": "string",
  "audit_date": "YYYY-MM-DD",
  "pages_checked": N,
  "issues": [
    {
      "page": "url",
      "issue": "description",
      "severity": "CRITICAL|HIGH|MEDIUM|LOW",
      "fix": "exact action to take",
      "estimated_effort": "30min|2hrs|half-day"
    }
  ],
  "quick_wins": ["fixes under 30 min"],
  "critical_count": N,
  "high_count": N,
  "medium_count": N,
  "low_count": N
}
```

### `output/audits/site-audit-report.md`
Human-readable version grouped by severity:

```markdown
# Carmica SEO Audit — [date]
**Pages checked:** N | **Issues:** N (C critical, H high, M medium, L low)

## CRITICAL — Fix This Week
[issues + exact fixes]

## HIGH — Fix This Month
[issues + exact fixes]

## Quick Wins (under 30 min)
[list]
```

Print summary to user:
```
✅ Audit saved to output/audits/

Pages checked: N
Issues: N critical | N high | N medium | N low
Quick wins: N (under 30 min each)

Top 3 critical fixes:
1. [fix]
2. [fix]
3. [fix]
```

---

## Constraints
- Every issue must include an exact fix — not vague suggestions
- effort estimate required for every issue
- Do not modify any source files
- Run page-auditor logic on minimum 5 core pages
