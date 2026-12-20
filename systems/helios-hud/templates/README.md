# Helios HUD · page templates

Four full pages built only from the pack's components. Each is one self-contained Next.js App Router page:
copy the file to the route you want, then swap the demo data at the top of the file for yours. The demo shop is Marlo Market.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Orders back office: sidebar, header with live search, CSV export and a new-order dialog, 4 KPIs (Revenue and Orders in the matte oat-clay tone), revenue area chart, plan donut, filterable orders table | `app/orders/page.tsx` |
| `assistant/page.tsx` | AI chat: conversation list, thread with a tool call, thinking state, attachments, composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Workspace settings: card sections, plan radio cards, switches, danger zone with confirm dialog, save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Marketing page: navbar, calm sentence-case display hero, customer row, bento of live components, footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/helios/*`, `@/lib/utils`, `react` and `lucide-react`. Copy `components/helios/` and `styles/helios/` into your project first.
- Same shell on every page: floating panels (16px main sheet, 12px sidebar) on `bg-background`, 8px apart. The app pages have a sidebar panel and a main panel; the landing page is one panel.
- One primary button per screen: matte avionics amber clay with white text. Secondary actions are white cards with a 1px warm hairline. The two hero KPIs use the matte oat-clay tile. Selected and current items are soft avionics amber wash.
- Labels and the caption under each page title are `.hh-meta` (12px sentence case in muted warm ink). The landing hero is `.hh-display`.
- Colours come only from the tokens, so light and dark both work (dark = `dark` class on `<html>`).
- Each page is responsive down to phone width: the app sidebars turn into drawers (`SidebarTrigger`), grids collapse.
- Every button does something. Swap the demo logic (`fakeReply`, `downloadCsv`, the toasts) for your own calls.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already has one, remove it from the page.
- Nav items are plain links (`/orders`, `/settings/members` …). Point them at your routes, or pass `render={<Link href="…" />}`.
