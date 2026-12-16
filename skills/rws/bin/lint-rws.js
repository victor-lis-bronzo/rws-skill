#!/usr/bin/env node
/**
 * lint-rws.js — Mechanical health check of an RWS base (Raw Sources, Wiki & Schema).
 *
 * Usage:
 *   node lint-rws.js [project-root] [--json]
 *
 * Checks:
 *   ERROR   missing structure (wiki/, index.md, log.md)
 *   ERROR   broken wikilink
 *   ERROR   wiki page missing from index.md
 *   ERROR   duplicate slug
 *   ERROR   frontmatter without title/type
 *   ERROR   log header not matching "## [YYYY-MM-DD] operation | title"
 *   ERROR   sources: points to a nonexistent file
 *   WARN    frontmatter without status/created/updated
 *   WARN    orphan page (no inbound links besides the index)
 *   WARN    log out of chronological order
 *   WARN    raw source not referenced by any wiki page
 *
 * Business layer (wiki/business/):
 *   ERROR   business-rule/requirement without "id" or with id ≠ file prefix (br-012-x.md ↔ BR-012)
 *   ERROR   duplicate id among business-rule/requirement
 *   ERROR   business-rule without "sources"
 *   ERROR   business-rule without "rule_type" / rule_type outside the allowed set
 *   WARN    requirement with empty "rules"
 *   WARN    active business-rule not linked by any requirement or process
 *   WARN    business-rule without "## Examples" / requirement without "## Acceptance criteria"
 *   WARN    task with "implements" pointing to a nonexistent id
 *
 * Bases written in Portuguese before the skill moved to English stay valid: the old
 * rule_type values and section headings are still accepted.
 *
 * No dependencies. Node >= 18. Exits with code 1 if there are errors.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const root = path.resolve(args.find((a) => !a.startsWith('--')) || process.cwd());

const SPECIAL = new Set(['index', 'log']);
const EXEMPT_ORPHAN = new Set(['overview']);
const LOG_HEADER = /^## \[(\d{4}-\d{2}-\d{2})\] [a-z][a-z0-9:-]* \| .+$/; // accepts grill-business
const RULE_TYPES = new Set(['constraint', 'calculation', 'derivation', 'enablement', 'inference']);
const LEGACY_RULE_TYPES = new Set(['restricao', 'calculo', 'derivacao', 'habilitacao', 'inferencia']); // pt-BR bases
const EXAMPLES_HEADING = /^##\s+(Examples|Exemplos)\s*$/im;
const ACCEPTANCE_HEADING = /^##\s+(Acceptance criteria|Crit[ée]rios de aceite)\s*$/im;
const BUSINESS_ID = { 'business-rule': 'BR', requirement: 'REQ' };

const issues = [];
const add = (level, file, message) =>
  issues.push({ level, file: file ? path.relative(root, file).replace(/\\/g, '/') : null, message });

// ---------- helpers ----------
function walk(dir, filter = () => true) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, filter));
    else if (filter(full)) out.push(full);
  }
  return out;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return null;
  const data = {};
  let currentKey = null;
  for (const raw of m[1].split(/\r?\n/)) {
    const line = raw.replace(/\s+#.*$/, '');
    if (!line.trim()) continue;
    const item = line.match(/^\s*-\s+(.*)$/);
    if (item && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(unquote(item[1].trim()));
      continue;
    }
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      const value = kv[2].trim();
      if (value.startsWith('[') && value.endsWith(']')) {
        const inner = value.slice(1, -1).trim();
        data[currentKey] = inner ? splitInlineList(inner).map(unquote) : [];
      } else {
        data[currentKey] = value === '' ? '' : unquote(value);
      }
    }
  }
  return data;
}

function splitInlineList(s) {
  // splits on commas, respecting quotes and [[ ]]
  const parts = [];
  let buf = '';
  let depth = 0;
  let quote = null;
  for (const ch of s) {
    if (quote) {
      if (ch === quote) quote = null;
      buf += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      buf += ch;
    } else if (ch === '[') {
      depth++;
      buf += ch;
    } else if (ch === ']') {
      depth--;
      buf += ch;
    } else if (ch === ',' && depth === 0) {
      parts.push(buf.trim());
      buf = '';
    } else buf += ch;
  }
  if (buf.trim()) parts.push(buf.trim());
  return parts;
}

function unquote(s) {
  return s.replace(/^["'](.*)["']$/, '$1');
}

function stripCode(text) {
  return text
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, '') // fenced blocks
    .replace(/<!--[\s\S]*?-->/g, '') // HTML comments
    .replace(/`[^`\n]*`/g, ''); // inline code
}

function extractLinks(text) {
  const links = [];
  const re = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;
  let m;
  while ((m = re.exec(text))) links.push(path.basename(m[1].trim()).replace(/\.md$/i, ''));
  return links;
}

function asList(v) {
  return (Array.isArray(v) ? v : v ? [v] : []).filter((x) => x && x.trim());
}

function fmLinkText(fm) {
  // frontmatter fields that carry wikilinks
  if (!fm) return '';
  return ['related', 'rules', 'superseded_by'].flatMap((k) => asList(fm[k])).join(' ');
}

// ---------- structure ----------
const wikiDir = path.join(root, 'wiki');
const rawDir = path.join(root, 'raw');
const schemaDir = path.join(root, 'schema');
const indexPath = path.join(wikiDir, 'index.md');
const logPath = path.join(wikiDir, 'log.md');

if (!fs.existsSync(wikiDir)) add('error', null, `wiki/ folder not found in ${root}`);
if (!fs.existsSync(rawDir)) add('warning', null, 'raw/ folder not found');
if (!fs.existsSync(schemaDir)) add('warning', null, 'schema/ folder not found');
else if (!fs.existsSync(path.join(schemaDir, 'schema.md'))) add('warning', null, 'schema/schema.md not found');
if (fs.existsSync(wikiDir) && !fs.existsSync(indexPath)) add('error', null, 'wiki/index.md not found');
if (fs.existsSync(wikiDir) && !fs.existsSync(logPath)) add('error', null, 'wiki/log.md not found');

// ---------- pages ----------
const pageFiles = walk(wikiDir, (f) => f.toLowerCase().endsWith('.md'));
const pages = new Map(); // slug -> { file, text, body, fm }

for (const file of pageFiles) {
  const slug = path.basename(file, path.extname(file));
  const text = fs.readFileSync(file, 'utf8');
  if (pages.has(slug)) {
    add('error', file, `Duplicate slug "${slug}" (also in ${path.relative(root, pages.get(slug).file)})`);
    continue;
  }
  pages.set(slug, { file, text, fm: parseFrontmatter(text) });
}

// ---------- frontmatter + sources ----------
for (const [slug, page] of pages) {
  if (SPECIAL.has(slug)) continue;
  const fm = page.fm;
  if (!fm) {
    add('error', page.file, 'Missing YAML frontmatter');
    continue;
  }
  for (const key of ['title', 'type']) if (!fm[key]) add('error', page.file, `Frontmatter without "${key}"`);
  for (const key of ['status', 'created', 'updated']) if (!fm[key]) add('warning', page.file, `Frontmatter without "${key}"`);

  const sources = Array.isArray(fm.sources) ? fm.sources : fm.sources ? [fm.sources] : [];
  for (const src of sources) {
    if (!src || /^https?:\/\//.test(src)) continue;
    const clean = src.split('#')[0];
    if (!fs.existsSync(path.join(root, clean))) add('error', page.file, `sources: "${src}" does not exist`);
  }
}

// ---------- links ----------
const inbound = new Map([...pages.keys()].map((s) => [s, new Set()]));
const indexLinks = new Set();

for (const [slug, page] of pages) {
  const body = stripCode(page.text);
  const fmLinks = fmLinkText(page.fm);
  const links = extractLinks(body + '\n' + fmLinks);
  for (const target of links) {
    if (!pages.has(target)) {
      add('error', page.file, `Broken wikilink: [[${target}]]`);
      continue;
    }
    if (slug === 'index') indexLinks.add(target);
    else if (target !== slug) inbound.get(target).add(slug);
  }
}

for (const [slug, page] of pages) {
  if (SPECIAL.has(slug)) continue;
  if (fs.existsSync(indexPath) && !indexLinks.has(slug)) add('error', page.file, `Page missing from index.md: [[${slug}]]`);
  if (!EXEMPT_ORPHAN.has(slug) && page.fm?.type !== 'task' && inbound.get(slug).size === 0)
    add('warning', page.file, `Orphan page: no other page links to [[${slug}]]`);
}

// ---------- business layer ----------
const businessIds = new Map(); // ID -> slug
const linkedFromReqOrProcess = new Set();

for (const [slug, page] of pages) {
  const type = page.fm?.type;
  if (type === 'requirement' || type === 'process') {
    for (const target of extractLinks(stripCode(page.text) + '\n' + fmLinkText(page.fm))) linkedFromReqOrProcess.add(target);
  }
  const prefix = BUSINESS_ID[type];
  if (!prefix) continue;
  const id = String(page.fm.id || '').trim();
  const fileMatch = slug.match(/^(br|req)-(\d{3,})-/i);
  const expected = fileMatch && fileMatch[1].toUpperCase() === prefix ? `${prefix}-${fileMatch[2]}` : null;
  if (!id) add('error', page.file, `${type} without "id" (expected ${prefix}-###)`);
  else if (!new RegExp(`^${prefix}-\\d{3,}$`).test(id))
    add('error', page.file, `id "${id}" does not match ${prefix}-### (3+ digits, uppercase)`);
  if (!expected) add('error', page.file, `File name must start with ${prefix.toLowerCase()}-###- (e.g. ${prefix.toLowerCase()}-001-<slug>.md)`);
  else if (id && id !== expected) add('error', page.file, `id "${id}" does not match the file prefix (expected ${expected})`);
  if (id) {
    if (businessIds.has(id)) add('error', page.file, `duplicate id "${id}" (also in [[${businessIds.get(id)}]])`);
    else businessIds.set(id, slug);
  }
}

for (const [slug, page] of pages) {
  const fm = page.fm;
  if (!fm) continue;
  const body = stripCode(page.text);
  if (fm.type === 'business-rule') {
    if (!asList(fm.sources).length) add('error', page.file, 'business-rule without "sources" (every rule needs a source in raw/)');
    if (!fm.rule_type) add('error', page.file, `business-rule without "rule_type" (${[...RULE_TYPES].join(' | ')})`);
    if (!EXAMPLES_HEADING.test(body)) add('warning', page.file, 'business-rule without an "## Examples" section');
    if (fm.status === 'active' && !linkedFromReqOrProcess.has(slug))
      add('warning', page.file, `Active rule not linked by any requirement or process: [[${slug}]]`);
  }
  if (fm.rule_type && !RULE_TYPES.has(fm.rule_type) && !LEGACY_RULE_TYPES.has(fm.rule_type))
    add('error', page.file, `invalid rule_type "${fm.rule_type}" (${[...RULE_TYPES].join(' | ')})`);
  if (fm.type === 'requirement') {
    if (!asList(fm.rules).length) add('warning', page.file, 'requirement with empty "rules"');
    if (!ACCEPTANCE_HEADING.test(body)) add('warning', page.file, 'requirement without an "## Acceptance criteria" section');
  }
  if (fm.type === 'task') {
    for (const ref of asList(fm.implements)) {
      if (!businessIds.has(ref.trim().toUpperCase())) add('warning', page.file, `implements: "${ref}" does not exist among the business rules/requirements`);
    }
  }
}

// ---------- log ----------
if (fs.existsSync(logPath)) {
  const lines = stripCode(fs.readFileSync(logPath, 'utf8')).split(/\r?\n/);
  let last = null;
  lines.forEach((line, i) => {
    if (!line.startsWith('## ')) return;
    const m = line.match(LOG_HEADER);
    if (!m) {
      add('error', logPath, `Line ${i + 1}: header does not match "## [YYYY-MM-DD] operation | title" → ${line}`);
      return;
    }
    if (last && m[1] < last) add('warning', logPath, `Line ${i + 1}: date ${m[1]} is earlier than the previous entry (${last})`);
    last = m[1];
  });
}

// ---------- raw not ingested ----------
if (fs.existsSync(rawDir)) {
  const allWikiText = [...pages.values()].map((p) => p.text).join('\n').replace(/\\/g, '/');
  const rawFiles = walk(rawDir, (f) => {
    const rel = path.relative(rawDir, f).replace(/\\/g, '/');
    return !rel.startsWith('_archive/') && !rel.startsWith('assets/') && !rel.endsWith('.meta.md');
  });
  for (const f of rawFiles) {
    const rel = path.relative(root, f).replace(/\\/g, '/');
    if (!allWikiText.includes(rel)) add('warning', f, 'Raw source not referenced by any wiki page (not ingested?)');
  }
}

// ---------- output ----------
const errors = issues.filter((i) => i.level === 'error');
const warnings = issues.filter((i) => i.level === 'warning');
const summary = {
  root,
  pages: [...pages.keys()].filter((s) => !SPECIAL.has(s)).length,
  errors: errors.length,
  warnings: warnings.length,
};

if (asJson) {
  console.log(JSON.stringify({ summary, issues }, null, 2));
} else {
  console.log(`RWS lint — ${root}`);
  console.log(`${summary.pages} pages · ${summary.errors} error(s) · ${summary.warnings} warning(s)\n`);
  for (const i of [...errors, ...warnings]) {
    const tag = i.level === 'error' ? 'ERROR' : 'WARN ';
    console.log(`${tag}  ${i.file ? i.file + ': ' : ''}${i.message}`);
  }
  if (!issues.length) console.log('✔ Healthy base.');
}

process.exit(errors.length ? 1 : 0);
