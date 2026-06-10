# SEO Audit Report — Carmica Auto Detail

---

## src/seo/models/ToyotaFortunerDetailingPune.jsx — 2026-05-19

**Keywords used:** primary: `Toyota Fortuner detailing Pune` | secondary: `Fortuner ceramic coating Pune`, `Fortuner PPF Pune`, `Toyota Fortuner paint protection Pune`, `Fortuner graphene coating Pune`

| Check | Status | Action Taken |
|-------|--------|--------------|
| Title tag | ✅ Present, 57 chars, contains primary keyword + brand | No change needed |
| Meta description | ⚠️ Fixed | Was 191 chars (too long) — trimmed to 150 chars with primary keyword and CTA |
| H1 | ✅ "Toyota Fortuner Detailing & Graphene Coating in Pune" — contains primary keyword | No change |
| H2 headings | ✅ 5 section headings covering all main topics | No change |
| Image alt text | ✅ N/A — no `<img>` tags (data-driven template) | — |
| Service schema (JSON-LD) | ❌ Added | Injected Service schema via new `meta.schema` field |
| FAQPage schema (JSON-LD) | ❌ Added | 4 FAQ items injected as FAQPage schema |
| Internal links | ⚠️ None | Not fixable in current pageData format — see manual items |
| Performance signals | ✅ N/A — no images | — |
| Primary keyword in title | ✅ Present | — |
| Primary keyword in H1 | ✅ Present | — |
| Primary keyword in meta | ✅ Present | — |
| Primary keyword in first 100 words | ✅ "Toyota Fortuner" + "Pune" in intro | — |
| Secondary keywords in body | ✅ All 4 secondary keywords appear naturally | — |

**Infrastructure changes (applies to all 100 SEO pages):**
- `SEOHead.jsx` — added `schema` prop; renders `<script type="application/ld+json">` inside Helmet when provided
- `SEOPageTemplate.jsx` — passes `meta.schema` to SEOHead

**Manual items:**
- [ ] Add internal links to related pages (graphene coating guide, PPF page, Kharadi area page) — not supported in current pageData string format; requires a new `type: 'links'` section or body paragraph with anchor tags
- [ ] Title tag appends "| Carmica" via SEOHead automatically — current pageData titles already end with "| Carmica" creating duplication ("Toyota Fortuner Detailing & Graphene Coating Pune | Carmica | Carmica"). Fix: strip the brand suffix from all 100 pageData titles so SEOHead handles it once.
- [ ] Add `og:image` meta tag with a Fortuner-specific image once photo assets are available
