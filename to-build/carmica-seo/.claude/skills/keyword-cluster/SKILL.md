# keyword-cluster

## Purpose
Receive a raw list of keywords and return structured, scored clusters
ready for page assignment. No guessing — every cluster maps to a
specific page type and content action.

## Clustering Logic

### Transactional (buy signals — highest priority)
Trigger words: "price", "cost", "₹", "near me", "Pune", "book",
"install", "service", "best", "top", "get", "hire", "quote"

Action: Assign to service pages or location pages.
These buyers are ready to spend. Page must have pricing + CTA.

### Commercial Investigation (research phase — second priority)
Trigger words: "best", "review", "compare", "vs", "worth it",
"which is better", "pros cons", "should I"

Action: Assign to comparison blog posts or landing pages.
Buyer is 1-2 weeks from purchasing. Build trust here.

### Informational (education — third priority)
Trigger words: "how", "what", "why", "does", "can", "will",
"how long", "how much", "difference between", "explain"

Action: Assign to blog posts. Link every post to a service page.

### Local Variants (geo-specific — treat as transactional)
Pattern: [service] + [area name]
Areas: Pune, Baner, Kothrud, Wakad, Hinjewadi, Viman Nagar,
       Aundh, Koregaon Park, Viman Nagar, Hadapsar, Pimpri

Action: Assign to location pages.

## Scoring Rubric
Score each keyword 1-10:

Commercial Intent (0-4):
4 = Transactional with location
3 = Transactional without location
2 = Commercial investigation
1 = Informational
0 = No commercial value

Competition Estimate (0-3):
3 = Low competition (small local businesses ranking, no big brands)
2 = Medium (mix of local and national sites)
1 = High (Carwale, CarDekho, large chains dominating)
0 = Impossible (national brands with DR 80+)

Search Volume Potential (0-3):
3 = High (core service + city — estimated 500+ monthly)
2 = Medium (variant or long-tail — estimated 100-500 monthly)
1 = Low (very specific — estimated under 100 monthly)
0 = Zero (no evidence anyone searches this)

## Output Format
Return valid JSON only. No markdown. No preamble.

{
  "clusters": {
    "transactional": [
      {
        "keyword": "string",
        "score": N,
        "commercial_intent": "High|Medium|Low",
        "competition": "High|Medium|Low",
        "volume_potential": "High|Medium|Low",
        "assign_to": "service-page|location-page",
        "page_slug": "suggested-slug"
      }
    ],
    "commercial_investigation": [...],
    "informational": [...],
    "local_variants": [...]
  },
  "quick_wins": [
    {
      "keyword": "string",
      "reason": "string"
    }
  ],
  "discard": [
    {
      "keyword": "string",
      "reason": "string"
    }
  ]
}
