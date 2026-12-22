# /ticket:tdd

**Goal:** start implementing a task with TDD discipline (RED phase), ensuring that the tests exist, represent the acceptance criteria and fail strictly because the logic has not been written yet.

## Steps

1. **Load the Context**:
   - Read the task in `wiki/tasks/<slug>.md` (acceptance criteria, contracts, edge cases).
   - Read `schema/schema.md` to identify test conventions (framework, test file location, mock/fixture patterns).
   - If the task depends on others (`depends_on`), check that the dependencies already have `status: completed`. If not, warn the user.

2. **Change Status to `in_progress`**:
   - Update the frontmatter of `wiki/tasks/<slug>.md`:
     `status: in_progress`
     `updated: YYYY-MM-DD`
   - Update the matching line in `wiki/index.md` to reflect `status: in_progress`.
   - If there is an associated `github_issue` and the GitHub CLI is available:
     ```bash
     gh issue edit <id> --add-label "status:in_progress" --remove-label "status:planned"
     ```

3. **Write the Automated Tests**:
   - First complete the `## Test Traceability` table (add it if the task predates it): re-read the pages in `implements`, `related` and the applicable schema rules, and add any [expected tests](../core/conventions.md#expected-tests) missing from it.
   - Write one test per row, with the test ID in its name (e.g. `it("BR-001/E1: charges on day 5")`), and fill in *Test file*. A row that cannot be automated becomes `n/a` only with the user's agreement and the reason in *Note*.
   - Create or extend test files following the project's pattern (e.g. `tests/<vertical>/...` or `__tests__/...`).
   - For each item in the `Acceptance Criteria` and `Edge Cases and Errors` sections, write a clear, independent test case.
   - **Golden rule of TDD**: do not write production code at this stage; limit yourself to the minimal contracts needed for compilation/import if the language is statically typed.

4. **Run the Suite and Validate the RED Phase**:
   - Run the project's test runner (e.g. `npm test`, `pytest`, `go test`, `cargo test`).
   - Confirm that the newly created tests **fail** (RED).
   - Make sure the failure is an expected assertion (e.g. `expected 200 but received 404/undefined`), not a syntax error or a test environment problem.
   - Set each row to `red`. A test that already passes is either wrong (fix it) or covers existing behavior (`green`, with "already implemented" in *Note*).

5. **Log**:
   - Append to `wiki/log.md`:
     `## [YYYY-MM-DD] ticket:tdd | <slug>`
     `- Tests created for [[<slug>]] (RED phase confirmed). Status changed to in_progress.`

6. **Suggested next step**:
   - Run [/ticket:code](./ticket-code.md) to build the implementation and reach the GREEN phase.
