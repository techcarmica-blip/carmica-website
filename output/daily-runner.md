# Daily SEO Runner — Carmica Auto Detail

**Purpose:** Automated daily execution of SEO tasks. Run every morning. Check state, execute today's work, log results, update state.

**Run by:** Manual trigger (or scheduled via `/schedule` command for automation)

---

## Process

### Step 1 — Read state

```
Read /output/state.json
current_day = state.current_day
last_run = state.last_run
today = today's date (YYYY-MM-DD)
```

**Decision:**
- If `last_run == today` → Already ran today. Exit and notify user: "SEO tasks completed today (Day X). Next run: tomorrow."
- If `last_run != today` → Proceed with execution.

---

### Step 2 — Check pending tasks

```
pending_tasks = state.pending_tasks
if pending_tasks.length == 0 → No tasks pending. Run /performance-tracker instead.
else → Pick task[0] (first pending task)
```

---

### Step 3 — Execute task

**Task types and execution:**

#### Type A: Content Writing (Blog or Service Page)
```
Example pending task:
{
  "day": 3,
  "task": "Write Ceramic Coating service page",
  "priority": "P1",
  "next_action": "Run /content-writer service-page \"ceramic coating Pune\""
}

Action:
1. Run the skill command from next_action
2. Wait for output
3. Verify output saved to /output/content/[slug].md
4. Move to Step 4 (log completion)
```

#### Type B: Technical Fix (Schema, Image Alt, etc.)
```
Example pending task:
{
  "day": 2,
  "task": "Image alt text audit",
  "priority": "HIGH",
  "next_action": "Search codebase for <img> tags without alt, then audit/fix quality"
}

Action:
1. Execute the fix (code edits, schema additions, etc.)
2. Verify changes are correct
3. Move to Step 4 (log completion)
```

#### Type C: Analytics/Reporting
```
Example pending task:
{
  "task": "Performance tracking",
  "next_action": "Run /performance-tracker"
}

Action:
1. Run /performance-tracker
2. Review report
3. Move to Step 4 (log completion)
```

---

### Step 4 — Log completion

```
Append to /output/run-log.md:

## [TODAY's DATE]
- Current Day: [day]
- Task Completed: [task name]
- Effort: [X] hours
- Output: [file path if created]
- Status: ✅ Complete
- Notes: [any blockers, learnings, or next context]

Example:
## 2026-05-21
- Current Day: 2
- Task Completed: Image alt text audit
- Effort: 1 hour
- Output: /output/audits/image-audit.md
- Status: ✅ Complete
- Notes: Found 23 missing alt tags across Home.jsx and service pages. Added descriptive alt text to all. Build lint passed.
```

---

### Step 5 — Update state.json

```javascript
// After completing today's task:
{
  "current_day": current_day + 1,
  "last_run": today's date,
  "completed_tasks": [
    ...existing completed_tasks,
    {
      "date": today's date,
      "day": current_day,
      "task": task_name,
      "details": "brief summary of what was done"
    }
  ],
  "pending_tasks": pending_tasks.slice(1) // Remove first task
}

Save to /output/state.json
```

---

## Examples

### Example 1: Day 1 (Schema fixes) → Day 2 (Image audit)

```
Start: state.json shows last_run = 2026-05-20, current_day = 1
Check: today = 2026-05-21 → Different, so run today's task

pending_tasks[0] = {
  task: "Image alt text audit",
  next_action: "Verify all images..."
}

Action: Execute audit, find 23 missing alt tags, add descriptive text

Log to run-log.md:
## 2026-05-21
- Current Day: 2
- Task Completed: Image alt text audit
- Status: ✅ Complete

Update state.json:
{
  "current_day": 2,
  "last_run": "2026-05-21",
  "completed_tasks": [..., { date: "2026-05-21", day: 1, task: "Image alt text audit", ... }],
  "pending_tasks": [{ task: "Write Ceramic Coating page", ... }]
}
```

### Example 2: Already ran today

```
Check: state.last_run = 2026-05-21, today = 2026-05-21
→ Same day, already ran today
→ Exit: "SEO tasks completed for Day 2 (Image alt text audit). Next run: 2026-05-22"
```

### Example 3: No pending tasks

```
Check: pending_tasks.length = 0
→ Run /performance-tracker instead
→ Log weekly ranking insights to /output/rankings/week-N-report.json
→ Update state.json with performance check task
```

---

## State File Structure

```json
{
  "campaign_start": "2026-05-20",
  "current_day": 1,
  "last_run": "2026-05-20",
  "completed_tasks": [
    {
      "date": "2026-05-20",
      "day": 1,
      "task": "Fix CRITICAL schema issues",
      "details": "Added BreadcrumbList schema to service pages (4), ..."
    }
  ],
  "pending_tasks": [
    {
      "day": 2,
      "task": "Image alt text audit",
      "priority": "HIGH",
      "effort_hours": 1,
      "description": "Verify all images have descriptive alt tags...",
      "next_action": "Search for <img> without alt..."
    }
  ]
}
```

---

## Quick Reference

| Step | Input | Action | Output |
|------|-------|--------|--------|
| 1 | state.json | Read last_run, current_day | Decision: run today or skip |
| 2 | pending_tasks | Pick first task | Task name + next_action |
| 3 | Task next_action | Execute (code, skill, audit) | Completed work + log entry |
| 4 | Completed work | Append to run-log.md | Run log updated |
| 5 | Task result | Update state.json | State incremented + pending updated |

---

## When to Deviate

**Skip to /performance-tracker if:**
- pending_tasks is empty
- No schema issues remain
- No content due this week

**Escalate to user if:**
- Multiple HIGH issues blocking
- Unexpected error prevents execution
- Need manual decision on approach

---

## Notes

- Each run is independent — read state at start, write state at end
- current_day increments once per calendar day (not per task)
- completed_tasks is a log — never remove entries, only append
- pending_tasks shrinks as tasks complete
- State file is source of truth — always sync before/after execution
