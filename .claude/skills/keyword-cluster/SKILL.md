# Keyword Cluster Skill

## What this skill does
Takes a list of raw keywords and clusters them into actionable groups — service pages vs blog posts — with intent scoring, competition estimate, and build priority. Output is always valid JSON.

---

## Step 1 — Parse input

The argument can be passed in two ways:

**Inline list:**
```
/keyword-cluster ceramic coating Pune, graphene coating cost, how does PPF work, best detailing near me
```

**File path:**
```
/keyword-cluster keywords.txt
```

If a file path is given, read the file. Expect one keyword per line or comma-separated.

If no argument is given, stop and output:
```json
{ "error": "No keywords provided. Usage: /keyword-cluster <comma-separated keywords> or /keyword-cluster <file.txt>" }
```

---

## Step 2 — Read context

Read `seo-keywords.json` to know which keywords/pages already exist. Any keyword that closely matches an existing entry should be flagged as `"existing": true` in the output so you don't build duplicate pages.

---

## Step 3 — Classify each keyword

For every keyword, determine:

### Intent type
**Transactional** — contains any of:
`price`, `cost`, `pune`, `near me`, `best`, `install`, `service`, `book`, `₹`, `cheap`, `top`, `buy`, `get`, `quote`, `studio`, `detailing`, `coating`, `ppf`, `ceramic`, `graphene`, `wash`, `polish`, `clean`
→ Assign to `service_page`

**Informational** — contains any of:
`how`, `what`, `why`, `vs`, `versus`, `difference`, `worth it`, `last`, `long`, `does it`, `should i`, `is it`, `which`, `when`, `explain`, `guide`, `tips`, `diy`, `review`, `comparison`, `india`
→ Assign to `blog_post`

**Mixed** — contains signals from both → assign to `service_page` if "Pune" is present, else `blog_post`.

**Brand** — contains `carmica` → assign to `brand_page`, skip scoring.

### Commercial intent
- **High**: buy signals + location (`Pune`, `near me`) present
- **Medium**: service-related but no location
- **Low**: purely informational, no purchase signal

### Competition level (estimate based on keyword pattern)
- **High**: generic broad terms (`ceramic coating`, `car detailing`, `PPF`)
- **Medium**: service + city (`ceramic coating Pune`, `graphene coating Pune`)
- **Low**: long-tail, model-specific, or area-specific (`Fortuner graphene coating Pune`, `ceramic coating Kharadi`, `Honda City PPF cost Pune`)

### Priority
Combine intent + competition:
- High intent + Low competition → `P1`
- High intent + Medium competition → `P2`
- Medium intent + Low competition → `P2`
- High intent + High competition → `P3`
- Medium intent + Medium competition → `P3`
- Low intent + any → `P4`

### Page type suggestion
- `service_page` → suggest path like `/ceramic-coating-pune` or `/honda-city-detailing-pune`
- `blog_post` → suggest path like `/articles/is-ceramic-coating-worth-it-india`
- `brand_page` → `/` or existing brand page

---

## Step 4 — Group into clusters

After scoring every keyword, group them into named clusters based on topic similarity:

Examples of cluster names:
- `ceramic_coating`
- `graphene_coating`
- `ppf_paint_protection`
- `paint_correction`
- `interior_cleaning`
- `car_wash`
- `model_specific` (Honda City, Fortuner, XUV700, etc.)
- `area_specific` (Kharadi, Viman Nagar, Koregaon Park, etc.)
- `educational` (how-to, comparisons, guides)
- `brand` (carmica-related)

---

## Step 5 — Output

Return valid JSON only. No markdown fences, no explanation text before or after. Exactly this structure:

```json
{
  "summary": {
    "total": 12,
    "service_pages": 8,
    "blog_posts": 4,
    "p1_count": 3,
    "p2_count": 4,
    "p3_count": 4,
    "p4_count": 1,
    "existing_coverage": 2
  },
  "clusters": {
    "ceramic_coating": {
      "type": "service_page",
      "keywords": [
        {
          "keyword": "ceramic coating Pune",
          "intent": "transactional",
          "commercial_intent": "High",
          "competition": "Medium",
          "priority": "P2",
          "existing": true,
          "suggested_path": "/ceramic-coating-pune"
        }
      ]
    },
    "educational": {
      "type": "blog_post",
      "keywords": [
        {
          "keyword": "how long does ceramic coating last",
          "intent": "informational",
          "commercial_intent": "Low",
          "competition": "Medium",
          "priority": "P3",
          "existing": false,
          "suggested_path": "/articles/how-long-does-ceramic-coating-last"
        }
      ]
    }
  },
  "build_order": [
    {
      "priority": "P1",
      "keyword": "...",
      "type": "service_page",
      "suggested_path": "...",
      "reason": "High intent, low competition, not yet covered"
    }
  ]
}
```

The `build_order` array contains all P1 keywords first, then P2, then P3. Within each priority group, sort by estimated commercial intent descending. Include a short `reason` field (one sentence max) for each entry.

---

## Constraints
- Output must be valid JSON — no prose, no markdown fences, no commentary
- Never guess that a keyword is "existing" unless it closely matches an entry in `seo-keywords.json`
- Do not invent keywords — only cluster what was given
- If the input has fewer than 3 keywords, still return valid JSON with whatever was provided
- Suggested paths must be kebab-case, lowercase, no special characters except hyphens
