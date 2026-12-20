# Cyanotype Plan

Genre: 深蓝工程蓝图

UINice Open Design System (MIT) · **dark-first flat precision architectural cyanotype blueprint & structural drawing review workbench**. 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 architectural studio templates.

Rooted in archival Prussian cyanotype optics refined for modern CAD and engineering review software: deep Prussian navy (`#08172b`) overlaid with an ultra-fine `1px` `28px`/`140px` coordinate grid, flat tonal Prussian panels (`#0d213d` / `#112a4d`) separated by crisp `1px` hairlines with zero card/button drop shadows, drafting-white ink (`#ebf4ff`), and luminous cyanotype cyan (`#38bdf8`) reserved strictly for active drafting focus, grid datum, and monochrome telemetry. Light mode switches cleanly to archival diazo blueprint paper (`#eef5fc` / `#ffffff`) with deep Prussian blue primary actions (`#0b4a8c`, 8.9:1 AAA).

Five distinct flat button tiers give immediate operational hierarchy across every workbench view:
1. **Primary (`.hb-action`)**: High-contrast flat drafting-white `#dff1ff` with deep Prussian ink `#061529` (15.1:1 AAA) on dark / `#0b4a8c` with `#ffffff` (8.9:1 AAA) on light.
2. **Secondary (`.hb-tool`)**: Restrained mid-Prussian solid fill `#153159` (`#d7e7f7` light) + `1px` soft hairline, clearly stepped down to tier 2.
3. **Outline (`.hb-outline`)**: Transparent fill + crisp solid `1px` engineering rule border (`#2f5b96` / `#7da5ce`), tinting softly on hover.
4. **Ghost (`.hb-ghost`)**: Borderless quiet ice-blue control for toolbars and inline row actions.
5. **Destructive (`.hb-destructive`)**: Flat restrained architectural vermilion-brick `#b53232` (`#b42b2b` light) with pure white ink, zero neon glow.

Component folder `<dir>`: **`cyanotype`** → import from `@/components/cyanotype/<name>`.
Styles: `styles/cyanotype/tokens.css` and `styles/cyanotype/signature.css`.

## Five rules you never break

1. **Flat tonal stepping, zero card or button drop shadows.** Establish depth with Prussian surface tones (`#061223` well → `#08172b` canvas → `#0d213d` sheet → `#112a4d` popover) and `1px` hairlines (`--hb-hair` / `--hb-rule`). Never add heavy drop shadows, neon glows, or thick backdrop blur.
2. **Enforce five-tier flat button hierarchy.** Keep one Primary `.hb-action` CTA per screen; demote peer tools to Secondary `.hb-tool`, toggles/filters to Outline `.hb-outline`, toolbar icons to Ghost `.hb-ghost`, and irreversible freezes/deletions to Destructive `.hb-destructive`.
3. **Zero left vertical accent bars and zero colored status dots.** Selection, callouts, quotes, alerts, badges, and title bars never draw a left vertical bar (`border-left`, `border-inline-start`), colored circular dots, or 2px bottom colored underlines. Mark active items with full-perimeter `1px` cyan border + `.hb-selected` wash, and keep status tags text-led in tabular IBM Plex Mono.
4. **Keep charts monochrome cyanotype and metrics breathable.** Use only `--chart-1…5` (Prussian & cyanotype cyan steps — never rainbow rings) and reserve `.hb-plate` for at most two lead datum readouts per screen.
5. **Sentence-case tabular coordinates.** Pair upright Space Grotesk headings (`.hb-display`) with IBM Plex Sans body copy and sentence-case `tabular-nums` IBM Plex Mono (`.hb-coord`) for sheet numbers (`Sheet A-204`), elevations (`+18.40m`), scales (`1:50`), and tolerances (`±1.5mm`) — never all-caps tracked pill gimmicks or `[SECTION]` brackets.

The full rule list and measured-vs-shadcn table live in `STYLE.md`.

## Signature looks

`.hb-grid` `.hb-grid-major` `.hb-board` `.hb-chrome` `.hb-node` `.hb-zone` `.hb-rule` `.hb-action` `.hb-tool` `.hb-outline` `.hb-ghost` `.hb-destructive` `.hb-plate` `.hb-indicator` `.hb-pill` `.hb-key-chip` `.hb-coord` `.hb-display` `.hb-selected` `.hb-tray` `.hb-overlay` `.hb-field` `.hb-connector` `.hb-num` `.hb-cents` `.hb-press` `.hb-shimmer` `.hb-shimmer-text` (all in `signature.css`).
