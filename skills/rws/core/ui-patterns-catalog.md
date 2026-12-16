# Catalog of UI Patterns × Reference Applications

Used by `/grill-design` to **suggest named patterns** and **related apps** for each decision.
It is not exhaustive: the agent should complement it with its own knowledge and, if possible, web research.

## How to use
1. Identify the **interface problem** (e.g. "the user needs to find 1 item among thousands").
2. Find the category below and offer **2-3 patterns** with pros/cons.
3. Cite **2-3 reference apps** and say exactly **what to copy** from each one.
4. Recommend one, justified by the project's context (audience, density, platform).

---

## Navigation and structure

| Pattern | When to use | Avoid when | References |
|---|---|---|---|
| **Persistent sidebar** | Apps with 5+ sections and daily use | Mobile-first, few sections | Linear, Notion, Slack |
| **Top nav + tabs** | Few sections, wide content | Deep hierarchy | GitHub (repo), Vercel |
| **Bottom tab bar** | Mobile, 3-5 main destinations | Desktop, >5 destinations | Instagram, Nubank, Spotify |
| **Command Palette (⌘K)** | Power users, many actions | As the only access for a lay audience | Linear, Raycast, VS Code, Vercel |
| **Breadcrumbs** | Hierarchies of 3+ levels | Shallow apps | Google Drive, AWS Console |
| **Workspace switcher** | Multi-tenant / multi-org | User with 1 account | Slack, Vercel, Notion |

## Lists, data and search

| Pattern | When to use | Avoid when | References |
|---|---|---|---|
| **Data table + faceted filters** | Many records, comparable attributes | Mobile, visual items | Stripe Dashboard, Airtable, Retool |
| **Master-Detail (split view)** | Browse a list and see details without losing context | Narrow screens | Gmail, Linear, Apple Mail |
| **Kanban** | Items with states/flow | Many states (>7) or many items per column | Trello, Linear (board), Jira |
| **Cards grid** | Visual / heterogeneous items | Comparing attributes | Airbnb, Dribbble, Notion gallery |
| **Infinite scroll** | Feed consumption | When the user needs to "reach the end" or come back | Twitter/X, Pinterest |
| **Pagination** | Tabular data, position reference | Feeds | Google Search, Stripe |
| **Saved views / saved filters** | Users repeat the same queries | Sporadic use | Linear, Airtable, HubSpot |
| **Search-as-you-type** | Large catalogs | Slow backend without debounce | Algolia demos, Spotify |

## Creation and editing

| Pattern | When to use | Avoid when | References |
|---|---|---|---|
| **Wizard / Stepper** | Long process, order matters, onboarding | Experienced users editing 1 field | Stripe onboarding, TurboTax |
| **Inline edit** | Small, frequent edits | Complex validation | Notion, Airtable, Linear |
| **Modal / Dialog** | Short, focused task | Long forms | GitHub (new repo), Figma |
| **Drawer / Side panel** | Edit while keeping the list context | Content that needs the full screen | Linear (issue peek), HubSpot |
| **Autosave + indicator** | Documents, long forms | Actions with financial consequences | Google Docs, Notion |
| **Optimistic UI** | High-frequency, low-failure actions | Payments, irreversible actions | Linear, Trello, Twitter likes |
| **Undo toast** (instead of confirmation) | Reversible destructive actions | Truly irreversible | Gmail ("Undo"), Linear |
| **Slash commands in the editor** | Rich editors | Simple forms | Notion, Slack, Linear |

## Feedback and states

| Pattern | When to use | References |
|---|---|---|
| **Skeleton loading** | Predictable layout, loading < 3s | YouTube, LinkedIn, Facebook |
| **Spinner / progress** | Indeterminate operation / with known % | macOS, Google Drive uploads |
| **Educational empty state** | First use; show value + CTA | Linear, Notion, Dropbox |
| **Error state with action** | Recoverable failure (retry, contact) | Stripe, Vercel deploy logs |
| **Toast / Snackbar** | Non-blocking confirmation | Gmail, Linear, Vercel |
| **Inline validation** | Forms | Stripe Checkout, GOV.UK |
| **Status page / global banner** | Incidents, maintenance | GitHub, Vercel |

## Onboarding and activation

| Pattern | When to use | References |
|---|---|---|
| **Onboarding checklist** | SaaS with several setup steps | Stripe, Vercel, Intercom |
| **Template gallery** | A blank page is intimidating | Notion, Figma, Miro |
| **Sample data / sandbox** | Data product | Stripe test mode, Metabase |
| **Progressive disclosure** | Product with many features | Apple Settings, Figma |
| **Product tour (tooltips)** | Rarely recommended; use sparingly | Intercom, Pendo |

## Dashboards and analytics

| Pattern | When to use | References |
|---|---|---|
| **KPI cards + trend** | Quick executive view | Stripe Home, Shopify, Vercel Analytics |
| **Global period selector** | All charts share the filter | Google Analytics, Mixpanel, PostHog |
| **Drill-down** | From the aggregate to the record | Metabase, Amplitude |
| **Comparison with previous period** | Business metrics | Stripe, Plausible |

## Settings, permissions and account

| Pattern | When to use | References |
|---|---|---|
| **Settings with grouped side nav** | Many settings | GitHub Settings, Vercel, Linear |
| **Danger zone** | Destructive account/project actions | GitHub, Vercel |
| **Roles + permission matrix** | Multi-user B2B | Notion, Figma, Google Workspace |
| **Billing with current plan + usage** | Subscription SaaS | Vercel, OpenAI Platform, Supabase |

## E-commerce, checkout and marketplaces

| Pattern | When to use | References |
|---|---|---|
| **One-page checkout** | Simple purchases | Shopify, Stripe Checkout |
| **Cart in a drawer** | Keep shopping | Shopify themes, Apple Store |
| **Side filters + chips** | Large catalog | Amazon, Mercado Livre, Zalando |
| **Synced map + list** | Geolocated items | Airbnb, Zillow, iFood |

## Mobile

| Pattern | When to use | References |
|---|---|---|
| **Bottom sheet** | Actions/context without leaving the screen | Google Maps, Uber, Apple Maps |
| **Pull-to-refresh** | Content that updates | Twitter/X, Gmail |
| **Swipe actions** | Quick actions in lists | Apple Mail, Gmail, Tinder |
| **FAB (Floating Action Button)** | One dominant primary action | Gmail (compose), Google Keep |

---

## Sources for further research
- Mobbin (mobbin.com) — screenshots of real apps by pattern
- Page Flows (pageflows.com) — flow recordings
- UI Patterns (ui-patterns.com)
- Nielsen Norman Group (nngroup.com) — UX foundations
- Refactoring UI — visual hierarchy and spacing
- Material Design / Apple HIG — platform guidelines
