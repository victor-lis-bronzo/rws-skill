# Conventions

## File names
- `kebab-case.md`, no accents, no spaces: `recurring-payment.md`.
- Raw sources with ingestion date: `raw/YYYY-MM-DD-<slug>.<ext>` (e.g. `raw/2026-10-16-kickoff-meeting.md`).
- Incremental source versions: `raw/YYYY-MM-DD-<slug>.v2.md` (v1 stays intact).
- One page = one concept. If the title needs an "and", it is probably two pages.
- Business rules and requirements carry the ID in the name: `wiki/business/rules/br-012-<slug>.md`, `wiki/business/requirements/req-004-<slug>.md` (3 digits; the prefix matches the frontmatter `id`). IDs are **never reused** — an abandoned rule becomes `deprecated` with `superseded_by`.

## Wiki page types

| Type (`type`) | Folder | Template | When |
|---|---|---|---|
| `overview` | `wiki/` | — | Project overview (only one: `overview.md`) |
| `entity` | `wiki/entities/` | [entity.md](../templates/wiki/entity.md) | Concrete thing: module, service, table, person, external system |
| `concept` | `wiki/concepts/` | [concept.md](../templates/wiki/concept.md) | Abstract idea: business rule, architecture pattern, flow |
| `decision` | `wiki/decisions/` | [decision.md](../templates/wiki/decision.md) | Decision made (lightweight ADR), usually from `/grill` |
| `ui-spec` | `wiki/ui-specs/` | [ui-ux-spec.md](../templates/wiki/ui-ux-spec.md) | Screen/visual flow, from `/grill-design` |
| `task` | `wiki/tasks/` | [task.md](../templates/wiki/task.md) | Implementation/adjustment/fix plan after a grill or from a direct request |
| `synthesis` | `wiki/syntheses/` | [synthesis.md](../templates/wiki/synthesis.md) | Analysis, comparison, valuable Query answer |
| `source-summary` | `wiki/sources/` | [source-summary.md](../templates/wiki/source-summary.md) | Summary of a raw source |
| `business-catalog` | `wiki/business/` | [catalog.md](../templates/wiki/business/catalog.md) | Stakeholder entry point (only one: `catalog.md`) |
| `glossary` | `wiki/business/` | [glossary.md](../templates/wiki/business/glossary.md) | Business terms and their meanings (only one: `glossary.md`) |
| `actor` | `wiki/business/actors/` | [actor.md](../templates/wiki/business/actor.md) | Person, role or organization that takes part in the business |
| `process` | `wiki/business/processes/` | [process.md](../templates/wiki/business/process.md) | End-to-end business process |
| `business-rule` | `wiki/business/rules/` | [business-rule.md](../templates/wiki/business/business-rule.md) | Business rule (`BR-###`), from `/grill-business` |
| `requirement` | `wiki/business/requirements/` | [requirement.md](../templates/wiki/business/requirement.md) | Business requirement (`REQ-###`) with acceptance criteria |
| `policy` | `wiki/business/policies/` | [policy.md](../templates/wiki/business/policy.md) | Policy/guideline that groups rules |

Pages in `wiki/business/` use **100% business language** (no code, tables, endpoints or technical jargon); the list of forbidden terms lives in `schema/business-rules.md` ([template](../templates/schema/business-rules.md)).

The project's `schema/schema.md` can add types (via `/schema:add`).

## Mandatory frontmatter (wiki)

```yaml
---
title: Recurring Payment
type: concept            # see table above (overview, entity, concept, decision, ui-spec, task, synthesis, source-summary, business types)
status: active           # draft | active | deprecated (for knowledge) or planned | in_progress | completed | cancelled (for tasks)
tags: [billing, stripe]
vertical: billing        # vertical/domain in the wiki (mandatory in tasks)
depends_on: []           # [ "[[previous-task]]" ] for roadmap ordering (tasks)
github_issue: 42         # number of the issue synced to GitHub via gh CLI (tasks)
implements: [BR-012, REQ-004]  # optional in tasks: business rules/requirements fulfilled
sources:                 # raw sources or decisions that ground the page
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[subscription]]", "[[stripe]]"]
created: 2026-10-16
updated: 2026-10-16
---
```

### Business layer fields

`business-rule` (`sources` mandatory; body with `## Examples`):

