---
title: "Retries for a declined charge"
type: business-rule
id: BR-002
rule_type: constraint
status: active
tags: [business]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[catalog]]", "[[br-001-charge-on-day-5]]"]
created: 2026-11-10
updated: 2026-11-10
---

# BR-002 — Retries for a declined charge

## Statement
**A declined charge must be retried up to 3 times, with 2 days between attempts.**

## Business reason
Declines are often temporary (card limit, for example). Retrying avoids losing the subscriber over a passing problem.

## Origin
- Decided in the kickoff meeting with Ana (PO) ([source](../../../raw/2026-10-16-kickoff-meeting.md#decisions)).

## Applies to
- **Actors:** [[subscriber]]
- **Processes:** [[monthly-billing]]

## Exceptions
- None recorded.

## Examples

### Example 1 — approved on the second attempt
- **Given** that Maria's charge was declined on November 5
- **When** the November 7 retry is approved
- **Then** the monthly fee is paid and there are no further attempts

### Example 2 — all attempts declined
- **Given** that João's charge was declined on November 5
- **When** the November 7, 9 and 11 retries are also declined
- **Then** no further attempt is made after November 11

## Decision table
| Charge declined? | Retries already made | Result |
|---|---|---|
| no | — | Monthly fee paid |
| yes | fewer than 3 | Retry 2 days later |
| yes | 3 | Stop trying (next step undefined) |

## Contradictions and uncertainties
> [!WARNING] Unverified
> What happens to the subscription after the 3rd declined retry was not defined. Ask the PO.
