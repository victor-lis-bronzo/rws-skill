# /grill-business

**Goal:** develop **business rules, requirements and processes** without talking about implementation,
and record them in `wiki/business/` in **100% business language** — documents that a
non-technical stakeholder (manager, legal, operations, customer) can read, validate and sign off on.

> `/grill-business` answers **"what must be true in the business"**. **"How the system does it"**
> belongs to [/grill](./grill.md) and **"how the user sees it"** to [/grill-design](./grill-design.md).

## Preparation (silent)
1. Read `schema/business-rules.md`. If it does not exist, make a note to **propose at the gate** creating it from the
   [business-rules.md](../templates/schema/business-rules.md) template.
2. Read `wiki/business/catalog.md`, `wiki/business/glossary.md` and the pages that already exist in
   `wiki/business/` (actors, processes, rules, requirements, policies) related to the topic.
3. Read the relevant sources in `raw/`: minutes, interview transcripts, contracts, bylaws,
   laws/standards, business spreadsheets and emails.
4. **Do not read code.** A business rule is born from the business, not from the current implementation — if the code
   diverges from the rule, that is a technical follow-up, not a source.
5. Find the next free ID in each series (`BR-###`, `REQ-###`): **highest existing ID + 1**,
   including `deprecated` pages. IDs are never reused.

## Conduct rules
1. **One question at a time.** Never dump a questionnaire.
2. **Every question comes with your recommendation** and the reason. Offer 2-4 options (use the
   multiple-choice question tool if the agent has one), **with the recommended one first**.
3. **Talking about code, architecture, databases, APIs or screens is forbidden.** If the subject comes up
   (from the user or the agent), record it under **"Technical follow-ups"** and return to the business; those
   follow-ups feed a later `/grill` or `/grill-design`.
