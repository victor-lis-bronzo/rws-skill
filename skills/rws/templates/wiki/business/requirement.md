---
title: "<Need in one short sentence>"
type: requirement
id: REQ-001              # REQ-### (3+ digits, uppercase); same as the file prefix req-001-<slug>.md. Never reuse.
priority: must           # must | should | could | wont
status: draft            # draft | active | deprecated
rules: ["[[br-001-<slug>]]"]   # business rules this requirement fulfills
tags: [business]
sources: []
related: ["[[catalog]]"]
# superseded_by: "[[req-002-<slug>]]"  # only when status: deprecated
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# REQ-001 — <Need in one short sentence>

## Need
**As** [[<actor-slug>]], **I need** <capability>, **so that** <business benefit>.

## Related rules
- [[br-001-<slug>]] — <rule in one sentence>

## Acceptance criteria
<!-- Mandatory. In Given/When/Then, business language, concrete values.
     Each criterion is an expected test (REQ-001/C1, /C2…): never renumber them; append new ones at the end. -->

### Criterion 1 — <main path>
- **Given** <initial situation>
- **When** <event>
- **Then** <result observable by the business>

### Criterion 2 — <variation or edge case>
- **Given** <initial situation>
- **When** <event>
- **Then** <result observable by the business>

## Out of scope
<!-- What this requirement explicitly does not cover -->
- <Out-of-scope item>
