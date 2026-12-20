# Choosing Terracotta Linen & Which Component

## When to choose Terracotta Linen

- **AI workspaces, embedded tool panels, research notebooks, and editorial back-offices** that need calm warm-paper ergonomics, crisp `0.5px` structural rules, and unboxed long-form readability.
- **Editorial desks, research journals, and subscription publishing studios** where `36px` ruled rows, `52px` container headers, `41px` status footers, and flat neutral paper KPI tiles keep high information density calm.
- **Conversation-first products** combining a flush `256px` warm-linen history rail, `12px` parchment user blocks, unboxed editorial assistant prose, `0.5px`-hairline tool-call traces, and a `16px` floating composer.
- **Products needing matched light and dark paper craft**: warm ivory linen (`#faf9f5` / `#f0eee6`) in light mode, warm obsidian charcoal (`#1f1e1d` / `#141413`) in dark mode, unified by matte terracotta clay `#c6613f`.

## When NOT to choose Terracotta Linen

- **High-contrast brutalist print posters or loud spot-ink zines** where thick `2px`/`3px` ink borders and condensed display posters carry the brand → pick **Riso Press** instead.
- **Cool monochrome engineering consoles or clinical slate utilities** where warm ivory linen and earthy terracotta feel too organic → pick **Graphite Atelier** or **Helios HUD** instead.
- **Playful consumer apps built around glass blur, pastel gradients, and oversized pill buttons** → Terracotta Linen intentionally bans drop-shadow cards, glass blur, and gradients.

---

## Which component?

Find the situation, use that component, then open its page in `docs/` for props. Every row comes from the component's own source header.

### Button hierarchy

| Situation | Use | Note |
|---|---|---|
| The single primary action on the screen | [Button](docs/button.md) | `default` (`.tl-clay`): matte terracotta `#c6613f` (dark `#d97757`), AA charcoal ink `#141413`, `36px` tall, `8px` corners, zero shadow. One per screen. |
| Secondary and supporting actions | [Button](docs/button.md) | `secondary` (`.tl-hair-btn`: `0.5px` 30%-ink hairline), `ink` (`.tl-ink-btn`: warm charcoal), `ghost`, `outline`, or `link`. |
| Destructive confirmations | [Alert](docs/alert.md) + [Button](docs/button.md) + [Dialog](docs/dialog.md) | `Alert variant="destructive"` with `Button variant="destructive"` inside a `16px`-radius `Dialog`. |

### Toggles and choices

| Situation | Use | Note |
|---|---|---|
| Filter a table or switch a chart range | [Segment](docs/segment.md) | `34px` linen well (`0.5px` hairline); active option sits flat on `bg-card` with `0.5px` mid-hairline, zero shadow. |
| Switch major sections below | [Tabs](docs/tabs.md) | `0.5px` bottom hairline with a `2px` terracotta active rule; `variant="well"` for a framed strip. |
| Pick one option in a form | [Select](docs/select.md) | `32px` hairline trigger (`8px` radius) opening a `12px` floating menu (`shadow-tl-float`). |
| Long option lists or mobile native picker | [Native Select](docs/native-select.md) | Native `<select>` matched to the `32px` `0.5px`-hairline field geometry. |
| Choice inline inside prose | [Inline Select](docs/inline-select.md) | Inline trigger with subtle bottom hairline and floating `12px` popover. |
| Single choice with price or summary | [Radio Cards](docs/radio-cards.md) | `.tl-frame` cards; selected card washes in `--tl-wash` with terracotta border. |
| Multi-select options or tags | [Checkbox Button Group](docs/checkbox-button-group.md) | `button` = hairline `8px` row; `card` = `.tl-frame` option cards with `20px` `6px`-radius check indicator. |

### Overlays

| Situation | Use | Note |
|---|---|---|
| Confirm an action or short modal form | [Dialog](docs/dialog.md) | `16px`-radius modal (`0.5px` hairline, `shadow-tl-modal`), `52px` ruled header, `24px` body. |
| Inspect a record from a table | [Sheet](docs/sheet.md) | Edge drawer framed in `0.5px` hairline with `shadow-tl-modal`. |
| Label an icon-only button | [Tooltip](docs/tooltip.md) | Flat `6px`-radius inverted charcoal badge (`12px` `1.4` leading), zero shadow. |
| Action menu | [Dropdown Menu](docs/dropdown-menu.md) | `12px`-radius floating popover (`shadow-tl-float`), `32px` `8px`-radius rows. |
| Right-click menu | [Context Menu](docs/context-menu.md) | Same `12px` floating popover and `32px` rows as Dropdown Menu. |
| Read-only hover preview | [Hover Card](docs/hover-card.md) | `12px` floating card (`shadow-tl-float`); use `Dialog` for interactive workflows. |
| Search and jump (`⌘K`) | [Command](docs/command.md) | `16px` modal palette with `44px` hairline search header and `32px` keyboard rows. |

### Feedback & status

