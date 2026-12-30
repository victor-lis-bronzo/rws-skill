# /implement

**Goal:** orchestrate the mechanical construction of software from persistent specifications in the wiki, applying the full TDD cycle through to final delivery with a clean, traceable history.

To deliver several tasks unattended, with subagents and PRs, use [/orchestrate](./orchestrate.md).

## Ways to Invoke

| Invocation | Behavior |
|---|---|
| `/implement <slug-or-id>` | Runs the specific task directly (e.g. `/implement stripe-webhook` or `/implement #42`). |
| `/implement vertical:<name>` | Filters the pending tasks of that vertical and runs the highest-priority/unblocked one. |
| `/implement` or `/implement --roadmap` | Analyzes the wiki's whole task roadmap, determines the next viable task and runs it. |

---

## Steps

### 1. Target Resolution and Roadmap Analysis

1. **If a specific ticket was given**:
   - Locate `wiki/tasks/<slug>.md`.
   - Check that the dependencies declared in `depends_on` have `status: completed`.
   - If there are unfinished dependencies, warn the user before proceeding.

2. **If `vertical:<name>` or no arguments were given (Roadmap mode)**:
   - Scan all files in `wiki/tasks/*.md` with `status: planned`.
   - If `vertical:` was specified, keep only the tasks that belong to that vertical.
   - Build the logical ordering:
     1. Tasks with **all dependencies (`depends_on`) already finished** (`status: completed`);
     2. Ordered by priority level (`high` > `medium` > `low`);
     3. Creation order (`created`).
   - Present the summarized roadmap to the user:
     ```markdown
     ### Execution Roadmap: <vertical or general>
     1. 🟢 [[next-task]] (Priority: high · Dependencies resolved) 👈 Current target
     2. ⏳ [[future-task]] (Waiting for [[next-task]] to finish)
     ```
   - If more than one unblocked task has the same priority, use a multiple-choice question with the recommendation first.

---

### 2. Execution Pipeline (TDD → Code → Review)

Once the task's `<slug>` is defined, the orchestrator runs the 3 stages in an uninterrupted sequence:

```mermaid
flowchart LR
    A["/ticket:tdd\n(Red Phase)"] --> B["/ticket:code\n(Green Phase)"]
    B --> C["/ticket:review\n(Refactor + Commit + Sync)"]
```

1. **RED phase — [/ticket:tdd](./ticket-tdd.md)**:
   - Changes the status to `in_progress` (in the wiki and the GitHub issue).
   - Writes the unit/integration tests covering acceptance criteria, edge cases and every [expected test](../core/conventions.md#expected-tests) from the wiki and schema.
   - Runs the test suite and validates that the new tests fail for the right reason.

2. **GREEN phase — [/ticket:code](./ticket-code.md)**:
   - Implements the logic in production code, respecting `schema/schema.md`.
   - Runs the suite iteratively until **100% of tests are green**.
   - Ensures no pre-existing test regressed.

3. **REFACTOR & SYNC phase — [/ticket:review](./ticket-review.md)**:
   - Runs the project's linters and static checkers.
   - **Test gate:** every row of `## Test Traceability` is `green` or `n/a`; otherwise the pipeline stops here, without commit or completion.
   - Refactors duplication and simplifies the implementation while keeping the tests green.
   - Creates the strictly conventional commit:
     `git commit -m "<type>(<vertical>): <description> (#<issue>)"`
   - Updates `wiki/tasks/<slug>.md` to `status: completed`.
   - Updates affected entities with [/wiki:increment](./wiki-increment.md).
   - Closes the GitHub issue with a comment and the `status:done` label.
   - Records the closure in `wiki/log.md`.

---

### 3. Completion and Next Step

When the pipeline finishes:
- Report the delivery result (green tests, commit created, issue closed).
- If running within a vertical that has other planned tasks, ask whether to move on to the next roadmap item:
  *"Do you want to run the next task: `[[next-task-slug]]`? (/implement [[next-task-slug]])"*.
