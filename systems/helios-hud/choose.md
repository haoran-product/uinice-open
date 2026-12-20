# Which component?

Find the situation, use that component, then open its page in `docs/` for props.
Every row comes from the component's own source header.

## Button hierarchy

| Situation | Use | Note |
|---|---|---|
| The single decisive override action on the screen | [Button](docs/button.md) | `default`: double-chamfered gold `.hh-primary`, 36px default / 52px hero CTA. One per region. |
| Secondary and auxiliary instrument keys | [Button](docs/button.md) | `secondary` (`.hh-raised` single-chamfer), `outline` (1.5px frame + `.hh-brackets`), or `ghost` (1.5px gold underline on hover) |
| Abort, purge, or destructive actions | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | Crimson hazard zone (`Alert variant="destructive"` + `Button variant="destructive"` with `.hh-cut-2`) confirmed in a bracketed `Dialog` |

## Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Filter a telemetry stream or switch time range (1M / 5M / 15M) | [Segment](docs/segment.md) | Framed `.hh-track` of sharp 26px cells; active cell fills solid gold. Single choice. |
| Switch the entire channel view below | [Tabs](docs/tabs.md) | 34px mono tabs over a 1.5px rule with 3px sliding gold rail and `[ TAB ]` brackets; `variant="well"` matches Segment |
| Pick one option from a dropdown in a calibration form | [Select](docs/select.md) | 34px `.hh-field` trigger with full gold perimeter focus lock; bracketed overlay popup |
| Mobile forms, long lists, or native HTML selects | [Native Select](docs/native-select.md) | Browser native picker inside a 34px `.hh-field` housing |
| Choice embedded inside a readout sentence | [Inline Select](docs/inline-select.md) | Mono bracketed inline trigger with 1.5px underline and HUD popup menu |
| Single choice where each mode needs specs or description | [Radio Cards](docs/radio-cards.md) | 1.5px sharp instrument rows; selected item locks full gold frame + amber wash |
| Multi-select channel filters or capability flags | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = 34px/38px sharp channel chips; `card` = bracketed tiles locking full gold frame + amber wash |

## Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an override or edit a focused parameter set | [Dialog](docs/dialog.md) | Unclipped `--popover` panel with 1.5px frame, `.hh-brackets`, `.hh-rail-top`, and `shadow-hh-overlay` |
| Inspect a single record or event trace from a ledger | [Sheet](docs/sheet.md) | Edge-docked HUD drawer with `.hh-rail-top`, 1.5px full frame, `.hh-brackets`, and mono header band |
| Name an icon-only console key | [Tooltip](docs/tooltip.md) | Sharp mono uppercase readout with 1.5px primary-rimmed frame, `.hh-brackets`, and hard offset shadow |
| Context actions from a button | [Dropdown Menu](docs/dropdown-menu.md) | Bracketed `--popover` list with full gold perimeter focus lock; destructive item locks crimson |
| Right-click telemetry actions | [Context Menu](docs/context-menu.md) | Matches Dropdown Menu with `//` group headers and hairline dividers |
| Read-only preview on hover | [Hover Card](docs/hover-card.md) | Bracketed telemetry card with `shadow-hh-overlay`; use Dialog for interactive edits |
| Search and dispatch any command | [Command](docs/command.md) | ⌘K tactical command console with `>` prompt slot and 34px mono rows |

## Feedback

| Situation | Use | Note |
|---|---|---|
| Confirm a committed calibration or offer Undo | [Toast](docs/toast.md) | Unclipped `--popover` notice with `.hh-brackets`, 1.5px status-coloured frame, and `shadow-hh-overlay`. Mount `Toaster` once. |
| Persistent warning, system lock, or danger zone | [Alert](docs/alert.md) | 1.5px channel-coloured full frame with `.hh-brackets`, 7px `.hh-dot` beacon, subtle tint, and mono uppercase title |
| Standby viewport with no telemetry data yet | [Empty State](docs/empty-state.md) | `.hh-viewport-frame` + `.hh-hud-grid` + `.hh-scan`, framed icon chip, mono standby message |
| Buffer usage, sync percentage, or load meter | [Progress](docs/progress.md) | 8px-tall segmented LED bar (`.hh-led`, 36×8 cells, 6px gaps) with mono label and tabular readout |

## Lists and containers

