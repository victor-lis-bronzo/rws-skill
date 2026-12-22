# /setup-brown-space

**Goal:** turn the implicit knowledge of a codebase into an explicit RWS base,
validated by the user. The agent **never** writes anything before Phase 3.

## Phase 0 — Pre-check
- If `raw/`, `wiki/` or `schema/` already exist: say so and ask whether to **complement** them (incremental mode) or abort.
- Ask (once, with a recommendation) whether the base should live at the root or in a subfolder (e.g. `docs/rws/`). Recommended default: root.

## Phase 1 — Discovery (read-only)
Explore breadth before depth:

| Target | What to look for |
|---|---|
| Root | README, LICENSE, CONTRIBUTING, `.env.example`, existing docs, CLAUDE.md/AGENTS.md |
| Manifests | `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `pom.xml`, `*.csproj`, lockfiles |
| Infra | Dockerfile, docker-compose, CI (`.github/workflows`), IaC (Terraform), deploy scripts |
| Data | migrations, ORM schemas (Prisma, TypeORM, SQLAlchemy), seeds |
| Entrypoints | `main`, `index`, `app`, routes/controllers, CLIs, workers, cron jobs |
| Domain | folder/module names, entities, services, business rules in code |
| Integrations | external SDKs, HTTP calls, queues, webhooks |
| Quality | tests (type, run command, which behaviors they cover), lint, typing, repeated patterns |
| History | `git log --oneline -n 30`, contributors, branches (if available) |

For large repositories: use subagents/parallel research per area, if the agent supports it.

## Phase 2 — Report back to the user (mandatory)
Present a report **before writing any file**, in this format:

```markdown
# What I understood about <project>

## In one sentence
<purpose of the system>

## Stack
| Layer | Technology | Evidence |
|---|---|---|

## Map of modules / domains
| Module | Responsibility | Key files |
|---|---|---|

## Main flows
1. <flow> — `file:line` → `file:line`

## External integrations
## Observed conventions (schema candidates)
## Risks, debt and gaps
## What I could NOT infer (questions for you)

## Proposed classification
| Interpretation | Destination | Page/file |
|---|---|---|
| Audit snapshot | raw | raw/YYYY-MM-DD-codebase-audit.md |
| General architecture | wiki | wiki/overview.md |
| Module X | wiki/entity | wiki/entities/x.md |
| Business rule Y | wiki/concept | wiki/concepts/y.md |
| "Use camelCase in DTOs" | schema | schema/schema.md#5-code-and-architecture-conventions |
```

How to classify each interpretation:
- **raw** → literal extracted facts (audit snapshot, dependency list, folder tree, copied existing docs). Immutable.
- **wiki** → the agent's interpretation/synthesis (what the module does, how the flows connect).
- **schema** → rules/conventions that should guide future work.

Ask the user to **correct, complete and approve**. Resolve the pending questions. Iterate until explicit approval.

## Phase 3 — Seeding (after approval)
1. Create the structure: `raw/`, `raw/_archive/`, `wiki/{entities,concepts,decisions,ui-specs,syntheses,sources}/`, `schema/`.
2. `raw/YYYY-MM-DD-codebase-audit.md` — factual snapshot of Phase 1 (with [raw-source-meta](../templates/raw/raw-source-meta.md) frontmatter). Relevant pre-existing docs can be referenced as raw (without moving the originals).
3. `schema/schema.md` from [schema-rules.md](../templates/schema/schema-rules.md), filled in with the observed and approved conventions.
4. `wiki/overview.md`, approved entity/concept pages (via the [/wiki:add](./wiki-add.md) procedure), with their [expected tests](../core/conventions.md#expected-tests). Do not invent completed tasks for existing behavior: untested behaviors stay as lint warnings and are listed as gaps.
5. `wiki/index.md` and `wiki/log.md` from the templates; first log entry: `## [YYYY-MM-DD] setup | Initial codebase audit`.
6. Create/update the project's agent file (`CLAUDE.md` / `AGENTS.md` / `GEMINI.md`, depending on what the user uses) with the block:
   ```markdown
   ## Knowledge base (RWS)
   This project uses the RWS skill. Before any task read `schema/schema.md` and `wiki/index.md`.
   Follow the /<scope>:<action> commands and consult the skill's router when in doubt.
   - Any request that adds or changes behavior follows the skill's `/implement` flow (test first), even without the command; it is only done with its expected tests passing.
   ```
7. Run `/rws:lint` and report the result.

## Phase 4 — Wrap-up
- List what was created (links).
- Suggest next steps: gaps to fill with `/grill`, screens without a spec → `/grill-design`, external sources to ingest → `/raw-source:add`.
