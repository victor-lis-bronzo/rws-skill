---
title: "<Screen or flow>"
type: ui-spec
status: draft              # draft | active | implemented | deprecated
tags: []
sources: []
related: []
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# <Screen or flow>

<Summary: what the user does here and what outcome they get.>

## Audience and context
| Item | Value |
|---|---|
| Persona | |
| Frequency of use | |
| Main device | desktop / mobile / both |
| Main goal | |

## Journey
```mermaid
flowchart LR
    A["Origin"] --> B["This screen"] --> C["Destination"]
```

## Adopted patterns
| Pattern | Where | Reference | Reason |
|---|---|---|---|
| Data table + faceted filters | Order list | Stripe Dashboard | Operational audience compares values |

## References (related apps)
| App | What to copy | What to avoid |
|---|---|---|

## Wireframe
```
┌───────────────────────────────────────────┐
│ Header                                    │
├──────────┬────────────────────────────────┤
│ Sidebar  │ Content                        │
└──────────┴────────────────────────────────┘
```

## Components
| Component | Library / origin | Variants | Notes |
|---|---|---|---|

## State matrix
| Component | Loading | Empty | Error | Success | No permission |
|---|---|---|---|---|---|

## Interactions and feedback
- 

## Accessibility
- [ ] Keyboard navigable, logical focus order
- [ ] AA contrast
- [ ] Labels/ARIA on controls without text
- [ ] Respects `prefers-reduced-motion`

## Microcopy
| Location | Text |
|---|---|

## Expected tests
<!-- One line per behavior, in Given/When/Then. IDs are stable: <slug>/T1, T2… (see the skill's conventions).
     Nothing to test → replace the list with "Not testable: <reason>". -->
- T1: Given <situation> When <event> Then <observable result>

## Responsiveness
| Breakpoint | Behavior |
|---|---|

## Open questions
- 
