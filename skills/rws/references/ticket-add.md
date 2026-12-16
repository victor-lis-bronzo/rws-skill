# /ticket:add

**Goal:** export or sync an existing task in `wiki/tasks/` to GitHub Issues, keeping flags and links consistent without recreating the wiki file.

## Steps

1. **Locate the Task**:
   - Locate the file `wiki/tasks/<slug>.md`.
   - Read the frontmatter (`title`, `vertical`, `status`, `github_issue`).
   - If it already has a valid `github_issue` (integer), confirm with the user whether to reopen or keep the existing issue.

2. **Validate Metadata**:
   - Make sure `vertical:` is defined (if not, infer it from the domain or ask the user).
   - Determine the initial GitHub status flag (`status:planned` or `status:in_progress`, according to the `.md` status).

3. **Create the GitHub Issue**:
   - Check authentication with `gh auth status`.
   - Run:
     ```bash
     gh issue create --title "<title>" --body "Ref Wiki: [[wiki/tasks/<slug>.md]]&#10;&#10;$(cat wiki/tasks/<slug>.md)" --label "vertical:<vertical>,status:<status>"
     ```
   - Capture the number of the created issue.

4. **Update the Task in the Wiki**:
   - Update the frontmatter of `wiki/tasks/<slug>.md`:
     `github_issue: <number>`
     `updated: YYYY-MM-DD`

5. **Update Index and Log**:
   - Update the matching line in `wiki/index.md`, adding `· issue: #<number>`.
   - Append to `wiki/log.md`:
     `## [YYYY-MM-DD] ticket:add | <slug>`
     `- Issue #<number> created on GitHub for task [[<slug>]] (vertical: <vertical>).`
