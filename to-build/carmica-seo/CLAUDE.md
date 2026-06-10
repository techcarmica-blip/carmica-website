# Carmica SEO System — Orchestrator

## Business
Carmica Auto Detail, Pune, India.
Services: Ceramic coating, PPF, paint correction, detailing packages.
Price range: ₹20,000 – ₹80,000. Premium segment buyers.
Goal: Rank organically on Google within 5 months for Pune buyers.

## Project Structure
- Agents: .claude/agents/
- Skills: .claude/skills/
- All output: /output/ (never write to live website directly)

## Active Agents
| Agent | File | Trigger |
|-------|------|---------|
| SEO Audit | agents/seo-audit.md | "audit the website" |
| Keyword Research | agents/keyword-research.md | "find keywords" |
| Content Strategy | agents/content-strategy.md | "build content plan" |
| On-Page Optimizer | agents/on-page-optimizer.md | "optimize page" |
| Content Writer | agents/content-writer.md | "write content" |
| Backlink | agents/backlink.md | "find backlinks" |
| Performance Tracker | agents/performance-tracker.md | "track rankings" |

## Available Skills
| Skill | Purpose |
|-------|---------|
| keyword-cluster | Groups keywords by intent and scores them |
| meta-generator | Writes title tags + meta descriptions |
| page-auditor | On-page SEO checklist for any page |
| schema-injector | Generates LocalBusiness + Service + FAQ schema |
| blog-writer | Produces full blog post given keyword + outline |
| competitor-analyzer | Extracts what rivals rank for |
| backlink-finder | Finds local citation + link opportunities |
| rank-tracker | Parses ranking data into insights |
| topic-scorer | Scores content topics 0-10 before scheduling |
| content-calendar | Builds 5-month publishing calendar |

## Global Rules
- Never guess keywords — always use web search to verify
- Never write content without a target keyword from keywords.json
- Every page must have: title tag, meta description, H1, schema markup
- All output saved to /output/ with descriptive filenames
- Service pages before blogs — always
- Log every agent run with timestamp in /output/run-log.md

## Execution Order (first-time setup)
1. seo-audit agent → fix technical issues
2. keyword-research agent → populate /output/keywords.json
3. content-strategy agent → build /output/content-strategy/calendar.md
4. on-page-optimizer agent → fix existing pages
5. content-writer agent → produce new pages from calendar
6. backlink agent → citation and link building
7. performance-tracker agent → weekly ranking check
