---
title: Index
type: index
updated: 2026-11-10
---

# Index

> Last updated: 2026-11-10 · 14 pages · 1 source

## Overview
- [[overview]] — Monthly coffee subscription app (Coffee Club).

## Business
- [[catalog]] — Coffee Club business catalog: actors, processes, rules and requirements.
- [[glossary]] — Business terms (subscriber, charge, monthly fee, retry…).
- [[subscriber]] — Actor: customer with a subscription who receives coffee every month.
- [[monthly-billing]] — Process: the 5th → monthly fee received.
- [[br-001-charge-on-day-5]] — BR-001: monthly fee charged on the 5th. · constraint · status: active
- [[br-002-charge-retries]] — BR-002: up to 3 retries every 2 days. · constraint · status: active
- [[req-001-automatic-monthly-fee-charge]] — REQ-001: automatic monthly fee charge. · must · status: active

## Entities
- [[subscription]] — Link between the customer and a plan; states active/paused/cancelled. · sources: 1

## Concepts
- [[recurring-billing]] — Charge on the 5th with 3 retries every 2 days. · sources: 1

## Decisions
- [[2026-10-16-adopt-stripe]] — Stripe as the payment gateway. · status: active

## UI Specs
- [[subscriber-dashboard]] — Next delivery, swap coffee, pause subscription. · status: draft

## Implementation Tasks
- [[implement-stripe-billing]] — Recurring charge on the 5th via the Stripe API. · vertical: billing · status: planned · issue: #1

## Syntheses

## Sources
- [[src-2026-10-16-kickoff-meeting]] — Kickoff with the PO.

## Gaps
- `[[coffee-catalog]]` — mentioned in the dashboard, no page of its own.
