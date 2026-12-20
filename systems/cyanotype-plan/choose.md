# Choosing Cyanotype Plan & Which Component

## When to choose Cyanotype Plan

- **Architectural studios, CAD/BIM workspaces, structural review desks, engineering planning hubs, and technical consoles** that benefit from a deep Prussian cyanotype `28px` drafting grid, flat tonal panels, and `tabular-nums` coordinate typography.
- **High-density engineering tools** where dark-first Prussian navy (`#08172b`) with flat drafting-white primary buttons (`#dff1ff` / `#061529`, 15.1:1 AAA) and restrained cyan focus lines (`#38bdf8`) eliminate glare while preserving instant visual hierarchy.
- **Revision-controlled workflows and AI compliance tools** where five distinct flat button tiers (Primary / Secondary / Outline / Ghost / Destructive), dashed `.hb-zone` frames, and monochrome cyanotype charts keep attention on drawings and tolerances.
- **Products that want architectural precision without heavy drop shadows or harsh brutalism**: flat `3px`/`4px`/`6px` blueprint corners, `1px` hairlines, zero card shadows, and zero backdrop blur.

## When NOT to choose Cyanotype Plan

- **Warm editorial, print-shop, or zine publications** → pick **Riso Press** instead.
- **Soft consumer fintech, wellness, or pastel mobile apps** built around `32px` rounded capsules and frosted gradients → pick **Opal Haze** instead.
- **Neutral monochrome enterprise tools** where blue-tinted diazo paper and drafting grids feel too thematic → pick **Graphite Atelier** instead.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props.

### Five-tier flat button hierarchy

| Situation | Use | Note |
|---|---|---|
| Primary workbench action (1 per screen) | [Button](docs/button.md) | `default` (`.hb-action`): flat high-contrast drafting-white (`#dff1ff` + `#061529` dark, 15.1:1 AAA) / Prussian blue (`#0b4a8c` + `#ffffff` light), `38px` height, `3px` radius, zero shadow. |
| Secondary studio action | [Button](docs/button.md) | `secondary` (`.hb-tool`): restrained mid-Prussian solid surface (`#153159` dark / `#d7e7f7` light) + `1px` soft hairline, clearly stepped down to tier 2. |
| Parallel filter / view toggle | [Button](docs/button.md) | `outline` (`.hb-outline`): transparent fill + crisp solid `1px` drafting border (`--hb-rule`), soft cyan wash on hover. |
| Toolbar / inline quiet action | [Button](docs/button.md) | `ghost` (`.hb-ghost`): borderless quiet hover surface for toolbars, headers, and row actions. |
| Destructive void or freeze | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | `Alert variant="destructive"` (uniform `1px` full-perimeter red border, zero left bar) + `Button variant="destructive"` (`.hb-destructive`, flat vermilion-brick `#b53232`) inside an `.hb-overlay` `Dialog`. |

### Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Filter a sheet or switch ranges | [Segment](docs/segment.md) | Recessed `.hb-tray` (`4px` radius); active item fills primary with crisp AAA contrast. |
| Switch major views | [Tabs](docs/tabs.md) | `0.5px` architectural rule with `2px` active cyan indicator; `variant="well"` uses `.hb-tray`. |
| Pick one option in a form | [Select](docs/select.md) | `42px` `.hb-field` trigger with `8px` `.hb-overlay` artboard menu. |
| Long lists or native mobile picker | [Native Select](docs/native-select.md) | Native `<select>` styled as a `42px` `.hb-field`. |
| Inline choice inside prose | [Inline Select](docs/inline-select.md) | Dashed blueprint underline trigger with `.hb-overlay` menu. |
| Single choice with spec metadata | [Radio Cards](docs/radio-cards.md) | `6px` `.hb-node` flow cards; selected locks full-perimeter `border-primary` + `.hb-selected`. |
| Multi-select blueprint filters | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = `36px` tool buttons; `card` = `.hb-node` tiles with `16px` `2px`-radius checks. |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an action or short form | [Dialog](docs/dialog.md) | `8px` `.hb-overlay` artboard with `20px` padding, `2px` top cyan rule, `0.5px` header rule. |
| Inspect a record from a table | [Sheet](docs/sheet.md) | Edge-docked blueprint drawer with `1px` rule and `.hb-overlay` elevation. |
| Label an icon button | [Tooltip](docs/tooltip.md) | High-contrast Prussian coordinate tag (`4px` radius, `11px` mono). |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `.hb-overlay` menu with `36px` rows; active item uses `.hb-selected`. |
| Right-click menu | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu. |
| Hover link preview | [Hover Card](docs/hover-card.md) | `.hb-overlay` miniature artboard card. |
| Command jump (`⌘K`) | [Command](docs/command.md) | Blueprint command artboard with `0.5px` ruled search bar and `.hb-coord` group headings. |

