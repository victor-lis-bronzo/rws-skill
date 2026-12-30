# How `/orchestrate` works

`/orchestrate` delivers a backlog from a fresh session. The main agent becomes the **Maestro** and hands each issue to short-lived subagents. A deterministic gate runs before any LLM review, and agents exchange short JSON handoffs instead of long conversations.

This page explains the flow to people. The agents follow [orchestrate.md](../skills/rws/references/orchestrate.md) (Maestro) and [orchestrate-roles.md](../skills/rws/references/orchestrate-roles.md) (roles and JSON contract); if this page disagrees with them, they win.

![Orchestration flow: preflight, Coder, CI Gate, Reviewer, QA, optional UI/UX, Maestro Close, with rework loops and a circuit breaker](./orchestrate-flow.svg)

## Running it

Open a new session in the project and pass the backlog:

```text
/rws orchestrate #12 #15 #18
```

In the Claude Code plugin, use `/rws:rws orchestrate …`. The backlog can also be task slugs, `vertical:<name>`, a file or pasted text. With no argument, it takes every planned task in the wiki.

The Maestro first checks the tools, the test baseline and the order of the issues, then shows the plan and asks for **one** confirmation. After that it runs on its own, so read the plan carefully: your yes covers the automatic merges.

## Who does what

| Role | Does | Hands over |
|---|---|---|
| **Maestro** | Picks one issue at a time, prepares the minimal packet, routes the results and closes the issue | Issue ID, spec links, counters |
| **Coder** | Implements with TDD, updates the affected wiki pages, commits, opens a draft PR and exits | The PR |
| **CI Gate** | Lint, typecheck, unit tests and `lint-rws`, run by the Maestro without an LLM | Pass, or the failed command |
| **Reviewer** | Security, solves the issue, scope (`ok`/`split`), maintainability | Pass, rework or split |
| **QA** | Runs the full suite and checks that the tests really prove the wiki specs | Pass or fail |
| **UI/UX** | Checks the design system and the user flow with mock/seed data | Pass or fail |

UI/UX runs only when the interface changed **and** the app can run locally. Without an environment, you choose in the confirmation: merge the PR marked "not validated" or leave it ready for you.

## When something fails

- **CI Gate or Coder** → a fresh Coder gets the error. At most 2 retries (`ci_retries`).
- **Reviewer, QA or UI/UX** → the Maestro sends the blockers to a fresh Coder, or splits the issue in two. At most 2 returns, shared by the three roles (`cycle`).
- **Every fix starts again at the CI Gate.**
- **Circuit Breaker** → past a limit, or when a decision needs a person, the PR stays unmerged with the label `needs-human`. The issues that depend on it wait; the independent ones continue. A shared cause, such as a broken test environment, stops the whole queue.

## Closing an issue

The Maestro completes the task, wiki and log **on the PR branch**, takes the PR out of draft, waits for the remote checks, merges exactly the commit that was checked and closes the GitHub issue. Code and knowledge reach the base branch together. Branch protection and required approvals are never bypassed.

## If the session dies

Open a new session and run the same command. The state is in the repository: the branch `rws/<slug>`, the PR, and one hidden line in the PR body with the two counters. Work resumes at the CI Gate, after you confirm it. Only PRs from this repository opened by you are resumed, and issues already delivered are skipped.

## Editing the diagram

Open [orchestrate-flow.excalidraw](./orchestrate-flow.excalidraw) at [excalidraw.com](https://excalidraw.com), then export it as SVG over `orchestrate-flow.svg`. Change both files together.
