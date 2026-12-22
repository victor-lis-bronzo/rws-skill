# /grill

**Goal:** reach a shared, unambiguous understanding by walking every
branch of the decision tree, and turn the result into persistent knowledge.

## Conduct rules
1. **One question at a time.** Never dump a questionnaire.
2. **Every question comes with your recommendation** and the reason (e.g. *"I recommend X because module Y already does Z"*).
   Offer 2-4 options when it makes sense (use the multiple-choice question tool if the agent has one).
3. **If the answer is in the base or in the code, do not ask** — read `wiki/` (including `wiki/business/`), `schema/`, `raw/` and the code, and just confirm.
4. **Resolve dependencies in order**: decisions that block others come first.
5. Keep a **decision map** visible (resolved ✅ / pending ⏳) every ~5 questions.
6. Challenge assumptions politely: point out contradictions with the wiki, risks and simpler alternatives.
7. Stop asking when new answers no longer change the design.

## Decision tree (walk through what is relevant)

| Branch | Typical questions |
|---|---|
| **Problem** | What pain? For whom? How is it solved today? How do we measure success? |
| **Scope** | What is in/out of the MVP? What is the smallest useful increment? |
| **Actors and permissions** | Who uses it? Who administers it? Who must not see it? |
| **Domain and data** | Which entities? Relationships? Lifecycle/states? Source of truth? |
| **Business rules** | Invariants? Edge cases? Limits, deadlines, calculations? Rules that already exist in `wiki/business/` are **input** (do not ask again). If the rules are uncertain or extensive → suggest `/grill-business` first |
| **Flows** | Happy path? Failures? Concurrency? Idempotency? |
| **Integrations** | External systems? Contracts? What happens if they go down? |
| **Non-functional** | Volume, latency, security, privacy law (GDPR, LGPD), auditing, cost |
| **Architecture** | Where does the code live? New modules? Do schema patterns apply? |
| **Delivery** | Data migration? Feature flag? Rollback? Acceptance tests? |
| **UI/UX** | If there is a relevant interface → suggest `/grill-design` next |

## Synthesis
At the end, present:

```markdown
# Grill synthesis: <topic>

## Problem and goal
## Decisions
| # | Decision | Discarded alternatives | Reason |
|---|---|---|---|
## Domain model (mermaid erDiagram or classDiagram, if applicable)
## Flows (mermaid sequenceDiagram/flowchart, if applicable)
## Business rules and edge cases
## Expected tests
| Test ID | Declared in | Given / When / Then |
|---|---|---|
## Out of scope
## Risks and open questions

## What will be written
| Destination | File | Action |
|---|---|---|
| wiki | wiki/concepts/<slug>.md | /wiki:add |
| wiki | wiki/decisions/YYYY-MM-DD-<slug>.md | /wiki:add |
| wiki | wiki/entities/<x>.md | /wiki:increment |
| schema | schema/schema.md#<rule> | /schema:add |

## Implementation Plan (Tasks / Tickets)
| Task | Vertical | Depends on | Priority | Action |
|---|---|---|---|---|
| `wiki/tasks/<slug>.md` | `<vertical>` | - | `high` | /ticket:new (wiki + issue) |

<!-- Tasks that materialize rules/requirements from wiki/business/ carry `implements: [BR-012, REQ-004]` in the frontmatter. -->
```

## Explicit approval (gate)
Ask: **"Do you approve the synthesis, the knowledge writes and the creation of the tasks (+ GitHub issues)? (yes / adjust)"**.
Only accept unambiguous answers as approval ("yes", "approved", "1", "go ahead", or the equivalent in the user's language).
Without approval → **write nothing**; keep adjusting.
The approval covers the [expected tests](../core/conventions.md#expected-tests): they define when each behavior is done.

## Formalization (after approval)
1. Run [/wiki:add](./wiki-add.md) for each new concept/decision page (decisions use [decision.md](../templates/wiki/decision.md)).
2. Run [/wiki:increment](./wiki-increment.md) for affected existing pages. Every page or rule that describes behavior leaves with its expected tests declared.
3. Run [/schema:add](./schema-add.md) for each new rule/convention (already approved at the gate).
4. Run [/ticket:new](./ticket-new.md) for each task in the implementation plan: it creates the `.md` in `wiki/tasks/` with `status: planned` and opens the GitHub issue with the labels `vertical:<name>` and `status:planned`. If the task materializes rules/requirements from `wiki/business/`, fill in `implements: [BR-..., REQ-...]`. Every expected test of the synthesis goes to the `## Test Traceability` table of exactly one task, as `pending`.
5. Optional: save the summarized grill transcript as `raw/YYYY-MM-DD-grill-<slug>.md` (the user's answers are a primary source).
6. Append to `wiki/log.md`: `## [YYYY-MM-DD] grill | <topic>` listing the files touched and tickets created.
7. Suggest a next step: `/implement vertical:<name>` (or `/implement <task>`), `/grill-design`, `/rws:lint`.
