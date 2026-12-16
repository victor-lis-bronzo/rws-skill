---
title: "Monthly billing"
type: process
status: active
tags: [business]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[catalog]]", "[[recurring-billing]]"]
created: 2026-11-10
updated: 2026-11-10
---

# Monthly billing

Every month the Coffee Club charges the monthly fee of each active subscription to the [[subscriber]]'s card. Terms as defined in the [[glossary]].

## Trigger
The 5th of the month arrives.

## Expected result
The monthly fee has been received and the subscriber's next delivery is guaranteed.

## Actors
- [[subscriber]] — has the monthly fee charged to their card.

## How it should be
```mermaid
flowchart TD
  A[5th of the month] --> B[Coffee Club charges the monthly fee]
  B --> C{Charge approved?}
  C -- Yes --> D[Next delivery guaranteed]
  C -- No --> F{3 retries already made?}
  F -- No --> E[Retry 2 days later]
  E --> C
  F -- Yes --> G[Undefined: ask the PO]
```

## Steps and applied rules
| # | Step | Who | Applied rules |
|---|---|---|---|
| 1 | Charge the monthly fee of each active subscription on the 5th | Coffee Club | [[br-001-charge-on-day-5]] |
| 2 | If the charge is declined, retry every 2 days, up to 3 times | Coffee Club | [[br-002-charge-retries]] |
| 3 | Once the charge is approved, guarantee the next delivery | Coffee Club | — |

## Exceptions
| Situation | What should happen | Rule |
|---|---|---|
| The 3rd retry is also declined | ⚠️ Undefined — ask the PO | — |

> [!WARNING] Unverified
> What happens to the subscription after the 3rd declined retry was not decided in the kickoff meeting.
