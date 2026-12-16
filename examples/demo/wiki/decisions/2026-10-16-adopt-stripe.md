---
title: Adopt Stripe as the payment gateway
type: decision
status: active
tags: [billing]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[recurring-billing]]"]
supersedes: ""
created: 2026-10-16
updated: 2026-10-16
---

# Adopt Stripe as the payment gateway

## Context
[[recurring-billing|Recurring billing]] requires subscriptions, retries and a saved card.

## Decision
Use Stripe Billing.

## Alternatives considered
| Alternative | Why not |
|---|---|
| Local gateway | Automatic retries would require a custom implementation |

## Origin
- `/grill` session of 2026-10-16
