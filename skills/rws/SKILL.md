---
name: rws
description: >-
  RWS (Raw Sources, Wiki & Schema): a persistent, LLM-maintained knowledge base
  architecture based on Andrej Karpathy's "LLM Wiki" pattern. ALWAYS use it when the
  project contains raw/, wiki/ or schema/ folders, or when the user asks to audit a
  codebase, record knowledge, plan features (grill), plan UI/UX (grill-design), develop
  business rules/requirements without talking about code (grill-business), deliver a whole
  backlog with subagents (orchestrate), or run commands
  in the /<scope>:<action> format (raw-source, wiki, schema × add, remove, increment).
argument-hint: "<command> [args], e.g. grill | grill-design | grill-business | ticket:new | wiki:add | implement | orchestrate <backlog> | rws:lint"
---

# RWS — Raw Sources, Wiki & Schema

> General instruction. If this skill is active, **read this whole file before any action**
> and consult the [Agent Router](./core/agent-router.md) whenever you need to decide what to do.
> Exception: a subagent dispatched by `/orchestrate` reads only its packet and [its role](./references/orchestrate-roles.md).

## 1. The model in 30 seconds

| Layer | Folder (in the user's project) | Owner | Golden rule |
|---|---|---|---|
| **Raw Sources** | `raw/` | User | **Immutable.** The agent reads and cites, never edits. |
| **Wiki** | `wiki/` | Agent | The agent writes, connects and keeps everything consistent. `wiki/business/` holds rules and requirements in business language (no code). |
| **Schema** | `schema/` | User + Agent | Conventions and workflows. Co-evolves with user approval. |

Full details: [core/architecture.md](./core/architecture.md).

## 2. Mandatory protocol (every session)

1. **Detect the state** of the project:
   - No `raw/`, `wiki/`, `schema/` → suggest `/setup-green-space` (new project) or `/setup-brown-space` (existing codebase).
   - They exist → read `schema/schema.md`, then `wiki/index.md`, then the last 5 entries of `wiki/log.md`.
2. **Route the user's intent** with [agent-router.md](./core/agent-router.md).
   - **No command needed for TDD**: any request that adds or changes behavior ("implement X", "fix Y") follows [/implement](./references/implement.md). With no task yet, create it first with [/ticket:new](./references/ticket-new.md), asking before opening the GitHub issue. Changes that alter no behavior (docs, formatting, renames) are exempt.
3. **Answer questions from the wiki first** (index → pages → raw to confirm). Cite pages with `[[wikilinks]]` and sources with `raw/<file>#<section>`.
4. **Every wiki change** updates `wiki/index.md` and adds an entry to `wiki/log.md`.
5. **Every schema change** requires explicit user approval.
6. **Good answers become pages**: relevant analyses, comparisons and syntheses are offered for `/wiki:add`.
7. **Behavior is done only with passing tests**: pages and schema rules declare [expected tests](./core/conventions.md#expected-tests); tasks implement them test-first and are only completed with all of them green.
8. **Output in English**: pages, questions, reports, issues and commits are written in English, even when the user writes in another language, unless `schema/schema.md` declares another one ([conventions](./core/conventions.md#language)).

## 3. Commands

**How to invoke:** `/rws <command> [args]`, for example `/rws grill`, `/rws ticket:new`, `/rws wiki:add payments` (in the Claude Code plugin, each command has its own entry: `/rws:grill`, `/rws:ticket:new`, `/rws:wiki:add payments`). The `/ticket-new` form (hyphenated) and plain-text mentions also work. The arguments received after `/rws` are the command: open the matching workflow from the table below. If they are a request in plain words instead of a command (`/rws I want to add discount coupons`), pick the workflow with the [router](./core/agent-router.md), say which one you chose and follow it; if two fit, ask. Choose `/orchestrate` only when they ask to deliver a backlog or several tasks; otherwise just suggest it. With no arguments, run the protocol in section 2 and offer the [router](./core/agent-router.md) menu.

Grammar: `/<scope>:<action>` — scopes `raw-source | wiki | schema | ticket`, actions `add | remove | increment | new | tdd | code | review`.

| Command | Workflow |
|---|---|
| `/rws:summary` | [core/agent-router.md](./core/agent-router.md) — which workflow to use in each situation |
| `/setup-brown-space` | [setup-brown-space](./references/setup-brown-space.md) |
| `/setup-green-space` | [setup-green-space](./references/setup-green-space.md) |
| `/grill` (`/grill-me`) | [grill](./references/grill.md) |
| `/grill-design` | [grill-design](./references/grill-design.md) |
| `/grill-business` | [grill-business](./references/grill-business.md) — business rules and requirements, no tickets |
| `/ticket:new` · `:add` | [new](./references/ticket-new.md) · [add](./references/ticket-add.md) |
| `/ticket:tdd` · `:code` · `:review` | [tdd](./references/ticket-tdd.md) · [code](./references/ticket-code.md) · [review](./references/ticket-review.md) |
| `/implement` | [implement](./references/implement.md) — one task, built inline |
| `/orchestrate <backlog>` | [orchestrate](./references/orchestrate.md) — a whole backlog through subagents, gates and PRs ([roles and handoff contract](./references/orchestrate-roles.md)) |
| `/raw-source:add` · `:remove` · `:increment` | [add](./references/raw-source-add.md) · [remove](./references/raw-source-remove.md) · [increment](./references/raw-source-increment.md) |
| `/wiki:add` · `:remove` · `:increment` | [add](./references/wiki-add.md) · [remove](./references/wiki-remove.md) · [increment](./references/wiki-increment.md) |
| `/schema:add` · `:remove` · `:increment` | [add](./references/schema-add.md) · [remove](./references/schema-remove.md) · [increment](./references/schema-increment.md) |
| `/rws:lint` | `node <skill>/bin/lint-rws.js <project-root>` + [core/lifecycle.md](./core/lifecycle.md#lint) |

## 4. References

- [core/architecture.md](./core/architecture.md) — the three layers and why they work
- [core/agent-router.md](./core/agent-router.md) — decision summary
- [core/conventions.md](./core/conventions.md) — names, frontmatter, wikilinks
- [core/index-and-log.md](./core/index-and-log.md) — format of `index.md` and `log.md`
- [core/lifecycle.md](./core/lifecycle.md) — Ingest, Query, Lint, Compounding
- [core/ui-patterns-catalog.md](./core/ui-patterns-catalog.md) — UI patterns × reference apps
- [templates/](./templates/) — page templates (business layer: [templates/wiki/business/](./templates/wiki/business/) + [templates/schema/business-rules.md](./templates/schema/business-rules.md))

## 5. Prohibitions

- ❌ Editing or deleting files in `raw/` (except moving them to `raw/_archive/` via `/raw-source:remove` with approval).
- ❌ Creating a wiki page without recording it in `index.md` and `log.md`.
- ❌ Changing `schema/` without explicit approval.
- ❌ Stating facts without a source: every non-trivial claim in the wiki points to `raw/` or another page.
