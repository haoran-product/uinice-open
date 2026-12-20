# Choosing Sage Botanica & Component Guide

## When Sage Botanica fits best

- **Botanical commerce, organic lifestyle, wellness, sustainability, and calm studio dashboards** that want natural warmth and unmistakable structural personality without heavy drop shadows or glossy glassmorphism.
- **Calm operational back-offices and merchant consoles** where low-saturation sage tones reduce screen fatigue while asymmetric leaf-cut hero tiles and `21px` solid status pills keep priority actions immediately scannable.
- **Consumer-facing web and mobile-first applications** that benefit from generous `46px`–`54px` touch targets, `45×45px` squircle icon buttons, and a `28px` top-rounded bottom dock.
- **Dual-theme products** requiring both an airy misty-paper daytime palette (`#edf3ea` / `#f9fbf8`) and a restful deep-canopy dark mode (`#111813` / `#18221b`).

## When to pick a different pack

- **High-density financial terminals or HUD telemetry** where ultra-compact `28px` rows and sharp monospaced chrome are mandatory → choose **Helios HUD** or **Graphite Atelier**.
- **Loud print-poster campaigns or zine layouts** built on `0px` square cuts, hard offset shadows, and bold carmine/cobalt contrast → choose **Riso Press**.
- **Ultra-neutral monochrome enterprise tools** where botanical curves (`41px` leaf swoops, `82px` scoop bays) and sage washes clash with strict corporate guidelines.

---

## Component lookup by scenario

Match your UI problem to the component below, then inspect its generated reference page in `docs/` for exact exports and props.

### Actions & button hierarchy

| Scenario | Component | Sage Botanica notes |
|---|---|---|
| Primary screen CTA or checkout bar | [Button](docs/button.md) | `variant="default"` (`.sb-cta`): solid sage fill, zero shadow; use `size="lg"` (`54px`, `8px` radius) for wide hero actions |
| Supporting or tonal action | [Button](docs/button.md) | `variant="secondary"` (`.sb-leaf-btn` sage wash), `outline` (`--sb-stem` border), `ghost`, or `link` |
| Icon-only toolbar or corner action | [Button](docs/button.md) | `size="icon"` (`45×45px`, `15px` squircle) or `size="icon-xs"` (`30×30px`, `10px` mini-squircle) |
| Floating bulk-selection toolbar | [Action Bar](docs/action-bar.md) | Canopy floating bar with `21px` selection count pill and `30px` squircle dismiss |

### Forms, inputs & selection

| Scenario | Component | Sage Botanica notes |
|---|---|---|
| Text, search, or URL input | [Input](docs/input.md) | `46px` tall, `14px` radius, `1px` `--sb-stem` outline, `16px` horizontal padding; pair with `Label` (`12px` uppercase) |
| Custom dropdown choice | [Select](docs/select.md) | Stem-outlined `46px` trigger opening a `shadow-sb-canopy` floating list with `38px` sage-wash options |
| Native mobile/long-list picker | [Native Select](docs/native-select.md) | Native `<select>` styled to match the `46px` `14px`-radius stem field |
| Choice inside running copy | [Inline Select](docs/inline-select.md) | Compact inline trigger with a sage stem underline |
| Plan or tier picker with metadata | [Radio Cards](docs/radio-cards.md) | Independent `14px` cards with parabolic `.sb-scoop` right-edge price/meta bays |
| Multi-select filter chips or cards | [Checkbox Button Group](docs/checkbox-button-group.md) | Sage-wash active tiles (`button` or `card` layout) |
| Quantity / numeric stepper | [Number Stepper](docs/number-stepper.md) | `46px` stem vessel with `30px` mini-squircle `+`/`-` tiles and Outfit tabular counter |
| File upload drop area | [Drop Zone](docs/drop-zone.md) | Leaf-cut dashed `--sb-stem` vessel with `45px` squircle icon badge |
| Formatted document input | [Rich Text Editor](docs/rich-text-editor.md) | Leaf-cut field with sage-dew toolbar of `30px` mini-squircle formatting toggles |

### Navigation & views

