# Choosing Citron Block & Which Component

## When to choose Citron Block

- **Creator tools, indie SaaS, commerce back-offices, and playful-yet-decisive product workspaces** that want unmistakable neo-brutalist energy without sacrificing clear hierarchy or tabular readability.
- **Dashboards and operations apps** where `2px` black frames, `48px` citron table headers, `50px` ruled rows, and solid citron lead KPIs make active states, primary actions, and key figures pop at a glance.
- **Bold product launches and marketing pages** where uppercase ExtraBold `.cb-display` headlines, `.cb-marquee` ticker strips, `4px` shadow-sink buttons, and live bordered bento widgets replace generic gradient SaaS templates.
- **Teams that want real light AND dark neo-brutalism**: warm cream paper (`#fbf4dc`) with pure white blocks in light mode, deep olive ink (`#3a3829`) with charcoal blocks and the exact same black borders and citron yellow in dark mode.

## When NOT to choose Citron Block

- **Quiet enterprise tools or low-contrast monochrome utilities** where 2px black borders and high-chroma citron yellow feel too energetic → pick **Graphite Atelier** instead.
- **Soft consumer wellness, pastel, or translucent glass apps** that rely on large pill radii, diffused drop shadows, and gentle blur layers → pick **Opal Haze** instead.
- **Dense multi-column editorial magazines or risograph print posters** that require 0px paper columns, hairline rules, and spot-ink overprinting → pick **Riso Press** instead.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props. Every row comes from the component's own source header.

### Button hierarchy

| Situation | Use | Note |
|---|---|---|
| The single primary action on the screen | [Button](docs/button.md) | `default` (`.cb-action`): flat `#facc00` citron, black ink, 2px black border, 4px hard shadow that sinks on hover. One per screen. |
| Secondary and supporting actions | [Button](docs/button.md) | `secondary` (`.cb-neutral` white block), `outline` (flat framed), `ghost`, or `link`. Use `reverse` for reverse-shadow pop (`-4px -4px`). |
| Destructive confirmations | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | `Alert variant="destructive"` with `Button variant="destructive"` (coral red + black ink) inside a `.cb-modal` `Dialog`. |

### Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Filter a table or switch a chart range | [Segment](docs/segment.md) | 40px bordered paper-alt rail; active chip locks into citron yellow with 2px black frame. |
| Switch major views on a page | [Tabs](docs/tabs.md) | 48px bordered strip (calibrated 48px tab strip); active tab fills citron yellow with bold black ink. |
| Pick one option in a form | [Select](docs/select.md) | 40px `.cb-field` trigger with `.cb-overlay` dropdown; highlighted item turns citron. |
| Very long lists or native mobile pickers | [Native Select](docs/native-select.md) | Native `<select>` styled as a 40px `.cb-field`. |
| A choice inside a sentence | [Inline Select](docs/inline-select.md) | Inline bold button with 2px black underline and citron hover tint. |
| Single choice with price or spec copy | [Radio Cards](docs/radio-cards.md) | Bordered option blocks; checked card fills citron tint with 2px black border and 4px shadow. |
| Multi-select filters or option cards | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = 36px framed toggle chips; `card` = 2px-bordered option blocks with square checkboxes. |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an action or fill a short form | [Dialog](docs/dialog.md) | `.cb-modal` (2px black frame, `6px 6px` hard shadow, 24px padding) over 50% black scrim. |
| Inspect one record from a table | [Sheet](docs/sheet.md) | Square-cornered (`0px`) edge drawer with full 2px black frame and 6px hard shadow. |
| Label an icon-only control | [Tooltip](docs/tooltip.md) | 32px citron-filled `.cb-frame` callout with black ink and 4px hard shadow. |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `.cb-overlay` menu (`4px 4px` shadow); focused item fills citron yellow. |
| Right-click menu | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu with `.cb-overlay` geometry and mono shortcuts. |
| Read-only link preview on hover | [Hover Card](docs/hover-card.md) | `.cb-overlay` preview card; use `Dialog` for interactive forms. |
| Search and jump (⌘K) | [Command](docs/command.md) | Keyboard-driven `.cb-modal` palette with 2px-ruled search bar and citron active row. |

