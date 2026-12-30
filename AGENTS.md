# AGENTS.md — RWS Skill (Codex and compatible agents)

This repository is the **RWS (Raw Sources, Wiki & Schema)** skill, based on
[Andrej Karpathy's LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) pattern.

Invocation: `/rws <command>` (e.g. `/rws grill`); in the Claude Code plugin, `/rws:<command>` (e.g. `/rws:grill`, `/rws:ticket:new`; the alias `grill-me` has no entry of its own). The commands below work as an argument or a plain-text mention.

## Main instruction
Before any task, read [skills/rws/SKILL.md](./skills/rws/SKILL.md) and follow the *Mandatory protocol*.
If unsure which procedure to use, consult [skills/rws/core/agent-router.md](./skills/rws/core/agent-router.md).

## Inviolable rules
1. `raw/` is immutable — read and cite, never edit.
2. `wiki/` is your responsibility — every write updates `wiki/index.md` and adds an entry to `wiki/log.md`.
3. `schema/` only changes with the user's explicit approval.
4. In `/grill`, `/grill-design` and `/grill-business`: one question at a time, always with a recommendation; nothing is written without explicit approval.

## Commands
Commands follow `/<scope>:<action>`. Since Codex does not register custom slash commands
the way other agents do, treat a plain-text mention of the command (e.g. "wiki:add payment")
as an invocation and follow the matching file:

| Command | Procedure |
|---|---|
| `rws:summary` | `skills/rws/core/agent-router.md` |
| `setup-brown-space` | `skills/rws/references/setup-brown-space.md` |
| `setup-green-space` | `skills/rws/references/setup-green-space.md` |
| `grill` / `grill-me` | `skills/rws/references/grill.md` |
| `grill-design` | `skills/rws/references/grill-design.md` |
| `grill-business` | `skills/rws/references/grill-business.md` |
| `ticket:{new,add,tdd,code,review}` | `skills/rws/references/ticket-<action>.md` |
| `implement` | `skills/rws/references/implement.md` |
| `orchestrate <backlog>` | `skills/rws/references/orchestrate.md` |
| `raw-source:{add,remove,increment}` | `skills/rws/references/raw-source-<action>.md` |
| `wiki:{add,remove,increment}` | `skills/rws/references/wiki-<action>.md` |
| `schema:{add,remove,increment}` | `skills/rws/references/schema-<action>.md` |
| `rws:lint` | `node skills/rws/bin/lint-rws.js <project-root>` |

## Installing in Codex
Copy `skills/rws/` to `~/.codex/skills/rws/` (or `.agents/skills/rws/` in the project) and add to the target
project's `AGENTS.md`: *"This project uses the RWS skill. Read schema/schema.md and wiki/index.md before every task."*
