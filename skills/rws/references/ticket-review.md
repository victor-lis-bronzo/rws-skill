# /ticket:review

**Goal:** finish the delivery cycle by ensuring static code quality, schema compliance, a standardized Git history via conventional commits, the new reality persisted in the wiki, and the issue closed.

> Inside [/orchestrate](./orchestrate.md), the Coder runs only steps 1-3 and stages files by name; the Maestro does the rest after review.

## Steps

1. **Static Quality and Refactoring (REFACTOR)**:
   - Run the project's lint and type-checking commands (e.g. `npm run lint`, `tsc --noEmit`, `flake8`, `golangci-lint`).
   - Refactor code duplication, confusing names or complex structures introduced in the code phase, without changing behavior.
   - Re-run the tests to ensure everything stays 100% green after refactoring.

2. **Test Gate (blocks everything below)**:
   - Run the full suite again.
   - Re-read the pages in `implements`, `related` and the applicable schema rules: every [expected test](../core/conventions.md#expected-tests) this task delivers has a row in `## Test Traceability`, and every row is `green` or `n/a` with a reason.
   - If anything is missing, failing, `pending` or `red`: **do not commit, complete the task or close the issue**. Report it and go back to [/ticket:tdd](./ticket-tdd.md) or [/ticket:code](./ticket-code.md).

3. **Strict Conventional Commit**:
   - Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:
     `<type>(<vertical>): <imperative message> [issue reference]`
   - Valid types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`.
   - Examples:
     - `feat(billing): implement stripe webhook endpoint (#42)`
     - `fix(auth): validate jwt token expiration in utc (#15)`
   - Commit:
     ```bash
     git add .
     git commit -m "<type>(<vertical>): <message> (#<issue>)"
     ```

4. **Update the Wiki**:
   - Change the frontmatter of `wiki/tasks/<slug>.md`:
     `status: completed`
     `updated: YYYY-MM-DD`
   - Check off all the completed acceptance criteria in the task (`- [x] ...`).
   - If the implementation changed the actual behavior of entities or concepts, run [/wiki:increment](./wiki-increment.md) on the corresponding pages (e.g. add an endpoint to `wiki/entities/api-gateway.md`).
   - Update the matching line in `wiki/index.md`, marking `status: completed`.
   - Run `/rws:lint`: it must report no errors for this task.

5. **Close the GitHub Issue**:
   - If there is an associated `github_issue` and the GitHub CLI is available:
     ```bash
     gh issue edit <id> --add-label "status:done" --remove-label "status:in_progress"
     gh issue close <id> --comment "Implemented and validated via /ticket:review. Tests 100% green and wiki updated."
     ```

6. **Log**:
   - Append to `wiki/log.md`:
     `## [YYYY-MM-DD] ticket:review | <slug>`
     `- Task [[<slug>]] completed. Conventional commit created, issue #<id> closed and wiki synced.`

7. **Suggested next step**:
   - If there are other tasks in the vertical or roadmap, suggest [/implement](./implement.md) for the next one. Otherwise, run `/rws:lint`.
