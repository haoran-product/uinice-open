# Cyanotype Plan · page templates

Four full pages built only from the pack's components. Each is one self-contained Next.js App Router page:
copy the file to the route you want, then swap the architectural studio demo data at the top of the file for yours. The reference practice is **Kōzō Structural Studio**.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Drawing revision register: 244px blueprint sidebar, flat `.hb-board` + `.hb-chrome` title block, five-tier flat button toolbar (`Issue Rev 05`, `Export DWG`, `Compare Rev`, `Reset view`, `Void hold`), restrained clearance datum KPI plates (`98.4%`, `+18.40m`, `±1.5mm`), monochrome revision velocity area chart & discipline donut, searchable sheet transmittal table, new-sheet & void dialogs | `app/sheets/page.tsx` |
| `assistant/page.tsx` | Code compliance & drawing diff AI workbench: 244px review thread rail, `.hb-board` thread sheet with `.hb-chrome` bar, `diff_drawing_rev` tool call, dashed ChainOfThought IBC 1011 verification trace, DWG/PDF attachments, `.hb-board` prompt composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Studio drawing standards: `.hb-board` form sheet with numbered sections (`.hb-coord`), 38px `.hb-field` inputs, `.hb-node` ISO A1/A0/ARCH D RadioCards, tolerance QA Switches, full-perimeter Destructive Archive Alert & confirm dialog, toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Blueprint control product sheet: `.hb-grid-major` dual-tier grid with `.hb-chrome` title block, opaque 68px Navbar, Space Grotesk hero with flat Primary + Outline CTAs, partner studio strip, 6-column workbench bento, ruled colophon footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/cyanotype/*`, `@/lib/utils`, `react` and `lucide-react`. Copy `components/cyanotype/` and `styles/cyanotype/` into your project first.
- Same flat architectural shell on every page: 28px Prussian coordinate grid (`.hb-grid`) backdrop with flat 6px-radius artboards (`.hb-board`) and 28px sheet title blocks (`.hb-chrome`), zero card shadows and zero colored status dots.
- Five-tier flat button hierarchy across every action bar: Primary (`.hb-action`, drafting white on dark Prussian / Prussian blue on light), Secondary (`.hb-tool`, solid mid-Prussian surface + hairline), Outline (`.hb-outline`, crisp 1px rule), Ghost (`.hb-ghost`, borderless hover), Destructive (`.hb-destructive`, flat vermilion-brick).
- Coordinate indices, elevations (`+18.40m`), scales (`1:50`), and tolerances (`±1.5mm`) use `.hb-coord` (sentence-case tabular IBM Plex Mono). Display titles use `.hb-display` (Space Grotesk).
- Colours come only from `tokens.css`, so light (diazo paper) and dark (Prussian blueprint) both work via the `dark` class on `<html>`.
- Each page is responsive down to 390px phone width with zero horizontal overflow.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already has one, remove it from the page.
- Nav items are plain links (`/sheets`, `/settings/signers` …). Point them at your routes, or pass `render={<Link href="…" />}`.
