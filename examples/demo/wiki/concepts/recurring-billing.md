---
title: Recurring billing
type: concept
status: active
tags: [billing]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[subscription]]", "[[2026-10-16-adopt-stripe]]"]
created: 2026-10-16
updated: 2026-12-22
---

# Recurring billing

Every active [[subscription]] is charged to the card on the 5th of each month, via [[2026-10-16-adopt-stripe|Stripe]].

## Expected tests
- T1: Given an approved charge When it is recorded Then the next delivery is scheduled

## Business rules
| Case | Behavior | Source |
|---|---|---|
| Charge approved | Schedules the next delivery | raw/2026-10-16-kickoff-meeting.md |
| Charge declined | Up to 3 retries, every 2 days | raw/2026-10-16-kickoff-meeting.md |
| 3rd retry fails | ⚠️ Undefined — ask the PO | — |