### Feedback

| Situation | Use | Note |
|---|---|---|
| Brief confirmation after an action | [Toast](docs/toast.md) | 66px-min `.cb-block` card with semantic tinted icon tile. Mount `Toaster` once. |
| Persistent notice on the page | [Alert](docs/alert.md) | 66px-min `.cb-block` banner with bold title and optional trailing action button. |
| Empty table or blank view | [Empty State](docs/empty-state.md) | `.cb-block` card with framed citron icon square, bold title, and primary action. |
| Upload, quota, or task progress | [Progress](docs/progress.md) | 16px-tall bordered bar (calibrated 16px progress bar) with citron fill and mono readout. |

### Lists, tables and containers

| Situation | Use | Note |
|---|---|---|
| Read-only table with custom cells | [Data Table](docs/data-table.md) | Square-cut (`0px`) 2px-bordered table, `48px` citron header bar, `50px` white rows. |
| Sort, select, and paginate rows | [Data Grid](docs/data-grid.md) | Full grid with citron headers, square selection checkboxes, and bordered pagination bar. |
| Simple framed list with right-aligned metadata | [List View](docs/list-view.md) | `.cb-block` stack with 2px row dividers and citron hover/active rows. |
| Status columns | [Kanban](docs/kanban.md) | Paper-alt 2px-bordered lanes with mono column count badges and `.cb-block` task cards. |
| Catalogue items or project links | [Item Card](docs/item-card.md) | 72px-min `.cb-block` row/card with 40px bordered media tile and sink-on-hover press. |
| Block container | [Card](docs/card.md) | `.cb-block` white card (`2px` border, `5px` radius, `4px 4px` shadow, `24px` padding). |

### Charts (2px black outlines, miter strokes, square markers, DM Mono axes)

| Situation | Use | Note |
|---|---|---|
| Single metric over time, highlight latest | [Bar Chart](docs/bar-chart.md) | 2px black-outlined bars; muted bars fill paper-deep and light citron on the latest/active bar. |
| Multiple trends or period comparison | [Line Chart](docs/line-chart.md) | 2.5px miter-join strokes, 2px black crosshair, square black-outlined vertex nodes. |
| One cumulative trend | [Area Chart](docs/area-chart.md) | 2px top rule + translucent citron fill under a 2.5px stroke. |
| Share of a whole (up to 5) | [Donut Chart](docs/donut-chart.md) | Black-stroked ring segments with bold center total and square-swatch mono legend. |
| Bars + line or dual units | [Composed Chart](docs/composed-chart.md) | Framed left/bottom 2px axes; second unit on `axis="right"`. |
| Multi-axis profile | [Radar Chart](docs/radar-chart.md) | Bordered plot stage, black-ruled web, 2.5px polygon strokes, square vertex nodes. |
| Goal rings or single gauge | [Radial Chart](docs/radial-chart.md) | `rings` or `gauge` with 2px-outlined tracks and bold center figure. |
| Inline spark trend inside a KPI | [Sparkline](docs/sparkline.md) | 2px bottom baseline + 2.5px miter polyline + black-bordered citron end square. |

### Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Hero metric with delta | [KPI](docs/kpi.md) | `tone="gold"` fills solid citron with black ink (up to 2 per screen); group with `KpiGroup`. |
| Formatted tabular number | [Number Value](docs/number-value.md) | Tabular `.cb-figure` with mono currency/unit marks and `.cb-cents` decimals. |
| Delta indicator only | [Trend Chip](docs/trend-chip.md) | Bordered mono delta block; pass `invert` when lower is better. |
| Status or category tag | [Badge](docs/badge.md) | 22px 2px-bordered `.cb-badge` (`5px` radius, bold uppercase/title text, optional square dot). |
