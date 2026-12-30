#!/usr/bin/env node
/**
 * check-links.js — validates relative markdown links inside skills/rws/.
 * Ignores code spans/blocks, URLs and anchors-only links. Anchors on files are not checked.
 * Also fails if any link escapes the skill folder (the skill must stay self-contained).
 * Also checks that every workflow has a menu entry in claude/commands/, and vice versa.
 * Usage: node scripts/check-links.js [skill-dir]   (default: skills/rws)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const skill = path.resolve(process.argv[2] || path.join(__dirname, '..', 'skills', 'rws'));
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.md')) files.push(p);
  }
})(skill);

let errors = 0;
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const href = m[1];
    if (/^([a-z]+:|#|mailto:)/i.test(href)) continue;
    const target = path.resolve(path.dirname(f), href.split('#')[0]);
    const rel = path.relative(skill, f);
    if (path.relative(skill, target).startsWith('..')) {
      console.error(`ERROR ${rel}: link escapes the skill folder -> ${href}`); errors++;
    } else if (!fs.existsSync(target)) {
      console.error(`ERROR ${rel}: broken link -> ${href}`); errors++;
    }
  }
}
// menu entries of the Claude Code plugin: claude/commands/ticket/new.md <-> references/ticket-new.md
const commandsDir = path.join(__dirname, '..', 'claude', 'commands');
if (!process.argv[2]) {
  const NOT_WORKFLOWS = new Set(['orchestrate-roles']); // read by subagents, not a command
  const NO_REFERENCE = new Set(['summary', 'lint']); // documented in core/
  const workflows = new Set(
    fs.readdirSync(path.join(skill, 'references')).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')).filter((s) => !NOT_WORKFLOWS.has(s))
  );
  const entries = new Set();
  (function walk(d, prefix) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) { walk(path.join(d, e.name), [...prefix, e.name]); continue; }
      if (!e.name.endsWith('.md')) continue;
      const parts = [...prefix, e.name.replace(/\.md$/, '')];
      const slug = parts.join('-');
      const call = parts.join(':');
      entries.add(slug);
      if (!workflows.has(slug) && !NO_REFERENCE.has(slug)) { console.error(`ERROR command ${parts.join(':')}: no workflow references/${slug}.md`); errors++; }
      if (!fs.readFileSync(path.join(d, e.name), 'utf8').includes(`\n${call} $ARGUMENTS`)) { console.error(`ERROR command ${parts.join(':')}: does not call "${call} $ARGUMENTS"`); errors++; }
    }
  })(commandsDir, []);
  for (const w of workflows) if (!entries.has(w)) { console.error(`ERROR workflow references/${w}.md has no entry in claude/commands/`); errors++; }
}
console.log(`${files.length} files checked, ${errors} error(s)`);
process.exit(errors ? 1 : 0);
