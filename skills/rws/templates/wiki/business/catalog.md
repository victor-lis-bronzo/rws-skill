---
title: "Business Catalog — <project name>"
type: business-catalog
status: active
tags: [business]
sources: []              # raw/ files that describe the business (meetings, contracts, bylaws)
related: ["[[glossary]]"]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# Business Catalog — <project name>

> Entry point for business people. Everything here is in business language:
> no technical terms (see `schema/business-rules.md`). Always use the terms of the [[glossary]].

## Business goal
<In 2-4 sentences: which problem the business solves, for whom and what outcome is expected.>

## Scope
### In scope
- <What this project covers>

### Out of scope
- <What explicitly will not be addressed now>

## Actors
<!-- One line per actor: - [[actor-slug]] — who they are, in one sentence -->
- [[<actor-slug>]] — <who they are and what they want>

## Processes
<!-- One line per process: - [[process-slug]] — trigger → result -->
- [[<process-slug>]] — <trigger> → <expected result>

## Policies
<!-- Laws, contracts, bylaws that give rise to rules -->
- [[<policy-slug>]] — <origin and what it determines, in one sentence>

## Business rules
<!-- Type: constraint | calculation | derivation | enablement | inference
     Status: draft | active | deprecated. Deprecated rules stay in the table. -->
| ID | Rule in one sentence | Type | Status |
|---|---|---|---|
| BR-001 | [[br-001-<slug>]] — <Subject> must/may not <action> when <condition>. | constraint | active |

## Requirements
<!-- Priority: must | should | could | wont -->
| ID | Need | Priority | Rules | Status |
|---|---|---|---|---|
| REQ-001 | [[req-001-<slug>]] — As <actor>, I need <x>, so that <y>. | must | BR-001 | active |

## Open questions
<!-- Business questions still unanswered. Record who can answer them. -->
- [ ] <Question> — owner: <person/department>
