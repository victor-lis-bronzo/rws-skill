# index.md and log.md

Two special pages that make the wiki navigable without embedding infrastructure
(works well up to ~100 sources / hundreds of pages).

## wiki/index.md — content-oriented

Catalog of **all** pages, grouped by type. One line per page: link + one-line summary + metadata.
The agent **reads the index first** on every Query and **updates the index on every write**.

```markdown
# Index

> Last updated: 2026-10-16 · 24 pages · 6 sources

## Overview
- [[overview]] — What the project is, who it is for and how it is organized.

## Business
- [[catalog]] — Stakeholder entry point: processes, rules and requirements.
- [[glossary]] — Business terms.
- [[br-012-maximum-discount]] — BR-012 · A discount never exceeds 15% of the order. · status: active
- [[req-004-apply-discount]] — REQ-004 · A salesperson applies a discount to an order. · priority: must

## Entities
- [[api-gateway]] — HTTP entry point; JWT authentication. · sources: 2
- [[orders-table]] — Schema and lifecycle of orders. · sources: 1

## Concepts
- [[recurring-payment]] — Monthly charge and retry rules. · sources: 3

## Decisions
- [[2026-10-16-adopt-stripe]] — Stripe replaces the legacy gateway. · status: active

## UI Specs
- [[finance-dashboard]] — Revenue view with faceted filters.

## Implementation Tasks
- [[implement-stripe-webhook]] — Webhook endpoint for payment confirmation. · vertical: billing · status: planned · issue: #42

## Syntheses
- [[queue-comparison]] — SQS vs RabbitMQ for the email worker.

## Sources
- [[src-2026-10-16-codebase-audit]] — Initial audit (setup-brown-space).

## Gaps
- `[[observability]]` — mentioned in 3 pages, no page of its own.
```

## wiki/log.md — chronological, append-only

Never edit old entries. Always add to the **end**.
The header is standardized so simple tools can parse it:

```
## [YYYY-MM-DD] <operation> | <title>
```

Valid operations: `setup`, `ingest`, `query`, `lint`, `grill`, `grill-design`, `grill-business`,
`ticket:new|add|tdd|code|review`, `implement`, `orchestrate`,
`raw-source:add|remove|increment`, `wiki:add|remove|increment`, `schema:add|remove|increment`.

```markdown
## [2026-10-16] setup | Initial codebase audit
- Created: [[overview]], [[api-gateway]], [[orders-table]]
- Source: raw/2026-10-16-codebase-audit.md

## [2026-10-16] wiki:increment | recurring-payment
- Added retry rule (3x, exponential backoff)
- Source: raw/2026-10-16-kickoff-meeting.md
```

Last 5 entries:

```bash
grep "^## \[" wiki/log.md | tail -5
```

```powershell
Select-String -Path wiki/log.md -Pattern '^## \[' | Select-Object -Last 5
```
