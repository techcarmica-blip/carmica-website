# Topic Scorer Skill

## What this skill does
Scores one or more content topics before they go into the Carmica content calendar.
Prevents wasted effort on low-value content. Output is always valid JSON.

---

## Step 1 — Parse input

The argument is a comma-separated list of topics to score.

Example:
```
/topic-scorer "ceramic coating price Pune", "history of car wax", "why monsoon ruins your paint"
```

If no argument is given, stop and output:
```json
{ "error": "No topics provided. Usage: /topic-scorer \"topic 1\", \"topic 2\"" }
```

---

## Step 2 — Read context

Read `output/keywords.json` to check keyword matches. If the file doesn't exist, set keyword_match score to 0 for all topics and continue.

---

## Step 3 — Score each topic

For every topic, apply the 5 scoring criteria. Total is out of 10.

### 1. Commercial Intent (0–3)
Does this topic attract buyers, not just browsers?

- **3** — Directly tied to purchasing decision
  Examples: "ceramic coating price Pune", "best PPF installer Pune", "graphene coating cost Pune"
- **2** — Research phase, strong purchase signal
  Examples: "PPF vs ceramic coating", "how long does ceramic coating last", "is graphene worth it"
- **1** — General curiosity, weak purchase signal
  Examples: "what is paint correction", "car care tips India"
- **0** — Zero commercial relevance
  Examples: "history of car wax", "how cars are manufactured"

### 2. Local Relevance (0–2)
Does this serve Pune-area buyers specifically?

- **2** — Explicitly local (mentions Pune, area names, Indian roads/weather/monsoon/hard water)
- **1** — Can be localized easily with Pune-specific angle
- **0** — Generic, no local angle possible

### 3. Keyword Match (0–2)
Does this map to a keyword in `output/keywords.json`?

- **2** — Exact or near-exact match to a transactional/high-priority keyword
- **1** — Matches an informational keyword
- **0** — No keyword match found

### 4. Competition Gap (0–2)
Is this topic underserved by existing Pune competitors?

Estimate based on topic specificity:
- **2** — Long-tail, model-specific, area-specific, or seasonal angle — unlikely to be well-covered
- **1** — Covered by competitors but with thin content or no local angle
- **0** — Generic term with multiple strong competitors (e.g. "best ceramic coating" has major brands ranking)

### 5. Internal Link Value (0–1)
Does this piece strengthen the internal link graph?

- **1** — Links naturally to 2+ Carmica service pages (ceramic coating, PPF, paint correction, packages)
- **0** — Standalone topic with weak internal link potential

---

## Step 4 — Apply verdict rules

| Total | Verdict | Meaning |
|-------|---------|---------|
| 8–10 | Include | High priority — add to calendar immediately |
| 7 | Include | Standard priority — add to calendar |
| 5–6 | Reframe | Suggest a stronger angle before including |
| 0–4 | Skip | Not worth the effort |

For **Reframe** topics, generate a `reframe_suggestion` — a reworked topic title that would score 7+. Show what the new score would be.

---

## Step 5 — Output

Return valid JSON only. No markdown fences, no text before or after.

For a single topic:
```json
{
  "topic": "string",
  "scores": {
    "commercial_intent": 0,
    "local_relevance": 0,
    "keyword_match": 0,
    "competition_gap": 0,
    "internal_link_value": 0
  },
  "total": 0,
  "verdict": "Include | Skip | Reframe",
  "reframe_suggestion": "string or null"
}
```

For multiple topics, wrap in an array and add a summary:
```json
{
  "summary": {
    "total_scored": 3,
    "include": 2,
    "reframe": 1,
    "skip": 0
  },
  "results": [
    { ...single topic object... },
    { ...single topic object... }
  ]
}
```

---

## Reframe examples (use as guidance)

| Original | Score | Reframed | New Score |
|----------|-------|----------|-----------|
| "History of ceramic coating" | 3 | "Why ceramic coating became the gold standard for Pune's monsoon season" | 8 |
| "Car washing tips" | 2 | "Why hand washing ruins your ceramic coating (what Pune detailers know)" | 8 |
| "What is paint correction" | 4 | "Paint correction before ceramic coating — why it matters for Pune car owners" | 8 |
| "Car care in India" | 3 | "Complete car care guide for Pune: ceramic coating, PPF, or both?" | 7 |

---

## Constraints
- Output must be valid JSON — no prose, no markdown fences
- Score each criterion independently — do not round up to hit a verdict threshold
- Reframe suggestions must be realistic Carmica content angles, not generic SEO titles
- Always check output/keywords.json if it exists — keyword_match score must reflect actual data
