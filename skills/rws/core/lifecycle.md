# Lifecycle: Ingest, Query, Lint, Compounding

## Ingest

Triggered by `/raw-source:add` (or `/setup-brown-space`).

1. Read the whole source (text first; referenced images afterwards, separately).
2. **Discuss with the user** the 3-7 main takeaways and what to emphasize (skip if they asked for batch mode).
3. Create `wiki/sources/src-<slug>.md` (source summary).
4. For each entity/concept touched: `/wiki:increment` if it exists, `/wiki:add` if it does not.
   A single source usually touches 5-15 pages.
5. Flag contradictions with existing pages (see [conventions.md](./conventions.md#contradictions)).
6. Update `wiki/index.md`, and `wiki/overview.md` if the big picture changed.
7. Append to `wiki/log.md`.

## Query

1. Read `wiki/index.md`, choose relevant pages.
2. Read the pages; go down to `raw/` only to confirm details or quote literally.
3. Answer with citations (`[[page]]`, `raw/file#section`, `file.ts:line`).
4. The answer can take whatever form makes sense: text, table, mermaid diagram, checklist.
5. **Compounding**: if the answer is reusable (comparison, analysis, new connection), ask:
   *"Do you want me to save this as [[syntheses/<slug>]]?"* → `/wiki:add`.
6. Optional: append `query` to `log.md` when the query produced a page or revealed a gap.

## Lint

Triggered by `/rws:lint` or periodically (suggest every ~10 ingestions).

1. Run `node <skill-path>/bin/lint-rws.js <project-root>` (mechanical checks):
   - broken links, orphan pages, pages missing from the index, index entries without a file,
   - missing/incomplete frontmatter, malformed log headers, sources pointing to a nonexistent raw file,
   - business layer — **ERROR**: duplicate `BR`/`REQ` ID, `business-rule` without `sources`, `id` different from the file prefix;
     **WARN**: `requirement` without `rules`, active `business-rule` not referenced by any requirement/process, rule without `## Examples`.
   - [expected tests](./conventions.md#expected-tests): **ERROR** for a `completed` task with unfinished tests or a `red`/`green` row without a test file; **WARN** for declared tests no task lists. The report shows `done/declared`. It does not run the tests.
2. Semantic checks (agent):
   - contradictions between pages;
   - claims superseded by newer sources;
   - concepts mentioned without a page of their own → *Gaps* section of the index;
   - missing cross-references;
   - tests marked `green` that fail or do not assert the declared behavior (run the suite);
   - new questions worth investigating / sources worth finding;
   - business layer: rules that contradict each other, terms outside `glossary.md`, technical jargon in `wiki/business/` (see `schema/business-rules.md`).
3. Present the report to the user, fix with `/wiki:increment` / `/wiki:remove` after approval.
4. Append `lint` to `log.md`.

## Compounding

The value of RWS grows because **nothing gets lost in the chat history**:
- Decisions from `/grill` → `wiki/decisions/`.
- Specs from `/grill-design` → `wiki/ui-specs/`.
- Rules and requirements from `/grill-business` → `wiki/business/`.
- Valuable answers → `wiki/syntheses/`.
- Learned rules → `schema/`.

At the end of a long session, the agent should ask:
*"Should anything from this conversation become a wiki page or a schema rule?"*
