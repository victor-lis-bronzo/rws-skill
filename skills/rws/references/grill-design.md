# /grill-design

**Goal:** define how the application should **look and behave** for the end user,
grounded in established patterns and real products, and record it persistently.

## Preparation (silent)
1. Read `wiki/index.md`, `wiki/overview.md`, related specs in `wiki/ui-specs/` and `schema/design-system.md` (if it exists).
2. Inspect the existing UI in the code (component library, tokens, Tailwind config, similar screens).
3. Read the [pattern catalog](../core/ui-patterns-catalog.md).
4. If the feature has no prior `/grill` and the business rules are uncertain, suggest running `/grill` first.

## Conduct rules
1. **One question at a time**, with a justified **recommendation**.
2. **Every design question comes with concrete suggestions**, in this format:

   ```markdown
   **Question:** How should the user navigate the 2,000 orders?

   | Option | Pattern | References (what to copy) | Pros | Cons |
   |---|---|---|---|---|
   | A ⭐ | Data table + faceted filters + saved views | **Stripe Dashboard** (filter chips above the table), **Linear** (saved views in the sidebar) | Scales, power users | Worse on mobile |
   | B | Master-Detail | **Gmail** (list + reading pane side by side) | Context preserved | Needs a wide screen |
   | C | Cards grid | **Airbnb** (cards with photo) | Visual | Hard to compare |

   **I recommend A** because the audience is operational, on desktop, and compares statuses/amounts.
   ```
3. References must be **real apps related to the project's domain** (fintech → Nubank, Stripe, Mercury; productivity → Linear, Notion; marketplace → Airbnb, Mercado Livre; etc.). Say **exactly what** to copy (a specific detail), not just the name.
4. If the agent has web search, it can research examples (Mobbin, Page Flows, Dribbble) to enrich the options.
5. Whenever possible, show an **ASCII wireframe** of the recommended option.
6. Respect the existing design system; only propose changes to it explicitly.

## Dimensions (walk through what is relevant, in this order)

| # | Dimension | Typical questions | Common patterns to suggest |
|---|---|---|---|
| 1 | **Audience and context** | Who are they? How often do they use it? Desktop/mobile? Technical level? | — (defines the rest) |
| 2 | **Journey / user flow** | Where do they come from, what is the goal, where do they go? Steps? | Wizard, hub-and-spoke, linear flow |
| 3 | **Information architecture** | Which screens? Hierarchy? Navigation? | Sidebar, tabs, bottom bar, ⌘K, breadcrumbs |
| 4 | **Layout and visual hierarchy** | Focal point? Density? Grid? Responsiveness? | Master-detail, KPI dashboard, split view |
| 5 | **Data display** | List, table, cards, chart? Search/filter/sort? | Data table, kanban, facets, saved views |
| 6 | **Creation and editing** | How do they create/edit? Validation? Saving? | Modal, drawer, inline edit, autosave, stepper |
| 7 | **States** | Loading, empty, error, success, partial, no permission, offline | Skeleton, educational empty state, undo toast, optimistic UI |
| 8 | **Feedback and micro-interactions** | Confirmations, transitions, hover, shortcuts | Toast, inline validation, keyboard shortcuts |
| 9 | **Design system and tokens** | Library (shadcn, Radix, MUI…)? Semantic colors, typography, spacing, dark mode | Semantic tokens, 4/8px scale |
| 10 | **Accessibility** | Keyboard, focus, AA contrast, screen reader, `prefers-reduced-motion` | Skip links, focus ring, ARIA patterns |
| 11 | **Content and tone** | Microcopy, language, tone of voice, error messages | — |
| 12 | **Onboarding and activation** | First use? Sample data? | Checklist, template gallery, sample data |

## Synthesis
Present the spec by filling in the [ui-ux-spec.md](../templates/wiki/ui-ux-spec.md) template, including:
- **Adopted patterns** table (pattern → where → reference → reason);
- **References** table (app → what to copy → what to avoid);
- ASCII wireframes of the main screens;
- state matrix per component;
- expected tests (interactions, states, accessibility that can be automated);
- new tokens/rules proposed for the design system.

And the table of writes:

| Destination | File | Action |
|---|---|---|
| wiki | `wiki/ui-specs/<screen-or-flow>.md` | /wiki:add |
| wiki | `wiki/concepts/<feature>.md` (link to the spec) | /wiki:increment |
| schema | `schema/design-system.md` | /schema:add (1st time) or /schema:increment |

## UI Implementation Plan (Tasks / Tickets)
| Task | Vertical | Depends on | Priority | Action |
|---|---|---|---|---|
| `wiki/tasks/<screen-slug>.md` | `ui` | - | `medium` | /ticket:new (wiki + issue) |

## Explicit approval (gate)
**"Do you approve the UI/UX spec, the design system writes and the creation of the tasks (+ GitHub issues)? (yes / adjust)"** — without unambiguous approval, write nothing.

## Formalization (after approval)
1. [/wiki:add](./wiki-add.md) → `wiki/ui-specs/<slug>.md` (`type: ui-spec`).
2. [/wiki:increment](./wiki-increment.md) on the related feature/entity pages.
3. [/schema:add](./schema-add.md) or [/schema:increment](./schema-increment.md) → `schema/design-system.md` ([design-system-rules.md](../templates/schema/design-system-rules.md) template).
4. Run [/ticket:new](./ticket-new.md) for each planned UI task (components, screens, interactions), listing its [expected tests](../core/conventions.md#expected-tests) as `pending` in `## Test Traceability`, with the labels `vertical:ui` (or the feature's vertical) and `status:planned`.
5. Append to `wiki/log.md`: `## [YYYY-MM-DD] grill-design | <screen/flow>` with the pages and tasks created.
6. Suggest next steps: `/implement <ui-task>`, a prototype, neighboring screens without a spec.
