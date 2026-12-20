# Terracotta Linen · page templates

Four full pages built only from the pack's components for **Alder Editorial** (an independent humanities publishing & AI research studio). Each is one self-contained Next.js App Router page: copy the file to the route you want, then swap the demo data at the top of the file for yours.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Issue desk (`studio.alderpress.co/issues`): flush 256px linen sidebar, 64px header with `⌘K` search, CSV export and New draft dialog, 4 flat neutral paper KPIs, monochrome terracotta-to-charcoal readership area chart and reader-tier donut, filterable manuscript schedule | `app/issues/page.tsx` |
| `assistant/page.tsx` | Editorial citation & copy desk (`studio.alderpress.co/editor`): manuscript outline rail, verification thread with `ToolCall`, reasoning trace, attachments, and 16px floating composer | `app/editor/page.tsx` |
| `settings/page.tsx` | Publication settings (`studio.alderpress.co/settings`): masthead domain & mail DKIM inputs, membership tier radio cards, editorial notification switches, archive publication danger zone with confirm dialog, save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Publication homepage (`alderpress.co`): 64px hairline navbar, calm sentence-case editorial hero, reading-room strip, Issue #42 table of contents & membership tiers bento, ruled footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/terracotta/*`, `@/lib/utils`, `react` and `lucide-react`. Copy `components/terracotta/` and `styles/terracotta/` into your project first.
- Same editorial paper shell on every app page: flush 256px warm-linen sidebar beside a 12px linen bed wrapping a 16px-radius `.tl-page-sheet` (`#faf9f5` light / `#262624` dark), zero card shadows.
- One primary button per screen: matte terracotta clay (`#c6613f` light / `#d97757` dark) with AA charcoal ink (`#141413`). Secondary actions use 0.5px hairlines. All KPI tiles sit on flat neutral paper (zero solid-colored stat cards).
- Text-only 6px squircle status badges (zero colored status dots), monochrome terracotta-to-charcoal charts, zero gradients, zero backdrop blur, zero left accent bars.
- Colours come only from `tokens.css`, so light and dark both pass WCAG AA contrast (dark = `dark` class on `<html>`).
- Responsive down to phone width: app sidebars become drawers (`SidebarTrigger`), grids collapse cleanly with zero horizontal overflow.
