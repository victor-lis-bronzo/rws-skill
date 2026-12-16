# /schema:remove

> Destructive action on governance: **explicit approval is mandatory**.

## Steps
1. Locate the rule (by ID or title) in `schema/`.
2. Impact analysis: templates, page types and wiki pages that depend on it.
3. Propose a strategy:
   - **Deprecate** (recommended if it was really used): keep it with `~~strikethrough~~` + `**Deprecated on YYYY-MM-DD:** <reason> → replaced by <ID>`.
   - **Remove**: delete the block (history stays in git and in the log).
4. Wait for approval.
5. Apply; adjust affected templates.
6. If the rule originated a decision in the wiki, `/wiki:increment` it, marking it as revoked.
7. Append to `wiki/log.md`: `## [YYYY-MM-DD] schema:remove | <ID> — <title>` with the reason.
