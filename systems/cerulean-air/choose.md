# Choosing Cerulean Air & Which Component

## When to choose Cerulean Air

- **Cloud SaaS dashboards, analytics suites, and AI workflow studios** that should feel luminous, airy, and calm rather than boxed in heavy gray borders.
- **Data-rich overview screens** pairing borderless pure white `24px` metric cards with one full-height cerulean-to-teal `.ca-atmos` real-time telemetry panel and thin hairline micro-bar charts.
- **AI copilot & review workspaces** combining a `24px` atmospheric Answer banner (`.ca-atmos-banner`), confidence progress rails (`6px` height), and `14px` sunken source tiles with `22px` numbered ocean-ink citation dots (`.ca-index-dot`).
- **Products requiring both light and dark polarity**: airy `#e9f4fc` sky-mist daylight canvas and `#06111c` deep-ocean night canvas with luminous `#38bdf8` sky actions.

## When NOT to choose Cerulean Air

- **Hard-edged editorial, print, or brutalist products** that want zero corner radius and dense ink borders → pick **Riso Press** or **Graphite Atelier** instead.
- **Tactical dark-only telemetry HUDs** built around neon scanlines and chamfered bezels → pick **Helios HUD** instead.
- **Ultra-minimal borderless monochrome consumer finance** relying on `0.5px` hairlines on transparent washes → pick **Opal Haze** instead.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props. Every row comes from the component's own source header.

### Button hierarchy

| Situation | Use | Note |
|---|---|---|
| Primary cerulean action on screen | [Button](docs/button.md) | `default` (`.ca-primary`): `42px` full cerulean pill with white ink. One per screen. |
| Secondary outlined pill or deep ocean-ink action | [Button](docs/button.md) | `secondary` (`.ca-capsule` outlined white pill), `ink` (`.ca-ink` deep ocean-slate pill for Ask AI / New analysis), `outline`, `ghost`, or `link` |
| Header chrome icon vs card-corner action | [Button](docs/button.md) | `icon` = `44px` circular `.ca-orb`; `icon-sm` = `32px` `10px`-rounded `.ca-tile-btn` |
| Destructive confirmations | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | `Alert variant="destructive"` with `Button variant="destructive"` inside a `28px` `.ca-float` `Dialog` |

### Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Switch views or filter a dashboard | [Segment](docs/segment.md) | `.ca-nav-rail` `52px` white capsule track; active option flips solid `.ca-ink` |
| Switch major sections below | [Tabs](docs/tabs.md) | Clean cerulean indicator bar, or `variant="well"` for a `.ca-nav-rail` pill strip |
| Pick one option in a form | [Select](docs/select.md) | `40px` full-pill trigger with `24px` `.ca-float` menu |
| Native picker on mobile | [Native Select](docs/native-select.md) | `40px` full-pill browser select matching `Input` |
| A choice inside a sentence | [Inline Select](docs/inline-select.md) | Inline pill trigger with lightweight `1.35px` chevron |
| Single choice with description or price | [Radio Cards](docs/radio-cards.md) | `20px` pure white cards; selected card shifts to `--ca-tint` sky wash |
| Multi-select filters or tags | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = full-pill capsule row; `card` = `20px` selectable cards |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an action or fill a short form | [Dialog](docs/dialog.md) | `28px` `.ca-float` dialog on soft ocean-slate backdrop |
| Inspect a record from the side | [Sheet](docs/sheet.md) | Floating `28px` drawer inset `12px` from the viewport edge |
| Label an icon-only control | [Tooltip](docs/tooltip.md) | Full-pill `.ca-callout-pill` tooltip |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `24px` `.ca-float` menu with `38px` `12px`-rounded items |
| Right-click menu | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu |
| Read-only link preview on hover | [Hover Card](docs/hover-card.md) | `24px` `.ca-float` preview card |
| Search and jump (⌘K) | [Command](docs/command.md) | `24px` floating palette with `40px` pill search and `14px` active rows |

### Feedback

| Situation | Use | Note |
|---|---|---|
| Brief confirmation after an action | [Toast](docs/toast.md) | Floating `20px` `.ca-float` notification with status dot. Mount `Toaster` once. |
| Persistent notice on the page | [Alert](docs/alert.md) | `20px` tinted notice with soft status wash (`--ca-up-tint`, `--ca-warn-tint`, `--ca-down-tint`) |
| Empty state | [Empty State](docs/empty-state.md) | `24px` borderless white card with `44px` `.ca-orb` icon and pill action |
| Confidence or completion rail | [Progress](docs/progress.md) | `6px` rounded-[3px] `.ca-confidence-track` with `12px` flanking label and value |

### Lists, tables and containers

| Situation | Use | Note |
|---|---|---|
| Structured data table | [Data Table](docs/data-table.md) | `24px` white shell, `12px` quiet headers, `48px` airy rows, soft sky bottom hairlines |
| Sortable, selectable table | [Data Grid](docs/data-grid.md) | Full grid with `40px` pill filter, selection bar, and pill pagination |
| Source list or stacked items | [List View](docs/list-view.md) | `14px` `.ca-sunken-row` tiles separated by `8px` gaps |
| Status lanes | [Kanban](docs/kanban.md) | `24px` white columns holding `16px` sunken task cards |
| Catalogue items or insights | [Item Card](docs/item-card.md) | `24px` white cards with `32px` `.ca-atmos-dot` badges and `34px` pill actions |
| Surface container | [Card](docs/card.md) | `24px` borderless white card; `tone="atmos"` for `28px` cerulean-to-teal hero panel |

### Charts (micro-bars, soft `8px` columns, `130px` gauges)

| Situation | Use | Note |
|---|---|---|
| Single or stacked series over time | [Bar Chart](docs/bar-chart.md) | Thin `4px` micro-bars (`r=1.5`) or `8px`-rounded grouped columns |
| Cumulative trend | [Area Chart](docs/area-chart.md) | Luminous cerulean gradient wash under a `1.5px` stroke |
| Multi-series comparison | [Line Chart](docs/line-chart.md) | Crisp `1.5px` curves, dashed baseline, `12px` `--ca-muted-2` axis ticks |
| Share of a whole | [Donut Chart](docs/donut-chart.md) | Clean ring segments with `8px` dot legend |
| Bars + line or dual units | [Composed Chart](docs/composed-chart.md) | `8px` bars paired with `1.5px` curve and optional right axis |
| Multi-axis profile | [Radar Chart](docs/radar-chart.md) | Soft sky polygon fill on `1px` grid |
| Health ring or throughput gauge | [Radial Chart](docs/radial-chart.md) | `130px` ring or semicircular gauge with `36px / 88px` Outfit Light center readout |
| Inline KPI spark bars | [Sparkline](docs/sparkline.md) | `2px` micro-bar spectrum (`r=1`) matching Cerulean Air KPI cards |
| Regional distribution | [Map](docs/map.md) | `16px` sunken sky grid canvas with `.ca-callout-pill` region pins |

### Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Hero metric with spark bars | [KPI](docs/kpi.md) | `24px` white card, `36px` Outfit Light `.ca-num-md`, `13px` unit suffix, `12px` delta |
| Formatted tabular number | [Number Value](docs/number-value.md) | Outfit Light tabular currency, percent, or compact count |
| Delta indicator | [Trend Chip](docs/trend-chip.md) | Clean `12px` `--ca-up` / `--ca-down` figure or soft status pill |
| Status or metadata tag | [Badge](docs/badge.md) | `26px` `.ca-pill-tag`, `.ca-callout-pill` (`variant="ink"`), or soft status tint pill |
