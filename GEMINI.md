# GEMINI.md — RWS Skill (Antigravity)

This repository is the **RWS (Raw Sources, Wiki & Schema)** skill.

- Master skill: [skills/rws/SKILL.md](./skills/rws/SKILL.md) (`name: rws`) — read it before acting.
- Decision router: [skills/rws/core/agent-router.md](./skills/rws/core/agent-router.md).
- Workflows live in `skills/rws/references/<name>.md`; the `rws` skill is installed as a single self-contained folder (`agy plugin install <repo>` or `scripts/install.sh --agy`). In conversation text, `/ticket:new` and `/ticket-new` are equivalent.

Invocation: `/rws <command>` (e.g. `/rws grill`); in the Claude Code plugin, `/rws:<command>` (e.g. `/rws:grill`, `/rws:ticket:new`; the alias `grill-me` has no entry of its own). The commands below work as an argument or a plain-text mention.

## Rules
1. `raw/` immutable · `wiki/` maintained by the agent (always update `index.md` + `log.md`) · `schema/` only with approval.
2. Use the multiple-choice question tool in `/grill`, `/grill-design` and `/grill-business`, with the recommended option first.
3. In `/setup-brown-space` on large repositories, delegate the module scan to research subagents.
4. In `/ticket:tdd` and `/ticket:code`, strictly follow the RED and GREEN phases. In `/ticket:review`, create strict conventional commits.
5. In `/orchestrate`, dispatch each role to a subagent; without subagents, follow its *Fallbacks* section.
6. Command mapping: identical to [CLAUDE.md](./CLAUDE.md#command-map). Accept `/ticket:new` and `/ticket-new`, `/wiki:add` and `/wiki-add`, etc. interchangeably.