| Situation | Use | Note |
|---|---|---|
| Read-only telemetry ledger with full cell control | [Data Table](docs/data-table.md) | 1.5px `.hh-brackets` frame, 34px rows, 1.5px header rule, `mono` and `numeric` column helpers |
| Sortable, selectable, paginated data ledger | [Data Grid](docs/data-grid.md) | Built-in sort headers, `.hh-selected` full gold frame + amber wash selection, and square pagination |
| Hairline-separated list of nodes or feeds | [List View](docs/list-view.md) | 34px+ framed rows with surface-2 hover wash, `.hh-selected` active lock, and right-aligned tabular mono metrics |
| Records grouped across operational stages | [Kanban](docs/kanban.md) | 1.5px `.hh-rail-top` channel columns with `//` headers and sharp `.hh-brackets` cards |
| Discrete nodes, modules, or assets | [Item Card](docs/item-card.md) | 20px-padded 1.5px `.hh-brackets` tiles with `.hh-icon-chip` media slot |
| Framed multi-section instrument panel | [Card](docs/card.md) / [Widget](docs/widget.md) | `Card` (32px or 20px pad, `.hh-brackets`) or `Widget` (`.hh-rail-top` + `//` mono header) |

## Charts

| Situation | Use | Note |
|---|---|---|
| Single metric across buckets, highlight current | [Bar Chart](docs/bar-chart.md) | Sharp 0px-radius bars inside a HUD frame with 1px dashed grid and mono readout header |
| Multi-series telemetry or baseline comparison | [Line Chart](docs/line-chart.md) | HUD frame, dashed `2 4` grid, square data markers, crosshair cursor, `dashed` baseline series |
| Single continuous signal trend | [Area Chart](docs/area-chart.md) | HUD readout frame with live latest value, translucent signal fill, and square active marker |
| Proportions of a whole (up to 5 channels) | [Donut Chart](docs/donut-chart.md) | Angular HUD frame with tabular center readout and square `.hh-dot` legend |
| Bars and lines together, or dual units | [Composed Chart](docs/composed-chart.md) | Sharp bars + signal lines with optional right axis inside a HUD telemetry frame |
| Multi-axis capability or harmonic balance | [Radar Chart](docs/radar-chart.md) | Reticle grid, 1–3 series, square vertices, mono axis labels |
| Target progress or radial gauge | [Radial Chart](docs/radial-chart.md) | `rings` for multi-channel targets, `gauge` for single telemetry meter |
| Compact inline trend inside a KPI or table row | [Sparkline](docs/sparkline.md) | Hairline micro-frame with live square endpoint marker; pass `trend` by good/bad |

## Numbers and marks

| Situation | Use | Note |
|---|---|---|
| Primary metric tile (Relic 270×140 measure) | [KPI](docs/kpi.md) | 10.5px mono label + 7px square `.hh-dot` beacon + 36px display/mono readout + 20px pad; group with `KpiGroup` |
| Formatted telemetry number in tables or copy | [Number Value](docs/number-value.md) | Tabular Azeret Mono with dimmed `.hh-cents` decimals and micro unit suffix |
| Delta indicator only (`Δ +18%`) | [Trend Chip](docs/trend-chip.md) | Sharp mono readout with full channel-coloured hairline frame; pass `invert` for lower-is-better metrics (latency, error rate) |
| Compact operational status | [Badge](docs/badge.md) | 20px `.hh-badge-hex` angled tag or 1px cyan-rimmed `outline` box; always pair status with `dot` and a word |

## AI dispatch & command

| Situation | Use | Note |
|---|---|---|
| Comms log rows (operator vs core) | [Chat Message](docs/chat-message.md) | Hairline-separated telemetry log rows with 7px gold/cyan `.hh-dot` callsign & tint — no rounded bubbles |
| Reasoning or pipeline trace | [Chain of Thought](docs/chain-of-thought.md) | Collapsible step trace with square beacon dots and hairline bus |
| Tool execution payload & output | [Tool Call](docs/tool-call.md) | 34px `// TOOL_NAME` header with bracketed status and obsidian `--hh-code-bg` payload panes |
| Command composer bar | [Prompt Input](docs/prompt-input.md) | 1.5px `.hh-field` housing with `>` prompt slot, mode chips, and `.hh-primary` transmit key |
