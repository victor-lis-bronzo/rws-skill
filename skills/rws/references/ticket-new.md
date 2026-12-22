# /ticket:new

**Goal:** formalize a work plan or feature by generating persistent documentation in the wiki (`wiki/tasks/`) and creating the corresponding GitHub issue with bidirectional traceability.

## Steps

1. **Define the Task metadata**:
   - Title in the imperative (e.g. `Implement Stripe Webhook`);
   - Kebab-case slug (`implement-stripe-webhook`);
   - Vertical (`vertical`): module or domain it belongs to in the wiki (e.g. `billing`, `auth`, `ui`, `core`);
   - Priority (`priority`): `high`, `medium` or `low`;
   - Dependencies (`depends_on`): list of wikilinks to prerequisite tasks (e.g. `["[[create-subscriptions-table]]"]`);
   - Origin sources and decisions (`sources` / `related`): links to decisions (`wiki/decisions/`) or concepts (`wiki/concepts/`).

2. **Create the Wiki file**:
   - Create `wiki/tasks/<slug>.md` from the [task.md](../templates/wiki/task.md) template.
   - Fill in the initial frontmatter with `status: planned`.
   - Detail acceptance criteria as an actionable checklist, expected contracts, edge cases and expected impacted files.
   - Fill `## Test Traceability` with the [expected tests](../core/conventions.md#expected-tests) this task delivers, all `pending`: from the `implements` rules/requirements, the linked entity/concept/ui-spec pages and the applicable schema rules. If an implemented page is split across tasks, each ID goes to one of them.

3. **Open the GitHub Issue**:
   - Check that the GitHub CLI is available (`gh auth status`).
   - If authenticated, run:
     ```bash
     gh issue create --title "<title>" --body "Ref Wiki: [[wiki/tasks/<slug>.md]]&#10;&#10;### Acceptance Criteria&#10;<criteria>" --label "vertical:<vertical>,status:planned"
     ```
   - Get the returned issue number and update the frontmatter of `wiki/tasks/<slug>.md` with `github_issue: <number>`.
   - *Fallback*: if `gh` is not installed or authenticated, record `github_issue: pending-auth` and issue a warning without blocking execution.

4. **Connect in the Wiki**:
   - Add `[[<slug>]]` to the `related:` section or body of the related decisions/concepts via a light `/wiki:increment`.

5. **Index**:
   - Add a line to `wiki/index.md` under the `## Implementation Tasks` section:
     `- [[<slug>]] — <summary> · vertical: <v> · status: planned · issue: #<id>`

6. **Log**:
   - Append to `wiki/log.md`:
     `## [YYYY-MM-DD] ticket:new | <title>`
     `- Created: [[<slug>]] (issue #<id>, vertical: <vertical>)`

7. **Suggested next step**:
   - `/implement <slug>` (or `/ticket:tdd <slug>`) to start building.
