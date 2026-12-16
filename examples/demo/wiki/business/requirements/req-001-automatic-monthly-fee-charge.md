---
title: "Automatic monthly fee charge"
type: requirement
id: REQ-001
priority: must
status: active
rules: ["[[br-001-charge-on-day-5]]", "[[br-002-charge-retries]]"]
tags: [business]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[catalog]]"]
created: 2026-11-10
updated: 2026-11-10
---

# REQ-001 — Automatic monthly fee charge

## Need
**As** a [[subscriber]], **I need** the monthly fee to be charged by itself every month, **so that** I keep receiving coffee without having to remember to pay.

## Related rules
- [[br-001-charge-on-day-5]] — the monthly fee is charged on the 5th.
- [[br-002-charge-retries]] — a declined charge gets up to 3 retries, every 2 days.

## Acceptance criteria

### Criterion 1 — charge approved on the 5th
- **Given** that Maria has an active subscription with a monthly fee of $59.90
- **When** November 5 arrives
- **Then** Maria is charged $59.90 without having to do anything

### Criterion 2 — charge declined and then approved
- **Given** that Maria's charge was declined on November 5
- **When** the November 7 retry is approved
- **Then** the November monthly fee is paid and Maria keeps receiving coffee

## Out of scope
- What to do with the subscription when all retries are declined (open question in the [[catalog]]).
