# /wiki:add

## Steps
1. **Check existence**: search `wiki/index.md` and by name/synonyms in `wiki/`. If it exists → `/wiki:increment`.
2. **Choose the type** and the template ([conventions.md](../core/conventions.md#wiki-page-types)):
   `entity`, `concept`, `decision`, `ui-spec`, `synthesis`, `source-summary` (or extra types from `schema/schema.md`).
3. **Create** `wiki/<type-folder>/<slug>.md` with complete frontmatter (`title`, `type`, `status`, `tags`, `sources`, `related`, `created`, `updated`).
4. **Write the content**:
   - start with a 1-3 sentence summary;
   - every non-trivial claim with a citation (`raw/...`, `[[page]]`, `file:line`);
   - use mermaid when a diagram explains it better;
   - if the page describes behavior, declare its [expected tests](../core/conventions.md#expected-tests) (or `Not testable: <reason>`).
5. **Connect (bidirectional)**:
   - add `[[new-slug]]` to the related pages (`related:` and/or in the body) — via a light `/wiki:increment`;
   - make sure the new page has at least 1 inbound link.
6. **Index**: add a line to `wiki/index.md` in the type's section (`- [[slug]] — one-line summary · sources: N`). If it was listed under *Gaps*, remove it from there.
7. **Log**: append to `wiki/log.md` → `## [YYYY-MM-DD] wiki:add | <title>` with the list of pages touched.
8. If the page declares expected tests that no task lists yet, offer [/ticket:new](./ticket-new.md) (not for `wiki/business/` pages during `/grill-business`).
9. If the new page made `wiki/overview.md` outdated, update it.
