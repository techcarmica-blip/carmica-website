# backlink-finder

## Purpose
Find real link and citation opportunities for Carmica Auto Detail in Pune.
Every result must be actionable — include the submission URL, not just the site name.

## Search Patterns

### Local Business Directories
Search queries to run:
- "Pune business directory submit listing"
- "Pune auto detailing directory"
- "car service Pune directory"
- "Maharashtra auto services listing"

For each result:
- Verify it's a real directory (not a spam farm)
- Find the submission/add-listing page
- Check if Carmica is already listed

### Industry-Specific Directories
Search queries:
- "India car detailing directory"
- "auto spa India listing"
- "ceramic coating installers India directory"
- "XPEL authorized dealers India" (if applicable)

### Car Community Platforms
Web search and assess:
- Team-BHP (India's largest car forum) — search for ceramic coating threads
- Zigwheels community forums
- CarDekho community
- Facebook Groups: "Pune car enthusiasts", "Pune auto detailing"

For each platform:
- Note if Carmica is already present
- Identify the right section to post/list
- Note community rules (no direct ads? requires organic participation?)

### Local Citation Sources
NAP (Name, Address, Phone) consistency check across:
- Google Business Profile
- Justdial
- Sulekha  
- IndiaMart
- Facebook Business
- Instagram Business

For each: is Carmica listed? Is NAP consistent with website?

### Outreach Targets
Search for:
- "Pune car blogger"
- "India ceramic coating review YouTube"
- "Pune auto detailing Instagram"
- "car detailing India influencer"

For each target found:
- Estimate audience size
- Note their content type
- Suggest pitch angle specific to Carmica

## Quality Filter
Before including any site, check:
- Is it a real website (not a link farm)?
- Would a customer actually visit it?
- Does it have real content beyond just listings?
- Is the domain age over 1 year?

Discard anything that fails these checks.

## Output Format
Return as JSON:
{
  "directories": [
    {
      "name": "string",
      "url": "string",
      "submission_url": "string",
      "carmica_listed": true/false,
      "nap_consistent": true/false/null,
      "priority": "High|Medium|Low",
      "effort_minutes": N,
      "notes": "string"
    }
  ],
  "communities": [
    {
      "platform": "string",
      "url": "string",
      "carmica_present": true/false,
      "opportunity": "string",
      "approach": "organic-participation|listing|outreach"
    }
  ],
  "outreach_targets": [
    {
      "name": "string",
      "platform": "YouTube|Instagram|Blog",
      "url": "string",
      "estimated_audience": "string",
      "pitch_angle": "string"
    }
  ],
  "quick_wins": ["under-30-min submissions listed here"]
}
