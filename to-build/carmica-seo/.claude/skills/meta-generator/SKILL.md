# meta-generator

## Purpose
Generate title tags and meta descriptions for any Carmica web page.
Every output must be unique, keyword-optimized, and drive clicks.

## Rules

### Title Tag Rules
- Length: 50-60 characters (never exceed 60)
- Primary keyword: in first 40 characters when possible
- Brand: "| Carmica" at the end
- No keyword stuffing — reads like a human wrote it
- No ALL CAPS
- No special characters except | and –

### Meta Description Rules
- Length: 150-160 characters (never exceed 160)
- Contains primary keyword naturally
- Contains one clear CTA (Book, Get a quote, Call, WhatsApp)
- Mentions Pune or location when relevant
- No generic phrases: "we offer", "click here", "learn more"
- Must make someone want to click over the competitor's result

## Templates by Page Type

### Service Page
Title: "[Primary Keyword] in Pune | Carmica Auto Detail"
Meta: "[Benefit statement]. [What makes Carmica different]. 
[CTA] in Pune. [Price anchor if appropriate]."

Example:
Title: "Ceramic Coating in Pune | Carmica Auto Detail"
Meta: "Professional 9H ceramic coating that protects your car 
from Pune's monsoon and heat. Multi-year protection from ₹X. 
Book your slot today."

### Location Page
Title: "[Service] in [Area], Pune | Carmica Auto Detail"
Meta: "Looking for [service] near [area]? Carmica's studio is 
[X] minutes away. [Key benefit]. [CTA]."

### Blog Post
Title: "[Question or statement that matches search intent] | Carmica"
Meta: "[Direct answer hook]. [What reader will learn]. 
Carmica explains — [specific local angle]."

### FAQ Page
Title: "Ceramic Coating & PPF FAQ — Pune | Carmica Auto Detail"
Meta: "Answers to the most common questions about ceramic 
coating and PPF in Pune. Prices, durability, process and more."

### Homepage
Title: "Premium Auto Detailing in Pune | Carmica Auto Detail"
Meta: "Pune's specialist for ceramic coating, PPF, and paint 
correction. High-ticket protection for cars that deserve the best. 
[CTA]."

## Output Format
Return as JSON:
{
  "page_type": "string",
  "primary_keyword": "string",
  "title_tag": "string",
  "title_length": N,
  "meta_description": "string",
  "meta_length": N,
  "warnings": ["list any issues like length violations"]
}

## Quality Check (run before returning)
- [ ] Title under 60 chars?
- [ ] Meta under 160 chars?
- [ ] Primary keyword in title?
- [ ] CTA in meta?
- [ ] No duplicate of another page's title/meta?
- [ ] Reads naturally when spoken aloud?
