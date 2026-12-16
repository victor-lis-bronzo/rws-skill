---
title: Business Layer Rules
type: schema
updated: YYYY-MM-DD
---

# Business Layer Rules — <project>

> Rules for everything in `wiki/business/`. Generated/evolved by `/grill-business` via `/schema:add|increment`.
> Audience: business people without technical knowledge. If a stakeholder does not understand the sentence, the sentence is wrong.

## 1. Structure
| Page | Path | `type` | Template |
|---|---|---|---|
| Catalog (entry point) | `wiki/business/catalog.md` | `business-catalog` | `templates/wiki/business/catalog.md` |
| Glossary | `wiki/business/glossary.md` | `glossary` | `templates/wiki/business/glossary.md` |
| Actor | `wiki/business/actors/<slug>.md` | `actor` | `templates/wiki/business/actor.md` |
| Process | `wiki/business/processes/<slug>.md` | `process` | `templates/wiki/business/process.md` |
| Business rule | `wiki/business/rules/br-###-<slug>.md` | `business-rule` | `templates/wiki/business/business-rule.md` |
| Requirement | `wiki/business/requirements/req-###-<slug>.md` | `requirement` | `templates/wiki/business/requirement.md` |
| Policy | `wiki/business/policies/<slug>.md` | `policy` | `templates/wiki/business/policy.md` |

Every business page is listed in `wiki/index.md` → `## Business` section, and every rule/requirement appears in the tables of the [[catalog]]. Operations are recorded in `wiki/log.md` under the name `grill-business`.

## 2. Language

### BIZ-L1 — 100% business language
- **Rule:** pages in `wiki/business/` describe the **what** and the **why** of the business, never **how** a system does it.
- **Reason:** the layer must be read and validated by non-technical people.
- **Example:** ✅ "The building manager may not let in a visitor without identification." ❌ "The `/visits` endpoint returns 403 if the `document` field is null."

### BIZ-L2 — Forbidden terms
Do not use (not even in examples or tables):

| Category | Forbidden terms |
|---|---|
| Integration | endpoint, API, request, response, payload, JSON, XML, webhook, HTTP, status code |
| Data | database, table (in the data storage sense), column, field (in the technical sense), record (in the technical sense), query, SQL, foreign key, technical ID |
| Architecture | microservice, service (in the technical sense), backend, frontend, server, queue, cache, cron, job |
| Interface | component, screen, button, modal, form (in the UI sense), front end |
| Delivery | deploy, build, pipeline, environment (dev/staging/prod), system version, branch |
| Code | function, method, class, variable, boolean, null, flag, script |

**Allowed:** "decision table" (rule format), "table" as a chart of business values (e.g. price table), "form" and "record" when they are business documents (e.g. "incident record in the logbook").

When in doubt, replace the term with the equivalent business action: "save to the database" → "record"; "the API validates" → "the rule requires".

### BIZ-L3 — Always the glossary terms
- **Rule:** every business noun used in a rule, requirement or process exists in the [[glossary]], with the same spelling. Synonyms listed as forbidden in the glossary are not used.
- **Reason:** one word, one meaning; avoids ambiguous rules.
- **Example:** ✅ "resident" (glossary term) ❌ "tenant", "user", "customer" for the same person.
- New term → goes into the glossary first, then into the rule.

## 3. Identifiers

### BIZ-I1 — Format
- Rules: `BR-###`; requirements: `REQ-###`. At least 3 digits, uppercase, zero-padded (`BR-007`, `BR-1024`).
- The frontmatter `id` matches the file prefix: `id: BR-012` ↔ `rules/br-012-<slug>.md`; `id: REQ-004` ↔ `requirements/req-004-<slug>.md`.

### BIZ-I2 — Numbering
- Next number = **highest existing number + 1** (also counting `deprecated` pages).
- **IDs are never reused**, not even after removal or deprecation.
- Renaming the slug is allowed; the ID stays.

## 4. Mandatory content

### BIZ-C1 — Mandatory source
- **Rule:** every `business-rule` has at least one source in `raw/` in the `sources` field. A policy must have its original text (law, contract, bylaws) in `raw/`.
- **Reason:** a rule without an origin can be neither validated nor defended.
- No source yet → record the conversation as raw (`/raw-source:add`) before creating the rule.

### BIZ-C2 — Mandatory examples
- **Rule:** every `business-rule` has an `## Examples` section with at least one happy path and one edge case, in **Given / When / Then** format, with concrete values.
- `## Decision table` is optional; use it when the rule combines two or more conditions.
- Every `requirement` has `## Acceptance criteria` in **Given / When / Then** format.

### BIZ-C3 — One rule = one statement
- **Rule:** the statement is a single sentence in the format "<Subject> must/may not <action> when <condition>."
- **Reason:** compound rules hide decisions and make traceability harder.
- **Example:** ✅ "A resident may not book the party room when they have an overdue condo fee." ❌ "A resident may not book the party room when overdue **and** must pay a 10% deposit." (two rules)

### BIZ-C4 — Rule type (`rule_type`)
| Value | When to use | Example |
|---|---|---|
| `constraint` | Forbids or requires something | "A visitor may not enter without the resident's authorization." |
| `calculation` | Defines how a value is obtained | "The late penalty is 2% of the fee plus 1% per month." |
| `derivation` | One piece of information follows from others | "A resident is considered delinquent when they have two overdue fees." |
| `enablement` | A fact allows or blocks an action | "The booking is only confirmed when the deposit is paid." |
| `inference` | A conclusion is drawn from facts | "If the package is not picked up within 7 days, it is considered abandoned." |

## 5. Lifecycle

### BIZ-V1 — Deprecation, never deletion
- A rule or requirement that no longer holds gets `status: deprecated` and `superseded_by: "[[br-...]]"` (or `"[[req-...]]"`) pointing to its replacement, when there is one.
- The page **stays** in the wiki and in the [[catalog]] (with status `deprecated`) to preserve history.
- Change of meaning = new rule with a new ID + deprecation of the old one. Wording adjustments that keep the meaning = `/wiki:increment` on the same rule.

### BIZ-V2 — Contradictions
- Conflicting sources are never resolved silently: record them with `> [!CAUTION] Contradiction` in the rule and a question under *Open questions* in the [[catalog]].

## 6. Traceability to the technical side

### BIZ-T1 — Tasks reference rules via `implements`
- **Rule:** every task (`wiki/tasks/`) that implements or changes business behavior declares `implements: [BR-012, REQ-004]` in its frontmatter with the IDs fulfilled.
- **Reason:** shows which rules already have an implementation and what is affected when a rule changes.
- The link is **one-way**: the task points to the rule; business pages never cite tasks, code or technical files.
- When a rule is deprecated, the tasks that implement it must be reviewed (`/ticket:new` for the adjustment).

## 7. Project rules
<!-- Additional project-specific rules, in the format:
### BIZ-X<n> — <title>
- **Rule:**
- **Reason:**
- **Example:** ✅ / ❌
- **Origin:** [[page]] · YYYY-MM-DD
-->
