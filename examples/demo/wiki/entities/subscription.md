---
title: Subscription
type: entity
status: active
tags: [billing]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[recurring-billing]]", "[[subscriber-dashboard]]"]
created: 2026-10-16
updated: 2026-10-16
---

# Subscription

Link between a customer and a monthly coffee plan.

## States
```mermaid
stateDiagram-v2
    [*] --> active
    active --> paused
    paused --> active
    active --> cancelled
    paused --> cancelled
```

## Rules
- Charged by [[recurring-billing]] ([source](../../raw/2026-10-16-kickoff-meeting.md#decisions)).
- The customer can pause it from the [[subscriber-dashboard]].
