# Helve Foundry · page templates

Four full pages built exclusively from Helve Foundry components (`@/components/helve/*`). Each is a self-contained Next.js App Router page for a contemporary Swiss independent type foundry (**Helve Foundry**, Zurich): copy the file to the route you want, then swap the demo data at the top for yours.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Commercial Type Foundry Release & Licensing Workbench: flush `244px` sidebar, header with five-tier button hierarchy (`outline` Export CSV, `secondary` Next cut, `accent` Issue license), 4 flat pure-card KPIs, live variable-axis specimen preview strip, monochrome revenue area + license mix donut charts, filterable licenses ledger, and Issue License dialog | `app/releases/page.tsx` |
| `assistant/page.tsx` | OpenType & Kerning QA Reviewer: audit thread sidebar, GPOS/GSUB `inspect_opentype_tables` tool output, `ChainOfThought` proof steps, font master attachments, and flat `.ha-composer` input | `app/assistant/page.tsx` |
| `settings/page.tsx` | Foundry Packaging & Distribution Configuration: CDN host & domain allowlist, OpenType WOFF2/OTF/OEM output radio cards, unicode-range subsetting switches, signing key revocation danger alert with confirmation dialog, and save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Helve Foundry Flagship Specimen Website: `58px` hairline navbar, modern Swiss display hero with clear CTA hierarchy, interactive live Type Specimen Tester (size/weight/tracking sliders + `tnum`/`liga` toggles), typeface catalogue matrix, CLI pull block, 3-tier commercial licensing comparison, and hairline footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/helve/*`, `@/lib/utils`, `react`, and `lucide-react`. Copy `components/helve/` and `styles/helve/` into your project first.
- Flat Swiss grid shell: flush `244px` hairline sidebar on app pages, `58px` hairline navbar on the landing page, `1px` neutral borders (`--ha-hair` / `--ha-ink-line`), and zero card shadows.
- Five-tier flat button hierarchy: `default` (carbon solid + white), `accent` (cadmium cobalt-yellow + AAA black, max 1 per screen), `secondary` (stone solid + `1px` hairline), `outline` (transparent + `1px` neutral border), `ghost` (borderless), and `destructive` (flat crimson).
- Pure-card KPI tiles and monochrome Swiss charts (`--chart-1…5`) with `tabular-nums`, zero colored status dots, zero left vertical accent bars, and zero gradients.
- Colours come only from CSS tokens so light and dark modes both stay crisp (`dark` class on `<html>`).
- Every template is responsive down to 390px phone width: app sidebars become drawers (`SidebarTrigger`), grids collapse cleanly without horizontal overflow.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already mounts one, remove it from the page.
