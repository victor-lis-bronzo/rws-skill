# /wiki:remove

> Destructive action: **confirm with the user** first.

## Choose the strategy
| Situation | Strategy |
|---|---|
| Historical content that is still useful (e.g. a revoked decision) | **Deprecate**: `status: deprecated`, notice at the top pointing to the replacement. Keeps the file. |
| Duplicate / merged page | **Merge**: move useful content to the destination page (`/wiki:increment`), then remove. |
| Wrong / worthless page | **Remove** for real. |

Default recommendation: **deprecate** decisions; **merge** duplicates; **remove** only junk.

## Steps (merge/remove)
1. Find all inbound links (`[[slug]]` and `[[slug|...]]`) in `wiki/`.
2. Present the list and the strategy; wait for confirmation.
3. For each link: replace it with the destination (merge) or remove/rewrite the sentence (removal).
4. Remove the slug from `related:` in other pages.
5. Delete the file (history stays in git).
6. Remove the line from `wiki/index.md`.
7. Append to `wiki/log.md`: `## [YYYY-MM-DD] wiki:remove | <title>` with the strategy, destination (if any) and pages touched.
8. Run the `/rws:lint` link check to guarantee zero broken links.
