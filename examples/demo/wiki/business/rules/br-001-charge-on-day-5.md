---
title: "Monthly fee charged on the 5th"
type: business-rule
id: BR-001
rule_type: constraint
status: active
tags: [business]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[catalog]]"]
created: 2026-11-10
updated: 2026-11-10
---

# BR-001 — Monthly fee charged on the 5th

## Statement
**The monthly fee of every active subscription must be charged to the subscriber's card on the 5th of each month.**

## Business reason
A fixed charge day makes cash flow predictable for the Coffee Club and for the subscriber, and ensures the month's delivery is only prepared once payment has been received.

## Origin
- Decided in the kickoff meeting with Ana (PO) ([source](../../../raw/2026-10-16-kickoff-meeting.md#decisions)).

## Applies to
- **Actors:** [[subscriber]]
- **Processes:** [[monthly-billing]]

## Exceptions
- None recorded.

## Examples

### Example 1 — active subscription
- **Given** that Maria has an active Classic plan subscription with a monthly fee of $59.90
- **When** November 5 arrives
- **Then** the $59.90 monthly fee is charged to Maria's card

### Example 2 — cancelled subscription
- **Given** that João cancelled the subscription on October 20
- **When** November 5 arrives
- **Then** no monthly fee is charged to João

## Contradictions and uncertainties
> [!WARNING] Unverified
> The source does not say whether a **paused** subscription is charged on the 5th. Confirm with the PO.
