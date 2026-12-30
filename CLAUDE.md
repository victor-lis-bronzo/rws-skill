# CLAUDE.md — RWS Skill (Claude Code)

This repository is the **RWS (Raw Sources, Wiki & Schema)** skill.
The canonical instruction is in [skills/rws/SKILL.md](./skills/rws/SKILL.md): **read it in full before acting**.

Invocation: `/rws <command>` (e.g. `/rws grill`); in the Claude Code plugin, `/rws:<command>` (e.g. `/rws:grill`, `/rws:ticket:new`; the alias `grill-me` has no entry of its own). The commands below work as an argument or a plain-text mention.

## How Claude Code should operate
1. At the start of the session, follow the *Mandatory protocol* in [skills/rws/SKILL.md](./skills/rws/SKILL.md#2-mandatory-protocol-every-session).
2. Unsure what to do → [skills/rws/core/agent-router.md](./skills/rws/core/agent-router.md).
3. When you receive a command, open the matching workflow reference (`skills/rws/references/`) and follow it step by step.

## Command map
| Typed command | File to follow |
|---|---|
| `/rws:summary` | `skills/rws/core/agent-router.md` |
| `/setup-brown-space` | `skills/rws/references/setup-brown-space.md` |
| `/setup-green-space` | `skills/rws/references/setup-green-space.md` |
| `/grill`, `/grill-me` | `skills/rws/references/grill.md` |
| `/grill-design` | `skills/rws/references/grill-design.md` |
| `/grill-business` | `skills/rws/references/grill-business.md` |
| `/ticket:new` · `:add` | `skills/rws/references/ticket-<action>.md` |
| `/ticket:tdd` · `:code` · `:review` | `skills/rws/references/ticket-<action>.md` |
| `/implement` | `skills/rws/references/implement.md` |
| `/orchestrate <backlog>` | `skills/rws/references/orchestrate.md` |
| `/raw-source:add` · `:remove` · `:increment` | `skills/rws/references/raw-source-<action>.md` |
| `/wiki:add` · `:remove` · `:increment` | `skills/rws/references/wiki-<action>.md` |
| `/schema:add` · `:remove` · `:increment` | `skills/rws/references/schema-<action>.md` |
| `/rws:lint` | `node skills/rws/bin/lint-rws.js <project-root>` + `skills/rws/core/lifecycle.md#lint` |

## Claude Code tips
- Use `AskUserQuestion` (when available) for the questions in `/grill`, `/grill-design` and `/grill-business`, always with the recommended option first.
- Use subagents (`Task`) to scan modules in parallel during `/setup-brown-space` on large repositories.
- To install as a plugin: `claude plugin marketplace add <url>` and `claude plugin install rws@rws-skill`. See the [README](./README.md#install).
