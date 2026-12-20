# Choosing Helve Foundry & Which Component

## When to choose Helve Foundry

- **Independent type foundries, design studios, publishing systems, architecture practices, and precision SaaS workbenches** that want contemporary flat Swiss typography, crisp `1px` neutral hairlines, high-contrast black-and-white clarity, and one unmistakable cadmium cobalt-yellow (`#e5b800`) focal anchor.
- **Data-dense licensing ledgers, catalogues, and editorial tools** where `1px` hairline grids, `42px` tabular rows, monochrome charts, and an unmistakable five-tier flat button hierarchy make scanning effortless.
- **Products needing equally refined light AND dark benches**: archival white paper (`#f8f8f6`) in light mode, pitch-black type bench (`#0b0b0a`) with bright cadmium yellow (`#f5c816`) in dark mode.

## When NOT to choose Helve Foundry

- **Playful consumer apps or pastel rounded trackers** relying on soft gradients and `24px` bubbles → pick **Opal Haze** instead.
- **Tactile print zines with multi-drum overprint offset shadows and angled stickers** → pick **Riso Press** instead.
- **Ultra-quiet neutral enterprise consoles with zero chromatic accent** → pick **Graphite Atelier** instead.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props. Every row comes from the component's own source header.

### Five-tier button hierarchy

| Situation | Use | Note |
|---|---|---|
| Primary commitment action (`Save`, `Create license`, `Buy`) | [Button](docs/button.md) | `default` (`.ha-btn-primary`): flat solid carbon ink + crisp white text, `2px` micro-corner, `40px` tall (`46px` lg), zero shadow. |
| Single focal brand CTA per screen (`Issue license`, `Explore families`) | [Button](docs/button.md) | `accent` (`.ha-btn-cadmium`): flat solid cadmium yellow + AAA carbon ink (10.6:1), borderless, max 1 per viewport. |
| Companion secondary action (`Download trial`, `Next cut`) | [Button](docs/button.md) | `secondary` (`.ha-btn-secondary`): subtle neutral stone fill + `1px` hairline perimeter; clearly lighter than Primary, stronger than Outline. |
| Utility tool or filter (`Export CSV`, `Trial fonts`) | [Button](docs/button.md) | `outline` (`.ha-btn-outline`): transparent ground + crisp `1px` neutral border, subtle stone hover fill. |
| Quiet inline action (`Cancel`, `Reset`, `Sign in`) | [Button](docs/button.md) | `ghost` (`.ha-btn-ghost`): borderless typographic control, stone hover tint only on pointer entry. |
| Irreversible danger confirmation (`Revoke key`, `Delete`) | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | Flat hairline destructive `Alert` + `Button variant="destructive"` inside an `.ha-overlay` `Dialog`. |

### Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Filter a ledger or switch a range | [Segment](docs/segment.md) | `.ha-index-bar` `1px` hairline well; active option flips solid carbon ink. |
| Switch major sections below | [Tabs](docs/tabs.md) | Crisp `1.5px` carbon underline; `variant="well"` wraps inside `.ha-index-bar`. |
| Pick one option in a form | [Select](docs/select.md) | `34px`/`38px` `.ha-rule-field` hairline trigger displaying human-readable labels with `.ha-menu-panel`. |
| Long lists or native mobile pickers | [Native Select](docs/native-select.md) | Native browser `<select>` styled as a flat `.ha-rule-field`. |
| A choice inside a sentence | [Inline Select](docs/inline-select.md) | Inline text with a crisp `1px` underline. |
| Single choice with price or spec copy | [Radio Cards](docs/radio-cards.md) | `4px` flat specimen slips; selected slip steps to a `1px` carbon border and `--ha-wash` fill. |
| Multi-select filters or tags | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = `2px` hairline row; `card` = flat specimen tiles with icon and description. |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an action or fill a short form | [Dialog](docs/dialog.md) | `.ha-overlay` (`4px` radius, `1px` hairline frame, restrained `--ha-float`) on a dimmed backdrop. |
| Inspect one record from a ledger | [Sheet](docs/sheet.md) | Edge-pinned drawer with `48px` hairline header strip. |
| Label an icon-only control | [Tooltip](docs/tooltip.md) | `2px` flat carbon ink tag (`.ha-tooltip-plate`) with `11px` mono label. |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `.ha-menu-panel` with `34px` calm stone-hover rows. |
| Right-click menu | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu. |
| Read-only link preview on hover | [Hover Card](docs/hover-card.md) | `.ha-menu-panel` specimen preview; use `Dialog` for interactive actions. |
| Search and jump (⌘K) | [Command](docs/command.md) | Keyboard-driven specimen index with hairline search input. |