| Scenario | Component | Sage Botanica notes |
|---|---|---|
| Section or category switcher | [Tabs](docs/tabs.md) | Default Sage Botanica stem tabs (`32×2px` flush-left bar under active); `variant="well"` for sage-dew pill well |
| Compact view or range filter | [Segment](docs/segment.md) | `--sb-leaf` trough where the active option flips to solid primary sage |
| Top marketing / app header | [Navbar](docs/navbar.md) | Botanical squircle brand mark and `32×2px` stem-bar active links |
| App navigation rail | [Sidebar](docs/sidebar.md) | Flat `244px` fog-white rail; active links carry `.sb-active-leaf` (`--sb-leaf` wash + `1px` `--sb-scoop` perimeter ring) |
| Multi-page pagination | [Pagination](docs/pagination.md) | `38px` squircle arrows paired with `15×5px` elongated active capsule dots |
| Step-by-step workflow | [Stepper](docs/stepper.md) | Squircle step markers (`30px`) connected by `--sb-vein` stems |

### Overlays & feedback

| Scenario | Component | Sage Botanica notes |
|---|---|---|
| Modal confirmation or short form | [Dialog](docs/dialog.md) | Leaf-cut `.sb-canopy` sheet (`rounded-bl-[41px]`), `30px` mini-squircle close tile |
| Edge drawer or detail inspector | [Sheet](docs/sheet.md) | `28px` rounded-edge drawer (`rounded-t-[28px]` on bottom, echoing `.sb-dock`) |
| Context or action menu | [Dropdown Menu](docs/dropdown-menu.md) / [Context Menu](docs/context-menu.md) | `14px` canopy popup with `38px` `10px`-radius items highlighting in `--sb-leaf` |
| Command palette (`⌘K`) | [Command](docs/command.md) | Leaf-cut search dialog with `46px` stem input and keyboard shortcuts |
| Non-blocking event notification | [Toast](docs/toast.md) | Leaf-cut canopy card with `30px` mini-squircle semantic status icon |
| Inline page notice or danger banner | [Alert](docs/alert.md) | `28px` leaf-cut wash (`--sb-leaf` or `--sb-clay`) with a `1px` full-perimeter semantic border & dot/icon tint |

### Data display, numbers & charts

| Scenario | Component | Sage Botanica notes |
|---|---|---|
| Headline metric card | [KPI](docs/kpi.md) | Standard sage-wash card or `tone="gold"` deep-sage `.sb-canopy-tile` (`41px` leaf cut + `.sb-scoop` bay) |
| Tabular ledger table | [Data Table](docs/data-table.md) / [Data Grid](docs/data-grid.md) | `48px` rows separated by `1px` `--sb-vein` hairlines with `9px`–`11px` uppercase column headers |
| Card-separated list rows | [List View](docs/list-view.md) / [Item Card](docs/item-card.md) | Independent `14px` cards spaced `10px`–`12px` apart; right-edge `.sb-scoop` bays for actions |
| Period bars with active focus | [Bar Chart](docs/bar-chart.md) | `10px` rounded-top bars: `--sb-scoop` resting, `--chart-1` highlighted, dashed `--sb-vein` grid |
| Continuous trends & comparisons | [Line Chart](docs/line-chart.md) / [Area Chart](docs/area-chart.md) / [Composed Chart](docs/composed-chart.md) | Dashed `--sb-vein` grid, `10px` uppercase Outfit ticks, leaf-cut `ChartTooltip` |
| Proportions & multi-axis profiles | [Donut Chart](docs/donut-chart.md) / [Radial Chart](docs/radial-chart.md) / [Radar Chart](docs/radar-chart.md) | `--sb-leaf` tracks/washes with Outfit center figures and rounded-square legend swatches |
| Status tag, rating or delta pill | [Badge](docs/badge.md) / [Trend Chip](docs/trend-chip.md) / [Rating](docs/rating.md) | `21px` `12px`-radius solid botanical pills (`.sb-pill`) and sage-star ratings |

### AI & conversational interfaces

| Scenario | Component | Sage Botanica notes |
|---|---|---|
| Chat thread & message bubbles | [Chat Conversation](docs/chat-conversation.md) / [Chat Message](docs/chat-message.md) | User bubbles in `--sb-leaf` wash; assistant replies in fog-white leaf-cut cards |
| Prompt composer & quick chips | [Prompt Input](docs/prompt-input.md) / [Prompt Suggestion](docs/prompt-suggestion.md) | `24px` leaf-cut stem composer with `38px` squircle send button |
| Agent reasoning & tool calls | [Chain of Thought](docs/chain-of-thought.md) / [Tool Call](docs/tool-call.md) | Flat `14px` botanical disclosure cards with `JetBrains Mono` payloads |
