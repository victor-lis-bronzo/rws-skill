---
title: "Implement Recurring Billing via Stripe"
type: task
status: planned
vertical: billing
priority: high
depends_on: []
github_issue: 1
implements: [BR-001, BR-002, REQ-001]
sources:
  - wiki/decisions/2026-10-16-adopt-stripe.md
related: ["[[recurring-billing]]", "[[2026-10-16-adopt-stripe]]", "[[subscription]]"]
created: 2026-10-16
updated: 2026-12-22
---

# Implement Recurring Billing via Stripe

## Context and Goal
Implement recurring charge processing on the 5th of each month by integrating with the Stripe API, as decided in [[2026-10-16-adopt-stripe]] and specified in [[recurring-billing]].

## Acceptance Criteria
- [ ] Charge the plan amount registered in the [[subscription]] via the Stripe API.
- [ ] Record the charge with status `paid` on success.
- [ ] On failure (card declined), schedule the first retry in 2 days (rule PAY-1).

## Expected Contracts and Interfaces
```typescript
interface ChargeResult {
  success: boolean;
  chargeId?: string;
  nextRetryDate?: string;
}

function processRecurringCharge(subscriptionId: string): Promise<ChargeResult>;
```

## Edge Cases and Errors (TDD Targets)
- [ ] Network connection failure or Stripe API timeout.
- [ ] Expired card or no available limit: trigger the retry flow.
- [ ] Idempotency: duplicate requests for the same period must not create a duplicate charge.

## Test Traceability
| Expected test | Test file | State | Note |
|---|---|---|---|
| `BR-001/E1` | `tests/billing/stripe.test.ts` | pending | |
| `BR-001/E2` | `tests/billing/stripe.test.ts` | pending | |
| `BR-002/E1` | `tests/billing/stripe.test.ts` | pending | |
| `BR-002/E2` | `tests/billing/stripe.test.ts` | pending | |
| `REQ-001/C1` | `tests/billing/stripe.test.ts` | pending | |
| `REQ-001/C2` | `tests/billing/stripe.test.ts` | pending | |
| `recurring-billing/T1` | `tests/billing/stripe.test.ts` | pending | |
| `subscription/T1` | `tests/billing/stripe.test.ts` | pending | |
| `PAY-1/T1` | `tests/billing/stripe.test.ts` | pending | |

## Expected Impacted Files
- `src/billing/stripe.ts`
- `tests/billing/stripe.test.ts`
