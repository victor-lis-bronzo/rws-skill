# /setup-green-space

**Goal:** Initialize the RWS (Raw Sources, Wiki & Schema) knowledge base in a
new project (blank page), creating the right infrastructure from day one.

Unlike `/setup-brown-space` (which audits legacy code), `/setup-green-space` is
**direct and fast**: it collects the basic parameters, generates the files and prepares the agent for
the first brainstorm with `/grill` or the initial ingestion with `/raw-source:add`.

---

## Phase 0 — Pre-check
1. Check whether `raw/`, `wiki/` or `schema/` already exist in the current directory.
   - If they do: tell the user the RWS base is already initialized and suggest `/rws:summary`.
2. If the directory contains a lot of legacy code and no documentation:
   - Warn the user: *"This project seems to already have a codebase. Do you want to use `/setup-brown-space` to audit it first, or continue with the clean setup (`/setup-green-space`)?"*

---

## Phase 1 — Quick Parameters (Interactive)
Ask the essential questions (at most 2-3 objective questions with recommended options):
1. **Name and General Purpose**: *"What is the project's name and its main purpose in 1 sentence?"*
2. **Base Location**: *"Should the base live at the root (`./`) or in a dedicated folder (e.g. `docs/rws/`)?"* (Recommended default: root `./`).

Do not ask about the language: the base is created in English. Only use another one if the user explicitly asks for it, and record it in `schema/schema.md`.

---

## Phase 2 — Folder Structure (Scaffolding)
Create the following folders at the chosen destination:

```
<project-root>/
├── raw/
│   ├── _archive/
│   └── assets/
├── wiki/
│   ├── entities/
│   ├── concepts/
│   ├── decisions/
│   ├── ui-specs/
│   ├── syntheses/
│   └── sources/
└── schema/
```

---

## Phase 3 — Seeding the Master Files

Copy and customize the RWS templates (`templates/`):

### 1. `schema/schema.md`
Based on `templates/schema/schema-rules.md`, adjusting:
- Title: `<Project Name> project schema`
- Base root and wiki language (`en` by default).
- Rules section ready to receive the code and architecture conventions.

### 2. `wiki/overview.md`
Create the project's canonical overview:
```markdown
---
title: <Project Name> — Overview
type: overview
status: active
tags: [overview]
sources: []
related: []
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# <Project Name>

<Description of the main purpose given by the user in Phase 1>.

## Initial Goals and Scope
- 

## Architecture and Core Modules
<!-- Will be filled in by the first /grill sessions -->

## Next Steps
- Define entities and the domain model via `/grill`.
```

### 3. `wiki/index.md`
Based on `templates/wiki/index.md`, already with the first line under Overview:
```markdown
---
title: Index
type: index
updated: YYYY-MM-DD
---

# Index

> Last updated: YYYY-MM-DD · 1 page · 0 sources

## Overview
- [[overview]] — <Short project description>.

## Entities

## Concepts

## Decisions

## UI Specs

## Implementation Tasks

## Syntheses

## Sources

## Gaps
```

### 4. `wiki/log.md`
Based on `templates/wiki/log.md`, writing the first entry:
```markdown
---
title: Log
type: log
---

# Log

> Append-only. Format: `## [YYYY-MM-DD] <operation> | <title>`

## [YYYY-MM-DD] setup | Greenfield initialization (setup-green-space)
- RWS base initialized for the <Project Name> project.
- Created: [[overview]], wiki/index.md, wiki/log.md, schema/schema.md.
```

---

## Phase 4 — Agent Adapter Setup
Depending on the user's environment (Claude Code, Codex or Antigravity), create or update the files at the project root with the coupling block:

```markdown
## Knowledge base (RWS)
This project is governed by the **RWS (Raw Sources, Wiki & Schema)** architecture.
- Before any task, always read `schema/schema.md` and consult `wiki/index.md`.
- Follow the commands in the `/<scope>:<action>` format and consult the skill's router (`/rws:summary`) to decide on actions.
- `raw/` is immutable. Every wiki change updates `wiki/index.md` and `wiki/log.md`.
- Any request that adds or changes behavior follows the skill's `/implement` flow (test first), even without the command; it is only done with its expected tests passing.
```
*(Make sure `CLAUDE.md`, `AGENTS.md` or `GEMINI.md` is present).*

---

## Phase 4.1 — Business Layer (Optional)
Ask: *"Do you want to create the business rules section (`wiki/business/`) right away?"* (Recommended if the project is born from rules, contracts, bylaws or processes of a business area.)
If yes:
1. Create `wiki/business/` with the subfolders `actors/`, `processes/`, `rules/`, `requirements/` and `policies/`.
2. Create `wiki/business/catalog.md` and `wiki/business/glossary.md` from `templates/wiki/business/catalog.md` and `templates/wiki/business/glossary.md`.
3. Create `schema/business-rules.md` from `templates/schema/business-rules.md` (linked from `schema/schema.md`).
4. Add the `## Business` section to `wiki/index.md` (with `[[catalog]]` and `[[glossary]]`) and include the created files in the setup entry of `wiki/log.md`.

---

## Phase 5 — Validation and Next Steps
1. Run the internal linter:
   ```bash
   node <skill-path>/bin/lint-rws.js <project-root>
   ```
   Confirm 0 errors.
2. Confirm to the user that the new project is ready to receive knowledge and offer the immediate action menu:
   - **Option 1 (Recommended for new ideas/features)**: Run `/grill` to interview about the domain, architecture and first entities.
   - **Option 2 (If there are briefings/minutes/specs ready)**: Run `/raw-source:add` to paste or attach the first sources.
   - **Option 3 (If the initial focus is the interface)**: Run `/grill-design` to design visual flows and design tokens.
   - **Option 4 (If the user wants to start with the business rules)**: Run `/grill-business` to gather actors, glossary, processes, rules and requirements in business language, before any technical decision.
