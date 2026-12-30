---
name: rws-summary
description: >-
  RWS decision summary (/rws:summary). Consult it whenever you are unsure which
  RWS workflow/command to use for the current situation.
---

# Agent Router — "Which workflow do I use?"

Read from top to bottom and **stop at the first line that matches**.

## 1. Quick decision tree

```mermaid
flowchart TD
    A["New user message"] --> B{"Do raw/, wiki/, schema/ exist?"}
    B -- No --> C{"Is there existing code/project?"}
    C -- Yes --> SBS["/setup-brown-space"]
    C -- No --> SGS["/setup-green-space"]
    B -- Yes --> D{"What is the intent?"}
    D -- "Vague idea/feature" --> G["/grill"]
    D -- "Screen, layout, UX" --> GD["/grill-design"]
    D -- "Business rules / requirements (no code)" --> GB["/grill-business"]
    D -- "Create task + issue" --> TN["/ticket:new"]
    D -- "Build code / TDD" --> IMP["/implement"]
    D -- "Deliver a whole backlog" --> ORC["/orchestrate"]
    D -- "New external material" --> RA["/raw-source:add"]
    D -- "Question about the project" --> Q["Query: index.md → pages → raw"]
    D -- "New fact about something documented" --> WI["/wiki:increment"]
    D -- "New rule/convention" --> SA["/schema:add"]
    D -- "Health of the base" --> L["/rws:lint"]
```

## 2. Routing table

| Situation / Symptom | Use |
|---|---|
| Existing repository without `wiki/`; "understand this code", "audit the repo" | `/setup-brown-space` |
| Brand-new project (greenfield); define a clean RWS architecture | `/setup-green-space` |
| New idea, vague feature, confusing business rule, "help me think" | `/grill` |
| Screens, layout, navigation flow, components, design system, "what should it look like" | `/grill-design` |
| Business rules, requirements, processes, policies; "what the business demands", stakeholder conversation without talking about code (no tickets) | `/grill-business` |
| Formalize a task in the wiki and open a synced GitHub issue | `/ticket:new` |
| Export/sync a GitHub issue from a task that already exists in the wiki | `/ticket:add` |
| Write automated tests before the code (RED phase) | `/ticket:tdd` |
| Implement production code to make the tests pass (GREEN phase) | `/ticket:code` |
| Lint, type checking, conventional commit, close issue and update wiki | `/ticket:review` |
| Implement one task by ticket, or the next one of a vertical or roadmap | `/implement` |
| Deliver a list of issues, a vertical or the whole roadmap with subagents and PRs; "here is the backlog" | `/orchestrate` |
| Plain request to build or fix behavior, no command ("implement X", "fix Y") | `/implement` (create the task first if there is none) |
| User pasted/attached an article, PDF, transcript, screenshot, dump, issue, thread | `/raw-source:add` |
| New version of/addendum to an existing source | `/raw-source:increment` |
| Wrong, duplicate or no longer valid source | `/raw-source:remove` |
| New concept/entity/decision without a page | `/wiki:add` |
| New information about an existing page, contradiction found | `/wiki:increment` |
| Obsolete, duplicate or merged page | `/wiki:remove` |
| New convention, page category, architecture or design rule | `/schema:add` |
| Adjustment to an existing convention | `/schema:increment` |
| Abandoned convention | `/schema:remove` |
| Question about the project | **Query** ([lifecycle.md](./lifecycle.md#query)); if the answer is valuable, offer `/wiki:add` |
| Broken links, orphans, outdated index, periodic review | `/rws:lint` |

## 3. Tie-breaking rules

1. **Unsure between `add` and `increment`** → search `index.md`. Is there a page/source on the subject? `increment`. Otherwise, `add`.
2. **Unsure between `wiki` and `schema`** → *describes the project* (what) = wiki; *describes how to maintain the base or how to build* (rule) = schema.
3. **Unsure between `raw-source` and `wiki`** → came from outside and must be preserved literally = raw; is the agent's interpretation/synthesis = wiki.
4. **Unsure between `/grill` and `/grill-design`** → behavior/data/rules = `/grill`; appearance/interaction/visual flow = `/grill-design`. Large features: `/grill` first, then `/grill-design`.
5. **Unsure between `/grill-business`, `/grill` and `/grill-design`** → *what the business demands* (rule, requirement, policy, in stakeholder language) = `/grill-business`; *how the system does it* = `/grill`; *how it looks* = `/grill-design`. Feature whose business side is still hazy: `/grill-business` → `/grill` → `/grill-design`.
6. **Unsure between `/ticket:new` and `/implement`** → `/ticket:new` only plans/records the task (wiki + issue); `/implement` gets hands-on with the code using TDD.
7. **Unsure between `/implement` and `/orchestrate`** → one task with the user following along = `/implement`; several tasks delivered unattended, with PRs merged after review = `/orchestrate`. Start `/orchestrate` only when the user asks for it, by command or in words ("here is the backlog, deliver it"); otherwise just suggest it. Its confirmation is always required.
8. **"Is this wiki page / rule implemented?"** → check its [expected tests](./conventions.md#expected-tests) with `/rws:lint`, not the page `status`.
9. **Destructive action (`remove`)** → always confirm with the user first.
10. **Still unsure** → ask the user, offering the 2 most likely options with your recommendation.

## 4. Common chains

| Flow | Sequence |
|---|---|
| Starting a new project | `/setup-green-space` → `/grill` or `/raw-source:add` |
| Onboarding a legacy project | `/setup-brown-space` → (`/raw-source:add` + `/wiki:add`)× N → `/schema:add` |
| Business discovery | `/raw-source:add` (minutes/contracts) → `/grill-business` → approval → `/wiki:add` (rules/requirements) → `/grill` |
| New feature (end to end) | `/grill` → approval → `/wiki:add` + `/ticket:new` → `/implement` |
| New screen (UI end to end) | `/grill-design` → approval → `/wiki:add` (ui-spec) + `/ticket:new` (ui) → `/implement` |
| Backlog delivery (new session) | `/grill` → `/ticket:new` × N → `/orchestrate <backlog>` |
| Step-by-step execution | `/ticket:tdd` → `/ticket:code` → `/ticket:review` |
| Material ingestion | `/raw-source:add` → cascading `/wiki:add` / `/wiki:increment` |
| Maintenance | `/rws:lint` → `/wiki:increment` / `/wiki:remove` for each finding |
