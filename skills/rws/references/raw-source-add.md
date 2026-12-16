# /raw-source:add

**Input:** file, URL, pasted text or attachment. **Output:** immutable source in `raw/` + updated wiki.

## Steps
1. **Check for duplicates**: search `wiki/index.md` (Sources section) and `raw/`. If something equivalent already exists → offer `/raw-source:increment`.
2. **Save the source** to `raw/YYYY-MM-DD-<slug>.<ext>`:
   - Text/markdown: preserve the content **literally**, in its original language; add the [raw-source-meta.md](../templates/raw/raw-source-meta.md) frontmatter at the top.
   - URL: save the content converted to markdown (not just the link) + `origin_url`.
   - Binary (PDF, image): copy the file and create `raw/YYYY-MM-DD-<slug>.meta.md` next to it.
   - Referenced images: download to `raw/assets/` when possible.
3. **From here on the file is immutable.**
4. **Ingest** according to [lifecycle.md](../core/lifecycle.md#ingest):
   - discuss takeaways with the user (except in batch mode);
   - create `wiki/sources/src-<slug>.md` with [source-summary.md](../templates/wiki/source-summary.md);
   - `/wiki:add` / `/wiki:increment` on the affected pages;
   - flag contradictions.
5. Update `wiki/index.md` (Sources section + new pages).
6. Append to `wiki/log.md`:
   ```
   ## [YYYY-MM-DD] raw-source:add | <title>
   - File: raw/YYYY-MM-DD-<slug>.md
   - Pages created: [[...]]
   - Pages updated: [[...]]
   ```

## Batch mode
`/raw-source:add --batch <folder>`: processes several sources without discussing them one by one; at the end it presents a consolidated report.
