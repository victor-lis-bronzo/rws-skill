---
title: Schema
type: schema
updated: YYYY-MM-DD
---

# <name> project schema

> Read by the agent at the start of every session. Changes only with user approval (`/schema:*`).
> Base: RWS skill — Raw Sources, Wiki & Schema.

## 1. Location and language
| Item | Value |
|---|---|
| Base root | `./` (raw/, wiki/, schema/) |
| Wiki language | en |
| Reading tool | Obsidian / VS Code / GitHub |

## 2. Page types
Skill defaults: `overview`, `entity`, `concept`, `decision`, `ui-spec`, `synthesis`, `source-summary`.

| Extra type | Folder | Template | When to use |
|---|---|---|---|

## 3. Tag taxonomy
| Tag | Meaning |
|---|---|

## 4. Project workflows
- Ingestion: one by one with discussion (default) / batch
- Lint: every ~10 ingestions
- When a feature is finished: `/wiki:increment` on the spec and the decision with the actual state

## 5. Code and architecture conventions
<!-- Rules in the format:
### <ID> — <title>
- **Rule:**
- **Reason:**
- **Example:** ✅ / ❌
- **Expected test:** <what an automated test asserts> | n/a — <reason>
- **Origin:** [[page]] · YYYY-MM-DD
-->

### Test conventions
<!-- framework, run command, where test files live, mock/fixture patterns -->

## 6. Other rules
- Design system: `schema/design-system.md`
