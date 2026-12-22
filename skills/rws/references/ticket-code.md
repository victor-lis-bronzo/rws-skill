# /ticket:code

**Goal:** build the production code that satisfies the tests created in the TDD phase, reaching a 100% GREEN state incrementally and with focus.

## Steps

1. **Inspect Tests and Contracts**:
   - Read the test files created or modified during `/ticket:tdd`.
   - Read `wiki/tasks/<slug>.md` and `schema/schema.md` (architecture patterns, dependency injection, error handling, lint).
   - Check the production code files listed in the `Expected Impacted Files` section.

2. **Implement the Production Logic**:
   - Write the smallest amount of clean code needed to turn the test failures into passes.
   - Strictly respect the design conventions of the codebase and of `schema/`.
   - Avoid over-engineering or adding behavior not covered by tests or acceptance criteria.

3. **Run the Tests and Reach GREEN**:
   - Run the test runner for the task's specific tests.
   - Adjust the implementation until all the new tests pass (**GREEN**).
   - Set a row of `## Test Traceability` to `green` only after seeing its test pass. Never weaken or delete a test to get there; if the expectation is wrong, go back to the wiki page with the user.

4. **Non-Regression Check**:
   - Run the full test suite of the module or project.
   - If a pre-existing test broke, diagnose whether the change was intentional (e.g. a documented contract change) or an unwanted side effect, fixing the production code.

5. **Log**:
   - Append to `wiki/log.md`:
     `## [YYYY-MM-DD] ticket:code | <slug>`
     `- Production code implemented for [[<slug>]]. All tests passing (GREEN).`

6. **Suggested next step**:
   - Run [/ticket:review](./ticket-review.md) for refactoring, linters, conventional commit and closing the cycle.
