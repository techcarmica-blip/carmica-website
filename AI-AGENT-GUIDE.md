# AI Agent Content Guide — Carmica Website

This guide tells you exactly how to publish new blog posts and landing pages on the Carmica website. No React code changes are needed. You only write JSON files and update one registry file.

---

## How the Platform Works

Content lives in `public/content/`. Vercel serves these files as static JSON. The React app fetches them at runtime.

**The workflow to publish anything:**

1. Write a JSON file in the correct folder (`public/content/blog/` or `public/content/landing/`)
2. Add an entry to `public/content/manifest.json`
3. Commit and push to `main` (or the active branch)
4. Vercel redeploys — content is live within ~30 seconds

No component files need to change. No imports need to be added.

---

## Publishing a Blog Post

### Step 1 — Create the JSON file

**File path:** `public/content/blog/[your-slug].json`

Slug rules:
- Lowercase letters, numbers, and hyphens only
- No spaces, no underscores, no special characters
- Examples: `ceramic-coating-vs-wax`, `how-to-wash-a-coated-car`, `monsoon-car-care-pune`

### Step 2 — Update manifest.json

Open `public/content/manifest.json` and add an entry to the `"blog"` array:

```json
{
  "slug": "your-slug",
  "title": "Your Post Title",
  "excerpt": "1–2 sentence summary shown on the articles listing page.",
  "date": "May 2, 2025",
  "readTime": "5 min read",
  "tags": ["tag-one", "tag-two"]
}
```

The manifest entry is used only for the listing page (`/articles`). The full post content is only fetched when a user opens the post URL.

### Step 3 — Push and deploy

The post will be live at `/articles/[your-slug]`.

---

## Publishing a Landing Page

### Step 1 — Create the JSON file

**File path:** `public/content/landing/[your-slug].json`

### Step 2 — Update manifest.json

Add an entry to the `"landing"` array:

```json
{
  "slug": "your-slug",
  "title": "Internal title (not shown publicly)",
  "description": "What this landing page is for (for your tracking)",
  "active": true
}
```

### Step 3 — Push and deploy

The page will be live at `/lp/[your-slug]`.

---

## Blog Post JSON — Full Reference

```json
{
  "type": "blog",
  "slug": "your-slug",

  "meta": {
    "title": "Browser tab title",
    "seoTitle": "Full SEO title — keep under 60 characters",
    "description": "Meta description — keep under 155 characters. This appears in Google search results.",
    "keywords": ["keyword one", "keyword two", "keyword three"],
    "canonical": "/articles/your-slug",
    "publishedDate": "2025-05-02",
    "modifiedDate": "2025-05-02"
  },

  "header": {
    "eyebrow": "Short category label — e.g. 'Car Care Guide', 'Maintenance Tips'",
    "title": "Main H1 heading — the post title as it appears on the page",
    "excerpt": "1–2 sentences. Shown under the title and on the listing card.",
    "date": "May 2, 2025",
    "readTime": "7 min read",
    "author": {
      "name": "Carmica Studio",
      "location": "New Kalyani Nagar, Pune"
    },
    "tags": ["ceramic coating", "maintenance"]
  },

  "sections": [
    // See block types below
  ],

  "cta": {
    "heading": "End-of-post CTA heading",
    "body": "Supporting sentence. Keep it under 2 lines.",
    "buttonLabel": "Book Free Gloss Check →",
    "whatsappMessage": "Hi, I read your post on [topic] and would like to book a free gloss check."
  }
}
```

### Blog Section Block Types

All `sections` items are objects with a `"type"` field. Supported types:

#### `heading`
```json
{ "type": "heading", "level": 2, "text": "Section Heading" }
```
- `level`: `2` or `3` (maps to `<h2>` / `<h3>`)

#### `paragraph`
```json
{ "type": "paragraph", "text": "Body copy goes here. Can be multiple sentences." }
```

#### `list`
```json
{
  "type": "list",
  "style": "unordered",
  "items": ["Item one", "Item two", "Item three"]
}
```
- `style`: `"unordered"` (bullet) or `"ordered"` (numbered)

