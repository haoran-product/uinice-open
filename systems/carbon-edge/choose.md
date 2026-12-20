# Choosing Carbon Edge & Which Component

## When to choose Carbon Edge

- **Enterprise consoles, cloud infrastructure, developer platforms, B2B operations, and data-heavy back offices** that demand Swiss-grid precision, crisp 0px geometry, high-contrast scannability, and zero ornamental fluff.
- **Workbenches with complex forms, data tables, and batch workflows** where Carbon's 48px/40px/32px density tiers, bottom-bordered `.ce-field` inputs, `.ce-table-head` header strips, and `.ce-table-batch` IBM Blue selection bars accelerate real work.
- **Technical AI assistants and documentation tools** where IBM Plex Sans + IBM Plex Mono, sharp 3px status rails, and Carbon Gray 100 code blocks keep human copy and machine output unmistakably distinct.
- **Products that need rock-solid light and dark parity**: White + Gray 10 layered tiles in light mode, Carbon Gray 100 + Gray 90 + Gray 80 in dark mode, anchored by the 48px Carbon Gray 100 global header.

## When NOT to choose Carbon Edge

- **Playful consumer apps, soft lifestyle/wellness products, or pastel editorial spaces** that rely on large rounded corners, soft blurs, or warm organic colour washes → pick **Opal Haze** instead.
- **Print-poster cultural or editorial publications** that call for condensed display typography and tactile paper/ink texture → pick **Riso Press** instead.
- **Sci-fi chamfered HUD telemetry consoles** with 45° corner cuts and glowing reticle accents → pick **Helios HUD** instead.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props. Every row comes from the component's own source header.

### Button hierarchy

| Situation | Use | Note |
|---|---|---|
| The single primary action on a screen or modal | [Button](docs/button.md) | `default` (`.ce-primary`): flat IBM Blue `#0f62fe`, 40px height (`lg` 48px, `sm` 32px, `xs` 24px), double-line inset focus |
| Secondary supporting action | [Button](docs/button.md) | `secondary` (`.ce-secondary`): solid Carbon Gray 80 `#393939` with white ink |
| Tertiary outlined action | [Button](docs/button.md) | `outline` (`.ce-tertiary`): transparent with `1px #0f62fe` border, fills blue on hover |
| Quiet inline or toolbar action | [Button](docs/button.md) | `ghost` (`.ce-ghost`) or `link` |
| Destructive confirmation | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | `Alert variant="destructive"` (3px red top bar) + `Button variant="destructive"` inside a 640px split-footer `Dialog` |

### Toggles, fields, and choices

| Situation | Use | Note |
|---|---|---|
| Switch views or filter a table | [Segment](docs/segment.md) | `.ce-switcher`: 1px inverse-ink Content Switcher frame; active option flips solid Carbon ink |
| Switch major page sections | [Tabs](docs/tabs.md) | `.ce-tab-line`: 40px tabs with selected layer highlight and 1px bottom rule; `variant="well"` for contained 2px top-bar tabs |
| Text entry, search, and forms | [Input](docs/input.md) | `.ce-field`: 40px bottom-bordered filled layer field (`px-4`), 2px inset focus/error outline |
| Pick one option from a list | [Select](docs/select.md) | `.ce-field` trigger with `.ce-float` sharp dropdown menu (`shadow-ce-float`) |
| Native picker or long mobile list | [Native Select](docs/native-select.md) | Native `<select>` styled as a 40px `.ce-field` |
| Choice inside running text | [Inline Select](docs/inline-select.md) | Compact inline trigger with 1px bottom border |
| Single choice with spec copy | [Radio Cards](docs/radio-cards.md) | Carbon selectable `.ce-tile` blocks; selected tile gets 2px `#0f62fe` inset frame |
| Multi-select filter or card options | [Checkbox Button Group](docs/checkbox-button-group.md) | Sharp 0px tiles/buttons with Carbon 16px ink checkboxes |
| Binary on/off setting | [Switch](docs/switch.md) | Measured 48×24px (sm 32×16px) Carbon Toggle pill, green on-state |
| Independent boolean check | [Checkbox](docs/checkbox.md) | 16×16px 0px square `.ce-check-box`, solid ink when checked |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm or complete a focused task | [Dialog](docs/dialog.md) | 640px sharp `.ce-float` modal with Carbon 64px split-column `.ce-modal-footer` |
| Inspect a record without leaving context | [Sheet](docs/sheet.md) | Edge-docked 0px Carbon right/left panel with 1px structural border |
| Label an icon-only control | [Tooltip](docs/tooltip.md) | High-contrast inverted `#393939` micro-box (`12px/16px`) |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `.ce-float` 0px menu with 40px/32px rows; destructive item in Carbon Red |
| Right-click menu | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu |
| Quick read-only hover preview | [Hover Card](docs/hover-card.md) | `.ce-float` 0px preview tile |
| Keyboard command palette (⌘K) | [Command](docs/command.md) | `.ce-float` palette with 48px `.ce-field` search header and Blue 10 tinted active row (`.ce-nav-active`) |

