# /schema:add

> The schema governs the agent's behavior. **Nothing goes in without explicit approval.**
> (If it came from `/grill` or `/grill-design`, the gate approval already counts.)

## What belongs in the schema
- Code and architecture conventions (e.g. "services do not access the database directly").
- Extra page types, frontmatter fields, tag taxonomies.
- Project-specific workflows (e.g. "every migration generates a page in entities/").
- Design system rules (`schema/design-system.md`).
- User preferences about the process (e.g. "ingestion always in batch mode").

If it is a **description of the project** and not a **rule**, it goes in the wiki (`/wiki:add`).

## Steps
1. Check whether an equivalent or conflicting rule already exists in `schema/` → if so, propose `/schema:increment`.
2. Write the rule in this format:
   ```markdown
   ### <Short ID> — <title>
   - **Rule:** <clear, verifiable imperative>
   - **Reason:** <why>
   - **Example:** ✅ ... / ❌ ...
   - **Expected test:** <what an automated test asserts> | n/a — <reason>
   - **Origin:** [[decision-or-page]] · YYYY-MM-DD
   ```
3. Choose the file: the appropriate section of `schema/schema.md`, `schema/design-system.md`, or a new `schema/<topic>.md` (linked from `schema/schema.md`).
4. Ask for approval (unless already approved at a grill gate).
5. Write it; if the rule creates a new page type, also create the template in `schema/templates/`.
6. Append to `wiki/log.md`: `## [YYYY-MM-DD] schema:add | <ID> — <title>`.
7. If the rule has an [expected test](../core/conventions.md#expected-tests), offer [/ticket:new](./ticket-new.md) to implement it (test first).
8. If the rule requires adapting existing pages, list them and offer a batch `/wiki:increment`.
