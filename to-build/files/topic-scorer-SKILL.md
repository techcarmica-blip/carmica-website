# topic-scorer

## Purpose
Score content topics before adding them to the Carmica content calendar.
Prevents wasted effort on low-value content.

## Scoring Criteria (total = 10)

### 1. Commercial Intent (0-3)
Does this topic attract buyers, not just browsers?

3 — Directly tied to purchasing decision
    Examples: "ceramic coating price Pune", "best PPF installer Pune"

2 — Research phase, strong purchase signal
    Examples: "PPF vs ceramic coating", "how long does ceramic coating last"

1 — General curiosity, weak purchase signal
    Examples: "what is paint correction", "car care tips"

0 — Zero commercial relevance
    Examples: "history of car wax", "how cars are made"

### 2. Local Relevance (0-2)
Does this serve Pune-area buyers specifically?

2 — Explicitly local (mentions Pune, area names, Indian roads/weather)
1 — Can be localized easily
0 — Generic, no local angle possible

### 3. Keyword Match (0-2)
Does this map to a keyword in /output/keywords.json?

2 — Exact match to a transactional or high-priority keyword
1 — Matches an informational keyword
0 — No keyword match found

### 4. Competition Gap (0-2)
Is this topic underserved by existing Pune competitors?

2 — No competitor covers this well
1 — Covered but poorly (thin content, no local angle)
0 — Multiple competitors rank well for this

### 5. Internal Link Value (0-1)
Does this piece strengthen the internal link graph?

1 — Links naturally to 2+ service pages
0 — Standalone, weak internal link potential

## Scoring Output Format
Return as JSON:
{
  "topic": "string",
  "scores": {
    "commercial_intent": N,
    "local_relevance": N,
    "keyword_match": N,
    "competition_gap": N,
    "internal_link_value": N
  },
  "total": N,
  "verdict": "Include" | "Skip" | "Reframe",
  "reframe_suggestion": "string or null"
}

## Verdict Rules
- 8-10: Include — high priority
- 7: Include — standard priority
- 5-6: Reframe — suggest a better angle before including
- 0-4: Skip — not worth the effort

## Reframe Examples
Topic: "History of ceramic coating"
Score: 3 → Skip or reframe to:
"Why ceramic coating became the gold standard for Pune's monsoon season" → Score: 7

Topic: "Car washing tips"
Score: 2 → Reframe to:
"Why hand washing ruins your ceramic coating (what Pune detailers know)" → Score: 8
