# /raw-source:increment

## Steps
1. Locate the original source in `raw/` (confirm with the user if there is ambiguity).
2. Decide the type:
   - **New version** (replaces content) → `raw/<original-slug>.v<N>.md`, frontmatter with `supersedes: raw/<original>`.
   - **Addendum** (complements) → `raw/YYYY-MM-DD-<original-slug>-addendum-<n>.md`, frontmatter with `extends: raw/<original>`.
3. **Never edit the original.**
4. **Semantic diff**: compare with the previous version and list what is new, what changed and what was removed.
5. Present the diff to the user; once they agree, propagate:
   - `/wiki:increment` on the affected pages (update `sources:` and `updated:`);
   - contradicted claims → contradiction block resolved in favor of the newer version (cite both);
   - `wiki/sources/src-<slug>.md` → add a "Versions" section.
6. Update `wiki/index.md` and append to `wiki/log.md`: `## [YYYY-MM-DD] raw-source:increment | <title> v<N>`.