#### `callout`
```json
{
  "type": "callout",
  "variant": "tip",
  "text": "Important information highlighted in a styled box."
}
```
- `variant`: `"tip"` (gold), `"warning"` (amber), `"info"` (blue)

#### `table`
```json
{
  "type": "table",
  "headers": ["Column A", "Column B", "Column C"],
  "rows": [
    ["Row 1 Col A", "Row 1 Col B", "Row 1 Col C"],
    ["Row 2 Col A", "Row 2 Col B", "Row 2 Col C"]
  ]
}
```

#### `cta_inline`
```json
{
  "type": "cta_inline",
  "heading": "CTA heading",
  "body": "Supporting text for the inline CTA.",
  "buttonLabel": "Book on WhatsApp",
  "whatsappMessage": "Hi, I'd like to book from this article."
}
```
Use at key decision points within the article. Not just at the end.

---

## Landing Page JSON — Full Reference

```json
{
  "type": "landing",
  "slug": "your-slug",

  "meta": {
    "title": "Browser tab title",
    "seoTitle": "Full SEO title — keep under 60 characters",
    "description": "Meta description — keep under 155 characters",
    "canonical": "/lp/your-slug",
    "noindex": false
  },

  "sections": [
    // See section types below
  ]
}
```

Set `"noindex": true` for test pages or private campaign pages you don't want Google to index.

### Landing Page Section Types

#### `hero` — Required, always first
```json
{
  "type": "hero",
  "eyebrow": "Short label above the headline — e.g. 'Limited Offer — May 2025'",
  "headline": "Main H1 — the offer or hook in plain language",
  "subheadline": "1–2 sentence supporting statement with a proof point",
  "ctaPrimary": {
    "label": "Book on WhatsApp",
    "whatsappMessage": "Hi, I saw [offer name] and would like to book."
  },
  "ctaSecondary": {
    "label": "See Plans",
    "href": "/plans"
  },
  "trustBadges": ["Badge One", "Badge Two", "Badge Three"]
}
```
- `ctaSecondary.href` can be an internal path (`"/plans"`) or an anchor (`"#what-you-get"`)
- `trustBadges` are short 1–3 word labels. Recommended limit: 3–4.

#### `problem`
```json
{
  "type": "problem",
  "eyebrow": "Optional category label",
  "heading": "H2 heading for this section",
  "paragraphs": [
    "First paragraph text.",
    "Second paragraph text."
  ]
}
```

#### `features`
```json
{
  "type": "features",
  "eyebrow": "Optional label",
  "heading": "Section H2 heading",
  "items": [
    {
      "title": "Feature title",
      "description": "1–2 sentence description.",
      "icon": "star"
    }
  ]
}
```
Valid `icon` values: `"star"`, `"shield"`, `"check"`, `"document"`, `"zap"`, `"clock"`

The features section uses the ID `what-you-get` — use `"#what-you-get"` in `ctaSecondary.href` to scroll to it.

#### `steps`
```json
{
  "type": "steps",
  "eyebrow": "Optional label",
  "heading": "Section H2 heading",
  "steps": [
    {
      "number": "01",
      "title": "Step title",
      "body": "Step description."
    }
  ]
}
```
- `number` is a display string — use `"01"`, `"02"`, `"03"` etc.

#### `testimonials`
```json
{
  "type": "testimonials",
  "heading": "Section H2 heading",
  "items": [
    {
      "quote": "The testimonial text without quotation marks.",
      "name": "First name + last initial — e.g. Rahul M.",
      "car": "Car make and model — e.g. Toyota Fortuner",
      "area": "Pune area — e.g. Koregaon Park",
      "beforeGU": 68,
      "afterGU": 91
    }
  ]
}
```
- `beforeGU` and `afterGU` are optional. If both are provided, a before/after GU display renders in the card.
- If no GU data is available, set both to `null`.

#### `pricing`
```json
{
  "type": "pricing",
  "heading": "Section H2 heading",
  "note": "Optional context line under the heading",
  "plans": [
    {
      "name": "Plan Name",
      "price": "₹14,999",
      "priceNote": "+ GST/year",
      "features": [
        "Feature description one",
        "Feature description two"
      ],
      "featured": false
    }
  ]
}
```
- Set `"featured": true` on the plan you want highlighted with a border and "Most Popular" label.