### Feedback

| Situation | Use | Note |
|---|---|---|
| Brief confirmation | [Toast](docs/toast.md) | `.hb-overlay` card with `2px` top channel rule (never a left bar). Mount `Toaster` once. |
| Persistent inline notice | [Alert](docs/alert.md) | Full `1px` frame + `2px` top channel rule + circular status indicator (no left vertical bar). |
| Empty sheet or view | [Empty State](docs/empty-state.md) | Dashed `.hb-zone` enclosure with `36px` circular `.hb-indicator` icon and `42px` CTA. |
| Completion or quota | [Progress](docs/progress.md) | `6px` blueprint track with tick marks and tabular mono readout. |

### Lists, tables and containers

| Situation | Use | Note |
|---|---|---|
| Structured data table | [Data Table](docs/data-table.md) | `0.5px` blueprint hairlines, `10px` uppercase `.hb-coord` headers, `42px` rows. |
| Sortable, selectable grid | [Data Grid](docs/data-grid.md) | Full artboard ledger with sticky `.hb-well` header, `2px`-radius checkboxes, and pagination. |
| Compact key-value or entity list | [List View](docs/list-view.md) | `42px` `.hb-node` rows separated by `10px` gaps or `0.5px` rules. |
| Workflow columns | [Kanban](docs/kanban.md) | Dashed `.hb-zone` lanes holding `6px` `.hb-node` flow cards. |
| Blueprint card or artboard | [Card](docs/card.md) | `.hb-board` with `8px` radius, `20px` padding, optional `.hb-chrome` 20px titlebar, `0.5px` header rule. |

### Charts (0.5px dashed blueprint grid, 4px bars, 10px mono axes)

| Situation | Use | Note |
|---|---|---|
| Metric over time | [Bar Chart](docs/bar-chart.md) | `4px` blueprint-radius bars, dashed `0.5px` gridlines, `10px` mono axes. |
| Multi-series comparison | [Line Chart](docs/line-chart.md) | `2px` drafting strokes, hollow circle nodes, dashed prior-period series. |
| Cumulative trend | [Area Chart](docs/area-chart.md) | Cyan gradient wash under `2px` curve with dashed blueprint grid. |
| Composition (up to 5) | [Donut Chart](docs/donut-chart.md) | Crisp segmented ring with tabular mono legend. |
| Dual-unit bars + line | [Composed Chart](docs/composed-chart.md) | Right-axis line over muted/highlighted blueprint bars. |
| Multi-axis profile | [Radar Chart](docs/radar-chart.md) | Polygon or circle drafting web with `0.5px` radial spokes. |
| Goal rings or gauge | [Radial Chart](docs/radial-chart.md) | `rings` or `gauge` with Space Grotesk center readout. |
| Inline KPI spark | [Sparkline](docs/sparkline.md) | Pass semantic `trend` (`good`/`bad`). |

### Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Hero metric with delta | [KPI](docs/kpi.md) | `tone="gold"` renders Prussian `.hb-plate` with `28px` cyan grid; group with `KpiGroup`. |
| Formatted tabular figure | [Number Value](docs/number-value.md) | Currency, percent, compact, or unit in tabular figures. |
| Delta indicator | [Trend Chip](docs/trend-chip.md) | Compact `.hb-key-chip` (`23px` tall, `6px` radius) with semantic fill. |
| Status or category pill | [Badge](docs/badge.md) | `26px` `.hb-pill` (`30px` radius, `px-[16px]`) measured from `.fig` Label symbols. |
