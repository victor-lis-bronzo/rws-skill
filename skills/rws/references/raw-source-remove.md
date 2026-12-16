# /raw-source:remove

> Destructive action: **requires explicit confirmation** from the user.

## Steps
1. Identify the source and the **reason** (duplicate, incorrect, obsolete, sensitive/privacy).
2. **Impact analysis**: list all wiki pages with this source in `sources:` or cited in the body.
   For each one, classify:
   - still supported by other sources → just remove the reference;
   - supported **only** by this source → mark claims with `> [!WARNING] Archived source` or propose `/wiki:remove`.
3. Present the impact and ask for confirmation.
4. After confirmation:
   - move `raw/<file>` → `raw/_archive/<file>`;
   - add to the frontmatter **of the archived copy** only: `archived: YYYY-MM-DD` and `archived_reason: <reason>` (the only edit allowed in raw);
   - **privacy/secret exception**: if the reason is sensitive data (GDPR, LGPD), the user can authorize permanent deletion — record it in the log without reproducing the content.
5. Update affected pages (`/wiki:increment`), set `wiki/sources/src-<slug>.md` to `status: deprecated`.
6. Update `wiki/index.md` and append to `wiki/log.md`: `## [YYYY-MM-DD] raw-source:remove | <title>` with the reason and affected pages.
