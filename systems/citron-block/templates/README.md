# Citron Block · page templates

Four full pages built only from Citron Block's spec-calibrated components. Each is one self-contained Next.js App Router page: copy the file to the route you want, then swap the demo data at the top of the file for yours. The demo shop is Marlo Market.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Orders back office: 240px bordered sidebar + `.cb-block bg-paper` panel, header with live ⌘K search, CSV export and new-order modal, 4 KPIs (two `.cb-slab` citron lead tiles), 2px-ruled revenue area chart, plan donut, filterable square-cut table with 48px citron header | `app/orders/page.tsx` |
| `assistant/page.tsx` | AI chat: 240px conversation sidebar + `.cb-block bg-paper` thread, citron user blocks & white assistant blocks, collapsible tool call, square-node chain of thought, 56px attachments, bordered composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Workspace settings: stacked 22px-padded card blocks, 40px bordered inputs, citron-selected radio cards, 48×24 switches, coral-red danger zone with confirm dialog, save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Marketing page: solid 2px-ruled navbar, uppercase `.cb-display` hero, citron `.cb-marquee` ticker strip, 6-column live component bento, 2px-ruled footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/citron/*`, `@/lib/utils`, `react`, and `lucide-react`. Copy `components/citron/` and `styles/citron/` into your project first.
- Shared shell on every page: `.cb-block bg-paper` panels (`5px` radius, `2px solid #000` border, `4px 4px 0 0 #000` hard offset shadow) on `bg-background` (`#fbf4dc` cream paper in light, `#3a3829` olive ink in dark), `12px` apart. App pages pair a `240px` `Sidebar` with a main `.cb-block bg-paper` panel; the landing page is a single framed panel. Citron hero KPIs use `.cb-slab` (`tone="gold"`).
- One primary citron action (`#facc00` with `#000` ink, `4px` shadow sink on hover) per screen. Secondary actions are crisp white `.cb-neutral` blocks. Hero KPIs use `tone="gold"`. Active sidebar, tab, segment, and list items lock into solid citron with a 2px black border.
- Small section labels and page subtitles use `.cb-kicker` (DM Mono uppercase bold). Marketing heroes use `.cb-display`.
- Colours come only from `tokens.css`, so light and dark both work (`dark` class on `<html>`).
- Every page responds down to phone width: app sidebars collapse into edge drawers (`SidebarTrigger`), grids stack cleanly, and interactive controls stay usable without horizontal scroll.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already mounts one, remove it from the page.
