---
title: Design System
type: schema
updated: YYYY-MM-DD
---

# Design System — <project>

> Visual and interaction rules. Generated/evolved by `/grill-design` via `/schema:add|increment`.

## 1. Foundations
| Item | Decision |
|---|---|
| Component library | e.g. shadcn/ui + Radix |
| Styling | e.g. Tailwind CSS |
| Icons | e.g. lucide |
| Dark mode | yes / no / automatic |
| Platforms | desktop / mobile / both |

## 2. Tokens
### Semantic colors
| Token | Use | Light | Dark |
|---|---|---|---|
| `--primary` | Primary action | | |
| `--destructive` | Destructive actions | | |
| `--muted` | Secondary text | | |

### Typography
| Token | Size / weight | Use |
|---|---|---|

### Spacing and radius
- Scale: 4px (4, 8, 12, 16, 24, 32, 48)
- Radius: 

## 3. Project default patterns
| Problem | Adopted pattern | Reference |
|---|---|---|
| Large lists | | |
| Editing | | |
| Destructive confirmation | | |
| Loading | | |
| Empty state | | |

## 4. Rules
<!--
### DS-<n> — <title>
- **Rule:**
- **Reason:**
- **Example:** ✅ / ❌
- **Expected test:** <what an automated test asserts> | n/a — <reason>
- **Origin:** [[ui-spec]] · YYYY-MM-DD
-->

## 5. Accessibility (minimum)
- WCAG AA contrast
- Every interactive element reachable by keyboard with visible focus
- Respect `prefers-reduced-motion`
