---
title: Subscription
type: entity
status: active
tags: [billing]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[recurring-billing]]", "[[subscriber-dashboard]]"]
created: 2026-10-16
updated: 2026-12-22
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

## Expected tests
- T1: Given a cancelled subscription When the 5th arrives Then no charge is created
- T2: Given an active subscription When the subscriber pauses it Then its state becomes paused

## Rules
- Charged by [[recurring-billing]] ([source](../../raw/2026-10-16-kickoff-meeting.md#decisions)).
- The customer can pause it from the [[subscriber-dashboard]].