```yaml
---
title: Maximum discount per order
type: business-rule
id: BR-012                # same as the file prefix br-012-<slug>.md
rule_type: constraint     # constraint | calculation | derivation | enablement | inference
status: active            # draft | active | deprecated
superseded_by: ""         # "[[br-031-...]]" when deprecated
sources:
  - raw/2026-10-16-sales-minutes.md
related: ["[[req-004-apply-discount]]"]
created: 2026-10-16
updated: 2026-10-16
---
```

`requirement` (body with `## Acceptance criteria`):

```yaml
---
title: Apply a discount to an order
type: requirement
id: REQ-004               # same as the file prefix req-004-<slug>.md
priority: must            # must | should | could | wont
rules: ["[[br-012-maximum-discount]]"]
status: active
sources:
  - raw/2026-10-16-sales-minutes.md
created: 2026-10-16
updated: 2026-10-16
---
```

## Expected tests
Knowledge that describes **behavior** declares the tests that prove it. A behavior counts as **done** only when those tests are implemented and passing, following TDD (RED → GREEN).

### Where they are declared

| Source | Declared as | Test ID |
|---|---|---|
| `business-rule` | each `### Example N` under `## Examples` | `BR-001/E1` |
| `requirement` | each `### Criterion N` under `## Acceptance criteria` | `REQ-001/C1` |
| `entity`, `concept`, `ui-spec` | `- T1: Given … When … Then …` lines under `## Expected tests` | `<slug>/T1` |
| schema rule | `- **Expected test:** …` line inside the `### <ID> — <title>` block | `PAY-1/T1` |

- Numbers are stable: never renumber or reuse them; new tests go at the end.
- Nothing to test (pure vocabulary, context) → write `Not testable: <reason>` in the section, or `n/a — <reason>` on the rule line. Never invent a test just to fill the section.
- `decision`, `synthesis`, `source-summary`, `overview` and the other business types declare no tests.
- Pages in `wiki/business/` stay free of code: they never cite test files. The link lives only in the task.

### How they are tracked
The task that delivers a behavior keeps one row per test in `## Test Traceability`:

| Expected test | Test file | State | Note |
|---|---|---|---|
| `BR-001/E1` | `tests/billing/charge.test.ts` | pending | |

- **State:** `pending` → `red` (test written and failing) → `green` (passing) · `n/a` (the reason goes in *Note*).
- The test name in the code contains the test ID, so it can be searched.
- A test ID is **done** when it appears in at least one task and every non-cancelled task that lists it has it `green` (or `n/a`).
- When a behavior changes after delivery, do not edit the completed task: create a new one (`/ticket:new`) listing the affected IDs as `pending`.
- The page `status` is unrelated: `active` means the knowledge is valid, not that it is implemented.

## Wikilinks
- Use `[[file-name]]` (no `.md`, no folder). Alias: `[[file-name|displayed text]]`.
- Every page has **at least 1 inbound link** (otherwise it is an orphan) and lists related pages in `related`.
- When linking to a page that does not exist, either create the page or record it in `index.md` → *Gaps* section.

## Citations
- Raw source: `([source](../../raw/2026-10-16-kickoff-meeting.md#decisions))` or a footnote.
- Code: `src/billing/charge.ts:42-60`.
- Claim without a source → mark it `> [!WARNING] Unverified`.

## Contradictions
Never overwrite silently. Use:

```markdown
> [!CAUTION] Contradiction
> [[source-a]] says X (2026-09-01). [[source-b]] says Y (2026-10-10). Assuming Y because it is more recent — confirm with the user.
```

## Language
The default is **English** for everything the skill produces: wiki pages, questions, syntheses, reports, issues and commits, whatever language the user writes in. A project can declare another language in `schema/schema.md`, and that declaration wins.
- `raw/` keeps sources in their original language: they are never translated.
- In a base declared in another language, page headings follow that language, while `type`, `status`, `rule_type` and other frontmatter keys and values stay in English.
- File names are always ASCII kebab-case.
- A base created before the skill moved to English may have `catalogo.md` and `glossario.md`: keep using them as the catalog and glossary, never create `catalog.md` or `glossary.md` next to them.
- `wiki/business/` also follows the business language defined in `schema/business-rules.md`: terms from `glossary.md`, no technical jargon.