### Feedback

| Situation | Use | Note |
|---|---|---|
| Brief confirmation after an action | [Toast](docs/toast.md) | `.ha-toast-slip` flat hairline card with semantic icon. Mount `Toaster` once. |
| Persistent notice on the page | [Alert](docs/alert.md) | `4px` flat hairline notice card (zero left bar, zero status dots). |
| Empty ledger or blank view | [Empty State](docs/empty-state.md) | `.ha-specimen` sheet with `.ha-ruler` tick strip and primary/secondary actions. |
| Task progress or quota gauge | [Progress](docs/progress.md) | `5px` flat track over `.ha-ruler` ticks with solid carbon indicator. |

### Lists, ledgers and containers

| Situation | Use | Note |
|---|---|---|
| Read-only ledger with custom cells | [Data Table](docs/data-table.md) | `1px` hairline header rule, calm mono column heads, `42px` hairlined rows, `tabular-nums`. |
| Sort, select, and paginate rows | [Data Grid](docs/data-grid.md) | Specimen ledger with column defs, subtle `--ha-wash` selection, and pagination footer. |
| Simple ruled list with right-aligned figures | [List View](docs/list-view.md) | `42px` hairlined rows without outer card clutter. |
| Status lanes | [Kanban](docs/kanban.md) | Hairline-framed columns with `.ha-index` counts. |
| Catalogue items or families | [Item Card](docs/item-card.md) | `.ha-specimen` tiles in a grid or stacked hairline list. |
| Specimen sheet container | [Card](docs/card.md) | `4px` pure white card, `1px` neutral hairline border, zero drop shadow. |

### Charts (monochrome carbon-to-stone + single cadmium focal highlight)

| Situation | Use | Note |
|---|---|---|
| Single metric over time, highlight latest | [Bar Chart](docs/bar-chart.md) | Monochrome square bars, `1px` hairline grid, latest bar highlighted via `--chart-1` / `--chart-2`. |
| Multiple trends or period comparison | [Line Chart](docs/line-chart.md) | Crisp monochrome lines, dashed comparison, square node markers. |
| One cumulative trend | [Area Chart](docs/area-chart.md) | Subtle neutral wash under a crisp carbon/cadmium line. |
| Share of a whole (up to 5) | [Donut Chart](docs/donut-chart.md) | Monochrome ring segments with cardinal hairline ticks, mono legend, and Archivo total. |
| Bars + line or dual units | [Composed Chart](docs/composed-chart.md) | Second unit on `axis="right"`. |
| Multi-axis profile | [Radar Chart](docs/radar-chart.md) | 1–3 series, 3–10 axes, hairline polygon grid. |
| Goal rings or single gauge | [Radial Chart](docs/radial-chart.md) | `rings` or `gauge` with Archivo center figure. |
| Inline spark trend inside a KPI | [Sparkline](docs/sparkline.md) | Pass `trend` by meaning (`good`/`bad`), not sign. |

### Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Hero metric with delta | [KPI](docs/kpi.md) | Pure white `--card` surface with `tabular-nums`; `tone="gold"` adds a crisp cadmium registration mark. Group with `KpiGroup`. |
| Formatted tabular number | [Number Value](docs/number-value.md) | Currency, percent, compact, tabular figures. |
| Delta indicator only | [Trend Chip](docs/trend-chip.md) | Use `invert` when lower is better. |
| Status or category tag | [Badge](docs/badge.md) | Flat `2px` `.ha-pill` communicating status via clean text tone — zero colored dots. |
