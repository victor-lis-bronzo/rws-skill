# /wiki:increment

## Steps
1. Read the whole page **before** editing.
2. Classify the change:
   - **Addition** → new section/paragraph/table row in the logical place (not just at the end).
   - **Correction** → rewrite the passage; if it contradicts an earlier source, use the contradiction block from [conventions.md](../core/conventions.md#contradictions) instead of silently deleting.
   - **State** → update `status` (e.g. decision implemented, feature delivered).
   - **Connection** → add wikilinks and `related:`.
3. Update frontmatter: `updated:` to today; add new sources to `sources:`.
4. Keep the opening summary consistent with the body (rewrite it if the meaning changed).
5. If the change creates/relates other subjects → bidirectional links (light increments on neighboring pages).
6. If behavior changed, update the page's [expected tests](../core/conventions.md#expected-tests) (append, never renumber). If an affected ID is already in a completed task, offer [/ticket:new](./ticket-new.md) listing it as `pending`.
7. If the one-line summary changed → update the line in `wiki/index.md`.
8. Append to `wiki/log.md`: `## [YYYY-MM-DD] wiki:increment | <title>` with 1-3 bullets on what changed and the source.

> Light increments (only adding a backlink) made as part of another command
> do not need their own log entry — just list them in the main command's entry.