#### `faq`
```json
{
  "type": "faq",
  "heading": "Section H2 heading",
  "items": [
    {
      "q": "Question text?",
      "a": "Answer text. Can be multiple sentences."
    }
  ]
}
```
FAQs render as an accordion (click to expand). Recommended: 4–7 questions.

#### `cta_banner` — Recommended as the last section
```json
{
  "type": "cta_banner",
  "heading": "Final CTA heading",
  "body": "Supporting text. 1–2 sentences.",
  "buttonLabel": "Book Free Gloss Check →",
  "whatsappMessage": "Hi, I'd like to book from the [page name] page."
}
```

---

## manifest.json Reference

```json
{
  "blog": [
    {
      "slug": "your-blog-slug",
      "title": "Post title shown on the listing card",
      "excerpt": "1–2 sentence summary shown on the listing card.",
      "date": "May 2, 2025",
      "readTime": "7 min read",
      "tags": ["tag-one", "tag-two"]
    }
  ],
  "landing": [
    {
      "slug": "your-landing-slug",
      "title": "Internal label for tracking",
      "description": "Purpose note for your own reference",
      "active": true
    }
  ]
}
```

**Important:** The `blog` array order in `manifest.json` determines the display order on the `/articles` listing page. Most recent post should be first.

---

## Rules and Constraints

### Slugs
- Only lowercase letters (`a-z`), numbers (`0-9`), and hyphens (`-`)
- No spaces, underscores, dots, or special characters
- Must match exactly between the filename and the `"slug"` field in the JSON
- Must match exactly in the `manifest.json` entry
- Example valid slugs: `ceramic-coating-guide`, `free-gloss-check-pune-2025`, `monsoon-care-tips`
- Example invalid slugs: `Ceramic Coating Guide`, `free_gloss_check`, `monsoon-care-tips!`

### Dates
- `meta.publishedDate` and `meta.modifiedDate`: ISO format `YYYY-MM-DD`
- `header.date` (blog) and `date` (manifest): Human-readable, e.g. `"May 2, 2025"`

### SEO Fields
- `seoTitle`: Keep under 60 characters. Include the primary keyword and "Carmica" or "Pune" where natural.
- `description`: Keep under 155 characters. Should be a complete sentence that reads well in a search snippet.
- `canonical`: Always `/articles/[slug]` for blog posts, `/lp/[slug]` for landing pages

### WhatsApp Messages
- Write in first person from the visitor's perspective: `"Hi, I read your article on..."` not `"User is interested in..."`
- Include context about where the message is coming from: article title, landing page name, or specific offer
- Keep under 200 characters — long messages look bad in WhatsApp previews
- Always start with `"Hi"` — consistent with existing site copy

### Content Quality
- Every blog post must have at least 3 `sections` entries and a `cta` block
- Every landing page must start with a `hero` section and end with a `cta_banner` section
- Testimonials: Use realistic Indian names and Pune areas. Use real-looking GU numbers (before: 60–75, after: 88–95)
- Pricing: Keep in sync with `src/data/plans.js` — do not invent prices that differ from the main plans page
- The WhatsApp number is already configured in the codebase — do not add a phone number to JSON content

---

## File Structure Summary

```
public/
└── content/
    ├── manifest.json          ← Update this every time you add content
    ├── blog/
    │   └── [slug].json        ← One file per blog post
    └── landing/
        └── [slug].json        ← One file per landing page

src/platform/                  ← Do not edit these files for content work
    components/
    hooks/
    pages/
```

---

## URLs After Deployment

| Content Type | File Location | Live URL |
|---|---|---|
| Blog post | `public/content/blog/my-post.json` | `carmica.in/articles/my-post` |
| Landing page | `public/content/landing/my-page.json` | `carmica.in/lp/my-page` |
| Articles index | (reads manifest.json) | `carmica.in/articles` |

---

## Complete Example — Blog Post

See `public/content/blog/guide-to-ceramic-coating-maintenance.json` for a complete working example covering all block types.

## Complete Example — Landing Page

See `public/content/landing/free-gloss-check.json` for a complete working example covering all section types.