4. **Concrete examples first** (*Specification by Example*): ask for real cases
   (*"tell me about the last time this happened"*), derive the rule from them and **confirm the
   statement** with the user. Every rule comes out with at least one Given/When/Then example.
   Those examples (and the requirements' acceptance criteria) are the [expected tests](../core/conventions.md#expected-tests) the implementation
   must pass; do not mention test files or code on business pages.
5. **Watch the vocabulary.** Every new or ambiguous term goes into the glossary. Point out conflicting
   synonyms (*"you said 'customer' and 'resident' — are they the same person?"*) and settle on one canonical term.
6. **Separate policy from rule.** Policy = broad guideline (*"we prioritize residents' safety"*);
   rule = atomic and verifiable (*"a visitor only enters with the resident's authorization"*). One policy
   usually gives rise to several rules.
7. **One rule = one statement.** If the statement has an "and"/"or" hiding two rules, split it.
8. **If the answer is in the wiki or in `raw/`, do not ask** — just confirm (*"The March 12 minutes say X; does it still hold?"*).
9. Point out contradictions between rules, with the wiki or with sources (contracts, laws) — politely.
10. Keep a **decision map** visible (resolved ✅ / pending ⏳) every ~5 questions.
11. Stop asking when new answers no longer change the rules.

## Decision tree (walk through what is relevant, in this order)

| Branch | Typical questions |
|---|---|
| **Business goal** | What outcome does the business want? What pain does it solve? How will we know it worked? |
| **Actors** | Who takes part (people, roles, departments, partners)? Who decides, who executes, who is affected? |
| **Glossary** | What exactly does each term mean? Are there synonyms? Does any term change meaning between departments? |
| **Processes** | How is it done today (step by step)? How should it be done? What starts and what ends the process? |
| **Rules per process** | What is mandatory, forbidden or allowed at each step? Who can do what? |
| **Exceptions and edge cases** | What if information is missing? Outside business hours? If two things happen at once? Who approves the exception? |
| **Calculations, deadlines and limits** | How is it calculated (amounts, penalties, discounts)? Which deadlines? Which minimum/maximum limits? Rounding? |
| **Policies and compliance** | Privacy law (GDPR, LGPD), contracts, bylaws, industry standards: what do they require? How long must it be kept? Who can see it? |
| **Requirements and acceptance criteria** | What does the business need to exist? Priority (must/should/could/wont)? How does the stakeholder accept it? |
| **Out of scope** | What, explicitly, will not be addressed now? |

## Classifying rules (`rule_type`)

| Type | When to use | Example |
|---|---|---|
| `constraint` | Requires or forbids something | "A visitor only enters with the resident's authorization." |
| `calculation` | Produces a value by formula | "The late penalty is 2% of the amount plus 1% per month." |
| `derivation` | Deduces a fact/state from other facts | "A unit with 3 unpaid bills is considered delinquent." |
| `enablement` | Allows (or triggers) an action when the condition is true | "A resident in good standing may book the party room." |
| `inference` | Concludes a classification/decision from criteria | "A package not picked up within 30 days is considered abandoned." |

Rules with many combinations of conditions become a **decision table** (conditions × result).

## Synthesis
At the end, present:

```markdown
# Grill-business synthesis: <topic>

## Business goal

## Actors
| Actor | Role | Page |
|---|---|---|

## Glossary (new / changed)
| Term | Definition | Synonyms to avoid | Action |
|---|---|---|---|

## Processes
<!-- how it is today → how it should be; mermaid flowchart in business language, if it helps -->

## Rules
| ID | Statement | Type | Origin | Examples |
|---|---|---|---|---|
| BR-012 | <atomic, verifiable statement> | constraint | raw/YYYY-MM-DD-minutes-x.md | Given/When/Then (summary) |

## Decision tables
| Condition A | Condition B | Result |
|---|---|---|

## Requirements
| ID | Need | Priority | Rules |
|---|---|---|---|
| REQ-004 | <what the business needs> | must | BR-012, BR-013 |

## Policies
## Out of scope
## Open questions
## Technical follow-ups (for /grill or /grill-design)

## What will be written
| Destination | File | Action |
|---|---|---|
| wiki | wiki/business/rules/br-012-<slug>.md | /wiki:add |
| wiki | wiki/business/requirements/req-004-<slug>.md | /wiki:add |
| wiki | wiki/business/processes/<slug>.md | /wiki:add or /wiki:increment |
| wiki | wiki/business/actors/<slug>.md | /wiki:add or /wiki:increment |
| wiki | wiki/business/policies/<slug>.md | /wiki:add |
| wiki | wiki/business/catalog.md · glossary.md | /wiki:increment |
| schema | schema/business-rules.md | /schema:add (1st time) or /schema:increment |
| raw | raw/YYYY-MM-DD-grill-business-<slug>.md (optional) | transcript |
```

## Explicit approval (gate)
Ask: **"Do you approve the synthesis and writing the rules, requirements and glossary? (yes / adjust)"**.
Only accept unambiguous answers as approval ("yes", "approved", "1", "go ahead", or the equivalent in the user's language).
Without approval → **write nothing**; keep adjusting.

> `/grill-business` **does not create tasks or issues**. Taking rules to a technical solution is the job of `/grill`.

## Formalization (after approval)
1. If approved, create `schema/business-rules.md` from the
   [business-rules.md](../templates/schema/business-rules.md) template via [/schema:add](./schema-add.md)
   (or adjust it via [/schema:increment](./schema-increment.md)).
2. Optional: save the summarized transcript as `raw/YYYY-MM-DD-grill-business-<slug>.md` —
   **the user's answers are a primary source** and rules can cite it in `sources`.
3. Run [/wiki:add](./wiki-add.md) for each new page, from the templates in
   `templates/wiki/business/` ([actor](../templates/wiki/business/actor.md),
   [process](../templates/wiki/business/process.md),
   [business-rule](../templates/wiki/business/business-rule.md),
   [requirement](../templates/wiki/business/requirement.md),
   [policy](../templates/wiki/business/policy.md)):
   - rule → `wiki/business/rules/br-###-<slug>.md`, `id: BR-###` matching the file name,
     `rule_type`, `sources` pointing to `raw/` (mandatory) and an `## Examples` section (Given/When/Then);
   - requirement → `wiki/business/requirements/req-###-<slug>.md`, `id: REQ-###`, `priority`,
     `rules: ["[[br-...]]"]` and an `## Acceptance criteria` section.
   - IDs allocated as **highest existing + 1**; never reuse.
4. Run [/wiki:increment](./wiki-increment.md) on the affected existing pages. A rule whose meaning
   changed **is not deleted**: mark it `status: deprecated` with `superseded_by` pointing to the new one.
5. Update `wiki/business/catalog.md` (all rules/requirements with ID, statement and status) and
   `wiki/business/glossary.md` (new/changed terms). If they do not exist, create them from the
   [catalog](../templates/wiki/business/catalog.md) and [glossary](../templates/wiki/business/glossary.md) templates.
6. Update `wiki/index.md`, `## Business` section.
7. Append to `wiki/log.md`: `## [YYYY-MM-DD] grill-business | <topic>` listing the files touched
   and the IDs created/changed.
8. Suggest a next step: `/grill` (take the rules to a technical solution and tasks, with `implements: [BR-..., REQ-...]`
   — starting with the *Technical follow-ups*), `/grill-design` (if there is a relevant user journey), `/rws:lint`.