| Situation | Use | Note |
|---|---|---|
| Transient confirmation after save | [Toast](docs/toast.md) | `12px`-radius floating card (`shadow-tl-float`) framed in a `0.5px` hairline with `1.5`-stroke semantic status icons. Mount `Toaster` once. |
| Persistent inline notice or danger zone | [Alert](docs/alert.md) | `10px`-radius semantic wash surface framed in a full `0.5px` semantic hairline with optional `1.5`-stroke icon, zero status dots, zero shadow. |
| Blank view or zero-match state | [Empty State](docs/empty-state.md) | Quiet centered `.tl-frame` or open paper block with `1.5`-stroke icon tile and action. |
| Linear completion or quota | [Progress](docs/progress.md) | Measured `3px` stone track (`--tl-stone`) with terracotta fill and tabular readout. |
| Status or category label | [Badge](docs/badge.md) | Measured `6px`-squircle text-only Tag with paired semantic fill, `0.5px` border, and AA ink (zero status dots). |

### Lists, tables and containers

| Situation | Use | Note |
|---|---|---|
| App container or dashboard card | [Card](docs/card.md) | `.tl-frame` (`10px` radius, `0.5px` hairline, zero shadow), `52px` bottom-ruled `CardHeader`, `24px` `CardContent`, `41px` `CardFooter`. |
| Fullscreen work surface | [Card (`Panel`)](docs/card.md) / [App Layout](docs/app-layout.md) | `.tl-page-sheet` (`16px` radius) inside `12px` linen margin beside a flush `256px` `Sidebar`. |
| Ruled data table | [Data Table](docs/data-table.md) | Unfilled header with `0.5px` bottom rule, `36px` rows, tabular monospace numeric cells. |
| Sortable, selectable, paginated grid | [Data Grid](docs/data-grid.md) | `.tl-frame` wrapper, `36px` rows, `20px` checkboxes, `41px` footer bar. |
| Wide divided list rows | [List View](docs/list-view.md) | `.tl-frame` with `0.5px` full-bleed dividers and `24×16px` rows. |
| Status columns | [Kanban](docs/kanban.md) | Warm-linen columns holding flat `.tl-frame` cards with `0.5px` hairlines. |
| Object cards in a grid or list | [Item Card](docs/item-card.md) | `.tl-frame` cards (`20px` padding) or `24×16px` divided list rows. |

### AI & conversation

| Situation | Use | Note |
|---|---|---|
| Prompt composer | [Prompt Input](docs/prompt-input.md) | `.tl-composer` (`16px` radius, `0.5px` hairline, `shadow-tl-composer`) with `32px` terracotta submit button. |
| User and assistant turns | [Chat Message](docs/chat-message.md) | User = `12px` warm-parchment block; assistant = unboxed editorial prose + `28px` action rail. |
| Conversation history rail | [Chat List](docs/chat-list.md) | `32px` `8px`-radius rows; active row gets warm terracotta wash + full `0.5px` hairline and deep terracotta ink. |
| Tool invocation trace | [Tool Call](docs/tool-call.md) | Collapsible `.tl-frame` card with monospace name, `6px` status badge, and linen payload panes. |
| Reasoning steps | [Chain of Thought](docs/chain-of-thought.md) | Collapsible `0.5px` vertical rail with terracotta nodes and shimmering current step. |
| Citations | [Chat Source](docs/chat-source.md) | `6px`-squircle hairline chips and `4px` inline monospace indices with `12px` float preview. |

### Charts (0.5px dashed hairlines, 12px mono axes, 4px bar tops)

| Situation | Use | Note |
|---|---|---|
| Single metric over time, highlight latest | [Bar Chart](docs/bar-chart.md) | `4px` top-radius parchment bars (`0.5px` hairline), active bar in `--chart-1` terracotta. |
| Multiple trends or period comparison | [Line Chart](docs/line-chart.md) | `1.75px` strokes over `0.5px` dashed hairlines, `0.5px` crosshair, `10px` hairline tooltip. |
| One cumulative trend | [Area Chart](docs/area-chart.md) | Single `--chart-1` terracotta stroke over a flat low-opacity warm wash (zero gradient) and `0.5px` top rule. |
| Share of a whole (up to 5) | [Donut Chart](docs/donut-chart.md) | Warm-stone track, tabular monospace center total, `2px`-square editorial legend. |
| Bars + line or dual units | [Composed Chart](docs/composed-chart.md) | Dual-axis `4px` bars + `1.75px` lines with warm terracotta-wash hover column. |
| Multi-axis comparison | [Radar Chart](docs/radar-chart.md) | `0.75px` perimeter, dashed `0.5px` inner rings, `11px` mono axis labels. |
| Goal rings or single gauge | [Radial Chart](docs/radial-chart.md) | `rings` or `gauge` with `0.5px` baseline, monospace readout, and `.tl-meta` caption. |
| Inline spark trend inside a KPI | [Sparkline](docs/sparkline.md) | `32px` tall, `1.5px` stroke over a `0.5px` dashed baseline; pass `trend` by meaning. |
| Hero KPI & formatted figures | [KPI](docs/kpi.md) / [Number Value](docs/number-value.md) | Flat neutral paper `Kpi` (`.tl-frame`, zero solid-colored stat fills); `NumberValue` renders subdued `.tl-cents`. |
