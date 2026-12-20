# Cerulean Air · page templates

Four full pages built only from the pack's components in Cerulean Air's airy sky-mist geometry. Each is one self-contained Next.js App Router page: copy the file to the route you want, then swap the demo data at the top of the file for yours. The demo shop is Cirrus Market.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Orders workspace: centered 52px `.ca-nav-rail` capsule bar, 44px Outfit Light heading, 4 borderless 24px white KPIs, full-height 28px `.ca-atmos` real-time throughput panel (white semicircular gauge + 56px Outfit Light numeral + white micro-bar spectrum), Revenue area + Plan donut cards, searchable orders table, CSV export, new-order dialog | `app/orders/page.tsx` |
| `assistant/page.tsx` | AI Review workspace: floating 260px white 24px conversation rail with ocean-ink New analysis pill, luminous `.ca-atmos-banner` AI Answer card with confidence bar, grounded Sources card with 22px `.ca-index-dot` citations, tool call, thinking state, attachments, composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Workspace settings: floating 260px white Sidebar beside borderless 24px white section cards, 40px full-pill inputs, 20px sky-tint plan radio cards, sunken notification switch rows, danger zone with confirm dialog, save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Marketing page on open sky-mist canvas: floating `.ca-nav-rail` navbar, 64px Outfit Light hero, customer row, 6-column borderless 24px bento with `.ca-atmos` live pulse card, closing `.ca-atmos-banner` CTA, footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/cerulean/*`, `@/lib/utils`, `react` and `lucide-react`. Copy `components/cerulean/` and `styles/cerulean/` into your project first.
- Open sky-mist canvas (`bg-background`) with borderless `24px` white cards (`bg-card`) and at most one luminous `.ca-atmos` / `.ca-atmos-banner` cerulean-to-teal panel per screen.
- Primary navigation lives in a `52px` floating white `.ca-nav-rail` capsule where the active item flips to solid ocean-ink (`.ca-ink`); secondary list/sidebar selection washes into `14px` sky-tint (`--ca-tint`).
- Colours come only from the tokens, so light and dark both work (dark = `dark` class on `<html>`).
- Each page is responsive down to phone width: app sidebars turn into drawers (`SidebarTrigger`), nav links collapse into `<NavbarMenu>`, and grids stack cleanly.
- Every button does something. Swap the demo logic (`fakeReply`, `downloadCsv`, the toasts) for your own calls.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already has one, remove it from the page.
