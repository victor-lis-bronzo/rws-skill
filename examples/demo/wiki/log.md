---
title: Log
type: log
---

# Log

> Append-only. Format: `## [YYYY-MM-DD] <operation> | <title>`

## [2026-10-16] raw-source:add | Kickoff meeting
- File: raw/2026-10-16-kickoff-meeting.md
- Pages created: [[src-2026-10-16-kickoff-meeting]], [[overview]], [[subscription]], [[recurring-billing]]

## [2026-10-16] grill | Payment gateway
- Created: [[2026-10-16-adopt-stripe]]
- Schema: PAY-1 in schema/schema.md

## [2026-10-16] grill-design | Subscriber dashboard
- Created: [[subscriber-dashboard]]
- Schema: schema/design-system.md

## [2026-10-16] ticket:new | Implement Recurring Billing via Stripe
- Created: [[implement-stripe-billing]] (issue #1, vertical: billing)

## [2026-11-10] grill-business | Monthly subscription billing
- Source: raw/2026-10-16-kickoff-meeting.md
- Created: [[catalog]], [[glossary]], [[subscriber]], [[monthly-billing]], [[br-001-charge-on-day-5]], [[br-002-charge-retries]], [[req-001-automatic-monthly-fee-charge]]
- Updated: [[implement-stripe-billing]] (implements: BR-001, BR-002, REQ-001)
- Open question: what happens to the subscription after the 3rd declined retry

## [2026-12-22] wiki:increment | Expected tests
- Declared expected tests on [[subscription]], [[recurring-billing]], [[subscriber-dashboard]] and schema rule PAY-1
- [[implement-stripe-billing]]: added the test traceability table (all pending)
