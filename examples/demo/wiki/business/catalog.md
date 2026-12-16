---
title: "Business Catalog — Coffee Club"
type: business-catalog
status: active
tags: [business]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[glossary]]", "[[overview]]"]
created: 2026-11-10
updated: 2026-11-10
---

# Business Catalog — Coffee Club

> Entry point for business people. Everything here is in business language:
> no technical terms. Always use the terms of the [[glossary]].

## Business goal
The Coffee Club sells monthly coffee subscriptions: the subscriber chooses a plan and receives beans at home every month.
The business depends on receiving the monthly fee on time to keep deliveries uninterrupted.

## Scope
### In scope
- Monthly subscription charge and retries when the charge is declined.

### Out of scope
- Choosing and swapping coffee from the product catalog.
- Delivery rules (deadlines, addresses, shipping).

## Actors
- [[subscriber]] — Customer who holds an active subscription and wants to receive coffee every month.

## Processes
- [[monthly-billing]] — The 5th arrives → monthly fee received and next delivery guaranteed.

## Policies
<!-- No formal policy recorded so far. -->

## Business rules
| ID | Rule in one sentence | Type | Status |
|---|---|---|---|
| [[br-001-charge-on-day-5\|BR-001]] | The monthly fee of every active subscription must be charged to the subscriber's card on the 5th of each month. | constraint | active |
| [[br-002-charge-retries\|BR-002]] | A declined charge must be retried up to 3 times, with 2 days between attempts. | constraint | active |

## Requirements
| ID | Need | Priority | Rules | Status |
|---|---|---|---|---|
| [[req-001-automatic-monthly-fee-charge\|REQ-001]] | As a subscriber, I need the monthly fee to be charged by itself every month, so that I never run out of coffee. | must | BR-001, BR-002 | active |

## Open questions
- [ ] What happens to the subscription when the 3rd retry is also declined? — owner: Ana (PO)
