---
title: Subscriber dashboard
type: ui-spec
status: draft
tags: [subscriber]
sources:
  - raw/2026-10-16-kickoff-meeting.md
related: ["[[subscription]]"]
created: 2026-10-16
updated: 2026-12-22
---

# Subscriber dashboard

The subscriber sees the next delivery, swaps the coffee in the next shipment and pauses the [[subscription]].

## Audience and context
| Item | Value |
|---|---|
| Persona | End subscriber, non-technical |
| Frequency of use | 1-2x per month |
| Main device | mobile |

## Adopted patterns
| Pattern | Where | Reference | Reason |
|---|---|---|---|
| Status card + primary CTA | Next delivery | Nubank (bill card) | One dominant piece of information, monthly access |
| Bottom sheet | Swap coffee | Google Maps / iFood | Choose without leaving the context, mobile |
| Undo toast | Pause | Gmail ("Undo") | Reversible; avoids a confirmation modal |

## References (related apps)
| App | What to copy | What to avoid |
|---|---|---|
| Nubank | Large card with the date and amount of the next charge | Too many shortcuts on the home screen |
| Spotify (Premium) | Clear plan screen with an accessible "pause" | Hiding cancellation |

## Wireframe
```
┌──────────────────────────┐
│ Hi, Ana                  │
│ ┌──────────────────────┐ │
│ │ Next delivery        │ │
│ │ Nov 5 · Ethiopia 250g│ │
│ │ [Swap coffee]        │ │
│ └──────────────────────┘ │
│ Pause subscription  >    │
└──────────────────────────┘
```

## State matrix
| Component | Loading | Empty | Error | Success |
|---|---|---|---|---|
| Next delivery card | Skeleton | "Your subscription is paused" + Resume | Inline retry | — |
| Swap coffee | Skeleton in the list | — | Error toast | "Coffee swapped" toast |

## Expected tests
- T1: Given a paused subscription When the dashboard opens Then the delivery card shows "Your subscription is paused" and a Resume action

## Open questions
- Coffee catalog still has no page of its own (see Gaps in the index).
