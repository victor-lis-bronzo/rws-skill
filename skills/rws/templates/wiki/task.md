---
title: "<Task title in the imperative>"
type: task
status: planned          # planned | in_progress | completed | cancelled
vertical: "<vertical>"   # e.g. billing, auth, catalog, ui
priority: medium         # high | medium | low
depends_on: []           # [ "[[previous-task-slug]]" ] for roadmap ordering
github_issue: null       # filled in automatically when synced via gh CLI (e.g. 42)
implements: []           # optional: IDs of the business rules/requirements implemented (e.g. [BR-012, REQ-004])
sources: []              # raw/ or wiki/decisions/ that ground this task
related: []              # [[entity]], [[concept]], [[decision]]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# <Task Title>

## Context and Goal
<Summary of what needs to be done and why. Link to the wiki decisions or concepts that originated the request. If the task implements business rules, link them here (e.g. [[br-012-<slug>]]) and list the IDs in `implements`.>

## Acceptance Criteria
- [ ] Scenario 1: <condition and expected result>
- [ ] Scenario 2: <condition and expected result>
- [ ] Scenario 3: <condition and expected result>

## Expected Contracts and Interfaces
```typescript
// Planned type signatures, functions, data schemas or endpoints
```

## Edge Cases and Errors (TDD Targets)
- [ ] Invalid input or missing fields must return a specific error.
- [ ] Behavior when an external service / database fails.
- [ ] Idempotency or concurrency, if applicable.

## Test Traceability
<!-- One row per expected test this task delivers: from implemented rules/requirements, linked pages and schema rules.
     State: pending | red | green | n/a (reason in Note). The task is only completed with every row green or n/a. -->
| Expected test | Test file | State | Note |
|---|---|---|---|
| `BR-012/E1` | `tests/...` | pending | |

## Expected Impacted Files
- `src/...`: <description of the change>
- `tests/...`: <specification of the tests to be created>