### Feedback

| Situation | Use | Note |
|---|---|---|
| Brief non-blocking notification | [Toast](docs/toast.md) | `.ce-notice-hc`: high-contrast `#393939` (inverted in dark) with 3px semantic top bar |
| Persistent inline notice | [Alert](docs/alert.md) | `.ce-notice`: 48px min-height, 3px semantic top bar, 1px tinted border |
| Empty table or blank state | [Empty State](docs/empty-state.md) | `.ce-tile` 0px architectural panel with icon, heading, and primary action |
| Linear task progress | [Progress](docs/progress.md) | 8px/4px 0px sharp bar (`--ce-rule` track, `#0f62fe` fill) |
| Multi-step workflow status | [Stepper](docs/stepper.md) | `.ce-step-rail`: Carbon Progress Indicator with 2px top horizontal rail |

### Lists, tables, and containers

| Situation | Use | Note |
|---|---|---|
| Structured data table | [Data Table](docs/data-table.md) | `.ce-table-head` 48px `#e0e0e0` header strip, 40/48px rows, 1px `#e0e0e0` bottom rules |
| Sortable, selectable, paginated grid | [Data Grid](docs/data-grid.md) | Adds `.ce-table-batch` 48px solid IBM Blue selection bar and Carbon pagination strip |
| Flat contained row list | [List View](docs/list-view.md) | 40px/48px sharp rows separated by 1px rules, no rounded card frame |
| File or hierarchy browser | [File Tree](docs/file-tree.md) | 32px Carbon Tree View rows with Blue 10 tinted selection + 1px perimeter frame (`.ce-tree-active`) |
| Tile container | [Card](docs/card.md) | 0px `.ce-tile` / `.ce-tile-raised` with 16px padding and zero drop shadows |
| Global app navigation | [Navbar](docs/navbar.md) + [Sidebar](docs/sidebar.md) | 48px `.ce-shell-header` (Gray 100) + flush 256px `.ce-shell-nav` (32px rows, Blue 10 active fill) |

### Charts (0px bars, 2px strokes, 12px mono axes)

| Situation | Use | Note |
|---|---|---|
| Metric over time | [Bar Chart](docs/bar-chart.md) / [Area Chart](docs/area-chart.md) | 0px sharp bars or crisp 2px IBM Blue curve over 1px grid rules |
| Multi-series comparison | [Line Chart](docs/line-chart.md) / [Composed Chart](docs/composed-chart.md) | 2px crisp strokes in `--chart-1…5` with square markers |
| Share of a whole | [Donut Chart](docs/donut-chart.md) | Flat ring segments with 12px mono tabular legend |
| Multi-axis or goal gauge | [Radar Chart](docs/radar-chart.md) / [Radial Chart](docs/radial-chart.md) | Sharp hairline rings and Light/Regular tabular center readout |
| Inline metric trend | [Sparkline](docs/sparkline.md) | Crisp 1.5px stroke inside KPI tiles |

### Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Key metric with delta | [KPI](docs/kpi.md) | Neutral `.ce-tile` with 1px structural border; `tone="gold"` applies IBM Blue focal ink to the primary metric value |
| Formatted tabular number | [Number Value](docs/number-value.md) | `.ce-num` tabular figures |
| Status or category tag | [Badge](docs/badge.md) | `.ce-tag`: 0px sharp 24px monospace tag with 1px border and text-only semantic hierarchy (zero status dots) |
