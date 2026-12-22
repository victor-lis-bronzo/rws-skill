---
title: "<Rule in one short sentence>"
type: business-rule
id: BR-001               # BR-### (3+ digits, uppercase); same as the file prefix br-001-<slug>.md. Never reuse.
rule_type: constraint    # constraint | calculation | derivation | enablement | inference
status: draft            # draft | active | deprecated
tags: [business]
sources:                 # MANDATORY: at least one source in raw/
  - raw/YYYY-MM-DD-<slug>.md
related: ["[[catalog]]"]
# superseded_by: "[[br-002-<slug>]]"   # only when status: deprecated
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# BR-001 — <Rule in one short sentence>

## Statement
<!-- One rule = one statement. Format: "<Subject> must/may not <action> when <condition>."
     Use only glossary terms. If you need an "and" to join two obligations, they are two rules. -->
**<Subject> must/may not <action> when <condition>.**

## Business reason
<Why this rule exists: risk avoided, value created, obligation met.>

## Origin
<!-- Where the rule came from: meeting, contract, law, policy. Cite the source. -->
- <Description of the origin> (`raw/YYYY-MM-DD-<slug>.md#<section>`)
- Policy: [[<policy-slug>]] <!-- if applicable -->

## Applies to
- **Actors:** [[<actor-slug>]]
- **Processes:** [[<process-slug>]]

## Exceptions
<!-- Situations in which the rule does not hold. "None" if there are none. -->
- <Exception>

## Examples
<!-- Mandatory. At least one happy path and one edge case, in Given/When/Then,
     with concrete business values. Each example is an expected test (BR-001/E1, /E2…):
     never renumber them; append new ones at the end. -->

### Example 1 — <happy path>
- **Given** <initial situation with concrete values>
- **When** <event>
- **Then** <expected result>

### Example 2 — <edge case>
- **Given** <situation at the limit of the condition>
- **When** <event>
- **Then** <expected result>

## Decision table
<!-- Optional. Use when the rule combines several conditions. Remove the section if it does not apply. -->
| <Condition 1> | <Condition 2> | Result |
|---|---|---|
| yes | yes | <result> |
| yes | no | <result> |
| no | — | <result> |

## Contradictions and uncertainties
<!-- use > [!CAUTION] Contradiction and > [!WARNING] Unverified -->
