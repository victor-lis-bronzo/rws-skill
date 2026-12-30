# RWS — Raw Sources, Wiki & Schema

> Turn your agent into the disciplined maintainer of a persistent project knowledge base.

`rws` is an agent skill for **Claude Code**, **Google Antigravity (`agy`)** and **Codex**, based on Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) pattern. Instead of rediscovering the project in every conversation (RAG), the agent **compiles** knowledge into an interlinked wiki and keeps it current.

Everything the skill writes is in English by default. To use another language, declare it in the project's `schema/schema.md`.

## The three layers

| Layer | Folder | Written by | Nature |
|---|---|---|---|
| Raw Sources | `raw/` | You (curation) | Immutable source of truth |
| Wiki | `wiki/` | The agent | Syntheses, entities, decisions, specs, with `index.md` and `log.md` |
| Schema | `schema/` | You + agent | Conventions and workflows that govern the agent |

Details: [skills/rws/core/architecture.md](skills/rws/core/architecture.md).

## Tests define "done" (TDD)

Knowledge that describes behavior declares its **expected tests** (Given/When/Then): the examples of each business rule, the acceptance criteria of each requirement, an `## Expected tests` section on entities, concepts and UI specs, and an `Expected test` line on schema rules. Tasks map them to test files, implement them first (RED → GREEN) and are only completed with all of them passing. The linter reports `Expected tests: done/declared`. Format: [conventions](skills/rws/core/conventions.md#expected-tests).

## Install

Pick one.

### 1. `npx skills` (Claude Code + Antigravity in one go)

```bash
npx skills add victor-lis-bronzo/rws-skill --skill rws -g -a claude-code -a antigravity-cli -y
```

Drop `-g` to install into the current project instead. Add `-a antigravity` for the Antigravity IDE, or `--copy` to copy files rather than symlink.

### 2. Claude Code plugin

```bash
claude plugin marketplace add victor-lis-bronzo/rws-skill
claude plugin install rws@rws-skill
```

Type `/rws:` to see every command in the menu, e.g. `/rws:grill`, `/rws:ticket:new` or `/rws:orchestrate`.

### 3. Antigravity plugin

```bash
git clone https://github.com/victor-lis-bronzo/rws-skill
agy plugin install ./rws-skill
```

Run `agy plugin list` to see the exact name.

### 4. Install script

```bash
# macOS / Linux / Git Bash
git clone https://github.com/victor-lis-bronzo/rws-skill; cd rws-skill
./scripts/install.sh                     # global, Claude + Antigravity
./scripts/install.sh --claude
./scripts/install.sh --agy
./scripts/install.sh --project ~/code/my-app
./scripts/install.sh --link              # symlink: `git pull` updates the skill
./scripts/install.sh --uninstall
```

```powershell
# Windows (PowerShell)
./scripts/install.ps1                    # global, Claude + Antigravity
./scripts/install.ps1 -Claude
./scripts/install.ps1 -Agy
./scripts/install.ps1 -Project C:\path\to\repo
./scripts/install.ps1 -Link
./scripts/install.ps1 -Uninstall
```

### Manual

Copy `skills/rws/` (the whole folder, it is self-contained) to:

| Where | Claude Code | Antigravity | Codex |
|---|---|---|---|
| Global | `~/.claude/skills/rws` | `~/.gemini/config/skills/rws` | `~/.codex/skills/rws` |
| Project | `.claude/skills/rws` | `.agents/skills/rws` | `.agents/skills/rws` |

For Codex, also add to the project's `AGENTS.md`: *"This project uses the RWS skill. Read schema/schema.md and wiki/index.md before every task."*

Manual, script and `npx skills` installs invoke as plain `/rws <command>`.

## Commands

Everything ships as **one skill** (`rws`), so there is a single install. In the Claude Code plugin, each command is its own menu entry: type `/rws:` and pick one (`/rws:grill`, `/rws:ticket:new`, `/rws:wiki:add payments`). In every other install, run workflows as arguments: `/rws grill`, `/rws ticket:new`, `/rws wiki:add payments`. Workflows live in `skills/rws/references/`, and the skill routes to the right one. Plain-text mentions such as "run ticket-new" work too.

Grammar: `/<scope>:<action>` with scopes `raw-source · wiki · schema · ticket` and actions `add · remove · increment · new · tdd · code · review`.

| Command | What it does |
|---|---|
| `/rws summary` | Summary so the agent can decide which workflow to use |
| `/setup-brown-space` | Audits an existing codebase, shows what it understood, seeds raw/wiki/schema |
| `/setup-green-space` | Defines and initializes a clean RWS architecture in a new project |
| `/grill` (alias `/rws grill-me`) | Socratic brainstorm until it understands what you want → writes wiki, schema and tasks |
| `/grill-design` | UI/UX brainstorm with named patterns and reference apps → `wiki/ui-specs/` + UI tasks |
| `/grill-business` | Business-only interview (no code, no tickets) → rules, requirements and processes in `wiki/business/`, readable by non-technical stakeholders |
| `/ticket:new` · `:add` | Create a wiki task + GitHub issue, or export an existing task to an issue |
| `/ticket:tdd` · `:code` · `:review` | TDD cycle: failing tests, green code, lint/conventional commit/closure |
| `/implement` | Builds one task inline with TDD, chosen by ticket, vertical or roadmap |
| `/orchestrate <backlog>` | Delivers a whole backlog: subagents code, review and QA each issue, and approved PRs are merged |
| `/raw-source:add` · `:remove` · `:increment` | Ingest, archive or version sources |
| `/wiki:add` · `:remove` · `:increment` | Create, remove or enrich pages |
| `/schema:add` · `:remove` · `:increment` | Create, remove or evolve rules |
| `/rws lint` | Health check (links, orphans, index, log, frontmatter, expected tests) |

### Getting started

No need to memorize commands: describe what you want (`/rws I want to add discount coupons`) and the skill picks the workflow.

- **New project:** `/setup-green-space`, then `/grill` to shape the requirements.
- **Existing project:** `/setup-brown-space` to audit the codebase and seed the base.
- **New material arrived:** `/raw-source:add`
- **About to design screens:** `/grill-design`
- **Business rules unclear:** `/grill-business` before `/grill`
- **Backlog ready to build:** open a new session and run `/orchestrate <backlog>`

### Orchestrating a backlog

`/rws orchestrate #12 #15 #18` (plugin: `/rws:orchestrate #12 #15 #18`; or task slugs, `vertical:billing`, a file, pasted text) turns the session into the Maestro. It shows the plan, asks for **one** confirmation, and then takes one issue at a time:

**Coder** (TDD + draft PR) → **CI Gate** (lint, typecheck, unit, `lint-rws`; no LLM) → **Reviewer** → **QA** → **UI/UX** (only for UI changes) → wiki update and **merge**.

![Orchestration flow](docs/orchestrate-flow.svg)

Each issue gets at most 2 CI retries and 2 rework cycles. After that, or when a decision is yours, it is labeled `needs-human` and only its dependents wait. The confirmation covers automatic merges; branch protection is always respected. How it works, step by step: [docs/orchestrate.md](docs/orchestrate.md).

## Repository layout

```
rws-skill/
├── .claude-plugin/      # Claude Code plugin + marketplace manifests
├── plugin.json          # Antigravity plugin manifest
├── claude/commands/     # menu entries of the Claude Code plugin; each one only calls the skill
├── scripts/             # install.sh, install.ps1, check-links.js
├── skills/rws/          # the skill: self-contained, this is what gets installed
│   ├── SKILL.md
│   ├── core/            # architecture, router, conventions, lifecycle, UI patterns
│   ├── templates/       # raw / wiki / schema page templates
│   ├── references/      # one file per workflow
│   └── bin/lint-rws.js  # dependency-free linter (Node >= 18)
├── docs/                # guides for people (orchestration flow and diagram)
├── examples/demo/       # sample project already in RWS format
└── AGENTS.md · CLAUDE.md · GEMINI.md   # thin agent adapters
```

## Lint

```bash
node skills/rws/bin/lint-rws.js <project-root>          # report
node skills/rws/bin/lint-rws.js <project-root> --json   # machine-readable
node skills/rws/bin/lint-rws.js examples/demo           # try it on the example
node scripts/check-links.js                             # validate the skill's links and menu entries
```

Exit code `1` on errors (useful in CI). An installed skill has the linter at `<skills-dir>/rws/bin/lint-rws.js`.

## Recommended tools

- **Obsidian** to browse the wiki (graph view, wikilinks, Dataview over frontmatter).
- **Obsidian Web Clipper** to bring web articles into `raw/`.
- **git**: the base is plain markdown, so history and branches come for free.

## Releasing

The version lives in both `plugin.json` (repo root, for agy) and `.claude-plugin/plugin.json` (Claude). Bump both.

A new workflow in `skills/rws/references/` also needs its menu entry in `claude/commands/`; `scripts/check-links.js` fails if one is missing.

## License

MIT
