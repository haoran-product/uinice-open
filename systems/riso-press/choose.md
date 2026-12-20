# Choosing Riso Press & Which Component

## When to choose Riso Press

- **Editorial, print-shop, zine, studio, or cultural products** that should feel tactile, physical, and unmistakably printed rather than generic rounded SaaS.
- **Data-dense broadsheet dashboards, issue trackers, print/media queues, or event/matchday hubs** where 34px ruled ledgers, 3px section rules, and big condensed Antonio numbers aid fast scanning.
- **High-impact marketing posters and launches** where 110–180px overprinted display type, halftone screens, sunburst backdrops, and 3-drum spot ink (Fluorescent Carmine, Federal Blue, Sunflower Yellow) carry the brand.
- **Products that want real light AND dark craft**: archival 170gsm warm cream cotton in light mode, matte charcoal black-stock proofing in dark mode.

## When NOT to choose Riso Press

- **Neutral enterprise back-offices or quiet monochrome utilities** where bold spot-ink contrast and uppercase condensed poster headlines feel too loud → pick **Graphite Atelier** instead.
- **Soft consumer wellness, pastel, or glassmorphic mobile apps** that rely on large rounded pills, soft blurred elevation, and gentle gradients.
- **Long-form technical documentation sites** where uppercase mono kickers and condensed display type would fight dense multi-level prose hierarchy.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props. Every row comes from the component's own source header.

### Button hierarchy

| Situation | Use | Note |
|---|---|---|
| The single primary action on the screen | [Button](docs/button.md) | `default` (`.dr-ink`): drum-1 carmine, 2px ink frame, 2px blue plate. One per screen. |
| Secondary and supporting actions | [Button](docs/button.md) | `secondary` (`.dr-plate`), `ghost`, `outline` (dashed crop cut), or `link` |
| Destructive confirmations | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | `Alert variant="destructive"` with `Button variant="destructive"` inside a 2px-framed `Dialog` |

### Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Filter a ledger or switch a view | [Segment](docs/segment.md) | Ruled 2px frame; active slug flips solid ink |
| Switch major sections below | [Tabs](docs/tabs.md) | Running head with 3px sliding drum-1 rule; `variant="well"` for a framed tab strip |
| Pick one option in a form | [Select](docs/select.md) | Form-line trigger (`.dr-line-field`) with `.dr-overlay` menu |
| Very long lists or native mobile pickers | [Native Select](docs/native-select.md) | Browser picker styled as a 2px form line |
| A choice inside a sentence | [Inline Select](docs/inline-select.md) | Follows surrounding type with an ink under-rule |
| Single choice with price or spec copy | [Radio Cards](docs/radio-cards.md) | Ruled paper slips; selected slip gets a 2px drum-1 frame, soft carmine tint, and 2px blue plate |
| Multi-select filters or tags | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = ruled slug row; `card` = spec slips with icon & note |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an action or fill a short form | [Dialog](docs/dialog.md) | `.dr-overlay` sheet (2px frame, 3px blue plate) on a dimmed backdrop |
| Inspect one record from a ledger | [Sheet](docs/sheet.md) | Proof slip sliding in from the screen edge |
| Label an icon-only control | [Tooltip](docs/tooltip.md) | Tiny reversed ink stat band |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `.dr-overlay` menu; destructive item uses `variant="destructive"` |
| Right-click menu | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu |
| Read-only link preview on hover | [Hover Card](docs/hover-card.md) | `.dr-overlay` proof card; use `Dialog` for interactive actions |
| Search and jump (⌘K) | [Command](docs/command.md) | Keyboard-driven index palette with form-line search |

### Feedback

| Situation | Use | Note |
|---|---|---|
| Brief confirmation after an action | [Toast](docs/toast.md) | Stacks at edge with 3px top drum-1 rule and 3px blue plate. Mount `Toaster` once. |
| Persistent notice on the page | [Alert](docs/alert.md) | 2px spot-ink framed notice with 3px top ink rule and 7px drum dot |
| Empty ledger or blank view | [Empty State](docs/empty-state.md) | `.dr-sheet` + `.dr-halftone` blank proof with kicker and action |
| Tank level, ink coverage, or progress | [Progress](docs/progress.md) | Ink fill over `.dr-tally` tick track, mono label and value |

### Lists, ledgers and containers

| Situation | Use | Note |
|---|---|---|
| Read-only ledger with custom cells | [Data Table](docs/data-table.md) | 3px top rule, 2px head rule, 34px rows, 1px 40% hairlines |
| Sort, select, and paginate rows | [Data Grid](docs/data-grid.md) | Broadsheet ledger with column defs, selection, and folio footer |
| Simple ruled list with right-aligned figures | [List View](docs/list-view.md) | 34–46px ruled rows with mono metadata |
| Status lanes | [Kanban](docs/kanban.md) | `.dr-columns` ruled lanes with `.dr-kicker` headers |
| Catalogue items or projects | [Item Card](docs/item-card.md) | `.dr-sheet` slips in a ruled grid or stacked list |
| Printed sheet container | [Card](docs/card.md) | Paper stock, 3px top rule, optional bleeding `.dr-ribbon`, 32px margins |

### Charts (halftone fills, square markers, 9px mono axes)

| Situation | Use | Note |
|---|---|---|
| Single metric over time, highlight latest | [Bar Chart](docs/bar-chart.md) | Square-cut bars, halftone secondary bars, solid drum-1 highlight |
| Multiple trends or period comparison | [Line Chart](docs/line-chart.md) | Crisp 2px strokes, dashed baseline, square markers |
| One cumulative trend | [Area Chart](docs/area-chart.md) | Halftone dot fill under a 2px ink curve |
| Share of a whole (up to 5) | [Donut Chart](docs/donut-chart.md) | Flat ring segments with 9px mono legend |
| Bars + line or dual units | [Composed Chart](docs/composed-chart.md) | Second unit on `axis="right"` |
| Multi-axis profile | [Radar Chart](docs/radar-chart.md) | 1–3 series, 3–10 axes, halftone polygon fill |
| Goal rings or single gauge | [Radial Chart](docs/radial-chart.md) | `rings` or `gauge` with Antonio center figure |
| Inline spark trend inside a KPI | [Sparkline](docs/sparkline.md) | Pass `trend` by meaning (good/bad), not sign |

### Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Hero metric with delta | [KPI](docs/kpi.md) | `tone="gold"` reverses into an ink `.dr-stat-band`; group with `KpiGroup` |
| Formatted tabular number | [Number Value](docs/number-value.md) | Currency, percent, compact, tabular mono |
| Delta indicator only | [Trend Chip](docs/trend-chip.md) | Use `invert` when lower is better |
| Status or drum tag | [Badge](docs/badge.md) | 1.5px `.dr-tag` pill with `dot`, or `variant="ink"` solid blue `.dr-chip` |
