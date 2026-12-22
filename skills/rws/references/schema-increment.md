# /schema:increment

## Steps
1. Read the current rule and its origin.
2. Show the user a **diff** (before → after) and the reason for the change.
3. Wait for approval (unless already approved at a `/grill` or `/grill-design` gate).
4. Apply the change, adding to the block: `- **Revised:** YYYY-MM-DD — <summary>`.
5. Update affected templates and the rule's [expected test](../core/conventions.md#expected-tests). If it is already in a completed task, offer [/ticket:new](./ticket-new.md) listing it as `pending`.
6. If existing pages no longer comply with the rule, list them and offer a batch `/wiki:increment`.
7. Append to `wiki/log.md`: `## [YYYY-MM-DD] schema:increment | <ID> — <summary>`.
