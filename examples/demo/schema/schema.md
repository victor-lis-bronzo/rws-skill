---
title: Schema
type: schema
updated: 2026-12-22
---

# Coffee Club project schema

> Read by the agent at the start of every session. Changes only with approval (`/schema:*`).

## 1. Location and language
| Item | Value |
|---|---|
| Base root | `./` |
| Wiki language | en |

## 2. Page types
RWS skill defaults.

## 5. Code and architecture conventions

### PAY-1 — All charging logic goes through the billing module
- **Rule:** No other module calls the Stripe API directly.
- **Reason:** Centralize retries and webhooks.
- **Example:** ✅ `billing.charge(subscription)` / ❌ `stripe.charges.create()` in `orders/`
- **Expected test:** no file outside `src/billing/` imports the Stripe SDK
- **Origin:** [[2026-10-16-adopt-stripe]] · 2026-10-16

## 6. Other rules
- Design system: `schema/design-system.md`
