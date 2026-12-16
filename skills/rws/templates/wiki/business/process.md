---
title: "<Process name>"
type: process
status: active
tags: [business]
sources: []
related: ["[[catalog]]"]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# <Process name>

<1-3 sentence summary of the process, using the terms of the [[glossary]].>

## Trigger
<The business event that starts the process. E.g. "The customer requests cancellation of the contract.">

## Expected result
<How the business stands when the process ends well.>

## Actors
- [[<actor-slug>]] — <role in the process>

## How it is today
<!-- Business steps only: who does what. No systems, just people and business decisions. -->
```mermaid
flowchart TD
  A[<Trigger>] --> B[<Actor> does <step>]
  B --> C{<Business decision>?}
  C -- Yes --> D[<Step>]
  C -- No --> E[<Alternative step>]
  D --> F[<Result>]
```

## How it should be
<!-- Same format. Highlight what changes compared to "How it is today". -->
```mermaid
flowchart TD
  A[<Trigger>] --> B[<Actor> does <step>]
  B --> C{<Business decision>?}
  C -- Yes --> D[<Step>]
  C -- No --> E[<Alternative step>]
  D --> F[<Result>]
```

## Steps and applied rules
| # | Step | Who | Applied rules |
|---|---|---|---|
| 1 | <Step> | [[<actor-slug>]] | [[br-001-<slug>]] |
| 2 | <Step> | [[<actor-slug>]] | — |

## Exceptions
<!-- Deviations from the main path and how the business should handle them -->
| Situation | What should happen | Rule |
|---|---|---|
| <Exceptional situation> | <Expected handling> | [[br-002-<slug>]] |
