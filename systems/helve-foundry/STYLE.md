# Helve Foundry — STYLE.md

UINice Open Design System (MIT) · Modern Flat Swiss Type Foundry Specimen design system (v3). Crisp archival white canvas (`#f8f8f6`), pure white specimen sheets (`#ffffff`) framed by refined `1px` neutral Swiss hairlines (`#e0e0d8` / `#c2c2b8`), stark carbon ink (`#0d0d0d`), and a single restrained cadmium cobalt-yellow focal anchor (`#e5b800`) paired with AAA carbon ink (`#0d0d0d`, 10.6:1). Dark mode switches to a pitch-black type bench (`#0b0b0a` / `#141412`) with bright cadmium yellow (`#f5c816`) and deep carbon text (`#0b0b0a`, 12.4:1 AAA). Flat `2px` micro-cut controls, `4px` architectural specimen sheets, unmistakable five-tier flat button hierarchy, monochrome Swiss data visualizations with `tabular-nums`, upright **Archivo** grotesque display headings, **Inter** UI prose, and **IBM Plex Mono** specimen indices.

You are an AI coding agent. Follow this file top to bottom. **Change only the look. Keep every feature, route, data source, handler and piece of copy exactly as it is.**

```
systems/helve-foundry/
├── README.md                   ← quick start & core rules
├── STYLE.md                    ← this file (complete visual, flat surface & five-tier button spec)
├── choose.md                   ← component selection decision matrix
├── llms.txt                    ← generated index for AI coding agents
├── docs/                       ← generated per-component markdown specs
├── styles/helve/
│   ├── tokens.css              ← light + dark semantic tokens & --ha-* foundry dimensions
│   ├── signature.css           ← flat Swiss foundry primitives (.ha-btn-primary .ha-btn-cadmium .ha-btn-secondary .ha-btn-outline .ha-btn-ghost .ha-btn-destructive .ha-specimen .ha-rule-field .ha-index .ha-meta .ha-tnum …)
│   └── fonts/                  ← Archivo Variable, Inter Variable, IBM Plex Mono (woff2, SIL OFL)
├── components/helve/           ← 81 files, shadcn/ui-compatible exports, built on Base UI
└── templates/                  ← 4 full pages: dashboard · assistant · settings · landing
```

---

## 1 · Install

1. Expects React 18+/19, Tailwind CSS v4, and `@/lib/utils` (`cn()`).
2. Copy `styles/helve/` next to `globals.css` and `components/helve/` into your components directory.
3. Import `./helve/tokens.css` and `./helve/signature.css` right after `@import "tailwindcss";` and map `--font-sans: var(--ha-sans);`, `--font-display: var(--ha-display);`, and `--font-mono: var(--ha-mono);`.
4. Install `@base-ui/react class-variance-authority lucide-react`.
5. Dark mode toggles via `<html class="dark">`.

---

## 2 · Restyle the pages

1. Screenshot before touching (1440×900 and 390×844).
2. Swap `@/components/ui/<x>` imports to `@/components/helve/<x>`.
3. Replace custom cards, stat tiles, tables, inputs, charts, and badges with Helve Foundry components.
4. Apply §3 (Five-Tier Button Hierarchy) and §4 (Modern Flat Swiss Grammar) and compare hierarchy against `templates/`.
5. Screenshot after in the same viewports (light and dark). Never alter copy, routes, handlers, or business data.

---

## 3 · Five-Tier Flat Button Hierarchy & Calibrated Dimensions

Helve Foundry v3 eliminates heavy black outlines, hard offset drop shadows, and thick 2px borders in favor of a flat, razor-sharp five-tier button hierarchy built purely on tonal contrast, crisp `1px` neutral hairlines, typography weight, and disciplined micro-radius (`2px`):

| Tier | Variant | Class | Light Surface & Ink | Dark Surface & Ink | Visual Weight & Usage |
|---|---|---|---|---|---|
| 1 · Primary (Ink Anchor) | `default` | `.ha-btn-primary` | Solid `#0d0d0d` bg · `#ffffff` text · borderless | Solid `#f5f5f0` bg · `#0b0b0a` text · borderless | Primary commitment actions (`Save`, `Create license`, `Buy license`). Crisp tonal step on hover (`#242421` / `#ffffff`) and `0.5px` press. |
| 1b · Focal Brand Anchor | `accent` | `.ha-btn-cadmium` | Solid `#e5b800` bg · `#0d0d0d` ink (10.6:1 AAA) · borderless | Solid `#f5c816` bg · `#0b0b0a` ink (12.4:1 AAA) · borderless | Strict single focal CTA per viewport (`Issue license`, `Explore families`). Never add a black border or drop shadow. |
| 2 · Secondary (Solid Stone) | `secondary` | `.ha-btn-secondary` | Solid `#f0f0ea` bg · `1px` `#dcdcd4` hairline · `#0d0d0d` text | Solid `#1f1f1c` bg · `1px` `#30302b` hairline · `#f5f5f0` text | Companion actions (`Download trial pack`, `Next cut`). Clearly weaker than Primary, clearly firmer than Outline. |
| 3 · Outline (Precision Line) | `outline` | `.ha-btn-outline` | Transparent bg · `1px` `#c2c2b8` hairline · `#0d0d0d` text | Transparent bg · `1px` `#3f3f39` hairline · `#f5f5f0` text | Utility tools, exports, filters (`Export CSV`, `Trial fonts`). Hover introduces subtle `--ha-tray` tint and raises border contrast. |
| 4 · Ghost (Typographic) | `ghost` | `.ha-btn-ghost` | Transparent · borderless · `#555550` text | Transparent · borderless · `#9e9e96` text | Quiet inline controls (`Cancel`, `Reset`, `Sign in`). Reveals a restrained stone field only on hover. |
| 5 · Destructive (Flat Alert) | `destructive` | `.ha-btn-destructive` | Solid `#c81e1e` bg · `#ffffff` text · borderless | Solid `#dc2626` bg · `#ffffff` text · borderless | Irreversible danger actions (`Revoke key`, `Delete`). Completely flat, high-contrast, zero murky shadow. |

### Button States & Size Ladder

- **Interactive states:** `default` → crisp tonal `hover` → `0.5px` vertical `active` press → flat `2px` solid `focus-visible` outline (`outline-2 outline-offset-2 outline-primary`, zero blurred ring) → muted `disabled` (`opacity-40 pointer-events-none`).
- **Size ladder:** `xs` (`28px` / `px-[10px]` / `12px`), `sm` (`34px` / `px-[12px]` / `13px`), `default` (`40px` / `px-[16px]` / `14px`), `lg` (`46px` / `px-[22px]` / `15px`), `icon` (`36×36px`), `icon-xs` (`28px`), `icon-sm` (`34px`), `icon-lg` (`46px`).

### Measured Structural Dimensions

| Dimension | Helve Foundry Value | Token / Utility | Avoid |
|---|---|---|---|
| Control heights | `28px` (xs), `34px` (sm), `36–38px` (inputs/selects), `40px` (default), `46px` (lg CTA) | `--ha-ctl-xs` / `--ha-ctl-sm` / `--ha-ctl-md` / `--ha-ctl-lg` | Bloated or inconsistent heights |
| Structural bars | `58px` top navbar, `48px` foundry header strip, `244px` flush sidebar rail, `42px` ledger rows | `--ha-nav-h`, `--ha-win-h`, `--ha-rail-w`, `--ha-row-h` | Floating detached sidebars |
| Radii scale | `2px` controls, inputs, segments, tags, checkboxes (`--ha-ctl-r`); `4px` cards, sheets & overlays (`--ha-card-r`) | `rounded-(--ha-ctl-r)`, `rounded-(--ha-card-r)` | Soft `12–24px` consumer bubbles or raw jagged chrome |
| Borders & hairlines | `1px` neutral Swiss grid hairline (`--ha-hair`), `1px` interactive control hairline (`--ha-ink-line`) | `border-(--ha-hair)`, `border-(--ha-ink-line)`, `.ha-foundry-rule` | Heavy `2px–3px` black boxes, left vertical accent bars, or `2px` bottom colored stripes |
| Elevation | Flat `shadow-none` on all cards, KPIs, buttons, inputs, and rows; restrained `--ha-float` ONLY on floating overlays | `shadow-none`, `shadow-(--ha-float)` (`.ha-overlay`) | Offset hard shadows (`3px 3px 0`), heavy drop-shadows, frosted glass blur, or glow |
| Typography | Display **Archivo** (`30–72px`, `-0.03em`), UI body **Inter** (`14px`, `1.5` leading), specimen index **IBM Plex Mono** (`11.5px`, `tabular-nums`) | `font-ha-display`, `font-ha-sans`, `font-ha-mono`, `.ha-meta`, `.ha-tnum` | Screaming all-caps tracked pills or bracketed caps tags |
| Icon stroke | Crisp `1.5px` architectural strokes at `14px` / `15px` / `16px` | `[&_svg]:stroke-[1.5]` | Heavy `2.25px` blunt icons |

### Surface, Palette & Anti-Slop Discipline

1. **Surface hierarchy:** Archival page ground `bg-background` (`#f8f8f6` light / `#0b0b0a` dark), pure white specimen cards `bg-card` (`#ffffff` light / `#141412` dark), flat stone secondary surface `bg-(--ha-tray)` (`#f0f0ea` light / `#1f1f1c` dark), and neutral groove `bg-(--ha-well)` (`#e8e8e0` light / `#282824` dark).
2. **Restrained cadmium anchor:** Cadmium cobalt-yellow (`#e5b800` light / `#f5c816` dark) appears strictly at focal anchors (at most one `variant="accent"` CTA per screen, active focus outline, checked control fill, single chart focal series, or focal KPI registration mark). Always pair cadmium fills with deep carbon ink (`#0d0d0d` / `#0b0b0a`, ≥ 10.6:1 AAA).
3. **Pure-card KPI tiles:** All `Kpi` tiles stay on the neutral `--card` surface with `1px` hairline borders and `tabular-nums` alignment. Never paint gaudy solid-fill stat cards or rainbow backgrounds.
4. **Monochrome Swiss data charts:** Charts consume `--chart-1…5` (carbon `#0d0d0d`, focal cadmium `#e5b800`, mid graphite `#555550`, neutral stone `#8c8c84`, light rule `#c8c8be`; inverted cleanly in dark mode). Zero rainbow donuts or multi-hue clutter.
5. **Zero decorative noise:** Zero left vertical accent bars, zero `2px` bottom colored lines, zero colored status dots (`Badge` and `Alert` communicate status purely through clean text color and icons), zero fake window-control dot trios, zero `frosted glass blur`, zero gradients, and zero bracketed all-caps tags.

---

## 4 · Helve Foundry Shape Grammar

Every one of the 81 components implements the modern flat Swiss type specimen grammar directly in its TSX markup and paired `.ha-*` rules:

- **Specimen Sheets (`Card`, `Panel`, `Widget`, `ItemCard`, `HoloCard`):** `.ha-specimen` / `.ha-card-sheet` renders a completely flat `4px`-corner white sheet with a `1px` neutral hairline perimeter (`border-(--ha-hair)`) and zero drop shadow. Optional `.ha-ruler` adds a quiet `5px` horizontal tick strip.
- **Typographic Indices & Two-Tone Display Headings:** `.ha-index` sets clean tabular mono section numerals (`01`, `02`, `03`); `.ha-index-focal` sets a compact `2px` cadmium mark (`HF`, `VF`, `QA`). `.ha-split-head` pairs muted lead phrasing (`data-tone="muted"`) with stark carbon bold **Archivo** display typography.
- **Five-Tier Flat Buttons (`Button`, `PressableFeedback`):** `2px` micro-cut buttons across `xs` / `sm` / `default` / `lg` / `icon*` with `.ha-btn-primary`, `.ha-btn-cadmium`, `.ha-btn-secondary`, `.ha-btn-outline`, `.ha-btn-ghost`, and `.ha-btn-destructive`.
- **Precision Hairline Fields & Editors (`Input`, `Textarea`, `InputGroup`, `Select`, `NativeSelect`, `InlineSelect`, `NumberStepper`, `PromptInput`, `RichTextEditor`, `DropZone`):** Single-line controls use `.ha-rule-field` — `36–38px` tall, `2px` micro-radius, pure card fill, refined `1px` `--ha-ink-line` border stepping cleanly to carbon + flat `2px` cadmium focus outline. Select triggers always display the human-readable option label, never raw code values.
- **Tables, Grids & Ledgers (`Table`, `DataGrid`, `ListView`, `FileTree`, `Timeline`, `Agenda`, `Kanban`):** `42px` row height (`h-(--ha-row-h)`), `1px` hairline row dividers, calm mono column heads above a crisp `1px` hairline, `tabular-nums` right-aligned figures, and subtle `--ha-wash` selection.
- **Navigation & Active States (`Navbar`, `Sidebar`, `AppLayout`, `Tabs`, `Segment`, `ChatList`, `Pagination`, `Breadcrumb`, `Stepper`, `FloatingToc`):**
  - `Navbar` is a `58px` hairline-ruled bar with flat cadmium monogram, `28px` link spacing, crisp `1px` carbon active underline, and clear button hierarchy in `NavbarActions`.
  - `Sidebar` is a flush `244px` rail (`border-r border-(--ha-hair)`) with `36px` rows reversing cleanly to solid carbon ink (`bg-foreground text-background`) with a cadmium icon (`text-primary`) — zero left bar.
  - `Tabs` uses a crisp `1.5px` neutral carbon underline (`default`) or `.ha-index-bar` stone segmented track (`well`).
  - `RadioCards` and `CheckboxButtonGroup` express selection via a clean `1px` carbon perimeter and soft `--ha-wash` paper tint — zero thick top/left bars.
- **Status, Badges & Feedback (`Badge`, `Alert`, `Toast`, `TrendChip`, `Progress`, `Slider`, `Rating`):**
  - `Badge` uses `.ha-pill` (`2px` corner, `h-[22px]`, `px-[8px]`, calm `11.5px` mono, zero colored dots).
  - `Alert` and `Toast` use clean `1px` hairline frames with semantic icon/title typography — zero left vertical stripe, zero top `2px` bar, zero status dots.
  - `Progress` and `Slider` use `5px` flat tracks over subtle `.ha-ruler` tick marks with crisp `16×16px` hairline thumbs.
- **Switches, Checkboxes & Radios (`Switch`, `Checkbox`, `RadioGroup`):** `17×17px` `2px`-cut `Checkbox` (`.ha-checkbox`) filling flat cadmium when checked; `40×22px` flat `Switch` (`.ha-switch-track`); `18×18px` circular `RadioGroupItem`.
- **Charts & Numerals (`BarChart`, `AreaChart`, `LineChart`, `DonutChart`, `ComposedChart`, `RadarChart`, `RadialChart`, `Sparkline`, `ChartTooltip`, `Kpi`, `NumberValue`):** Monochrome carbon-to-stone palette with single cadmium focal highlight, `1px` hairline grid rules, `11.5px` **IBM Plex Mono** ticks, and `.ha-tnum` tabular numerals.
- **Overlays & Menus (`Dialog`, `Sheet`, `DropdownMenu`, `ContextMenu`, `HoverCard`, `Tooltip`, `Command`, `EmojiPicker`):** `.ha-overlay` / `.ha-menu-panel` (`4px` radius, `1px` `--ha-ink-line` border, restrained `--ha-float` shadow), quiet stone hover items (`.ha-menu-item`), and crisp inverted carbon `Tooltip` plates.
- **Markdown & Rich Text (`Markdown`, `RichTextEditor`, `CodeBlock`):** Blockquotes render inside top-and-bottom `1px` hairline trays (never a left border stripe). Code displays in `.ha-code-plate` with **IBM Plex Mono** syntax tokens.

---

## 5 · Tokens & Signature Classes

### CSS Custom Properties (`styles/helve/tokens.css`)

- **Dimensions:** `--ha-ctl-xs` (`28px`), `--ha-ctl-sm` (`34px`), `--ha-ctl-md` (`40px`), `--ha-ctl-lg` (`46px`), `--ha-ctl-xl` (`54px`), `--ha-icon-orb` (`36px`), `--ha-nav-h` (`58px`), `--ha-win-h` (`48px`), `--ha-row-h` (`42px`), `--ha-rail-w` (`244px`), `--ha-ctl-r` (`2px`), `--ha-card-r` (`4px`).
- **Surfaces & hairlines:** `--ha-paper`, `--ha-tray`, `--ha-well`, `--ha-dim`, `--ha-hair`, `--ha-ink-line`, `--ha-wash`, `--ha-wash-hover`, `--ha-wash-ink`.
- **Button tonal ladder:** `--ha-ink-hover`, `--ha-ink-active`, `--ha-cadmium-hover`, `--ha-cadmium-active`, `--ha-sec-border`, `--ha-sec-hover`, `--ha-sec-active`, `--ha-outline-hover`, `--ha-err-fill`, `--ha-err-hover`, `--ha-err-active`.
- **Semantic & control fills:** `--ha-success`, `--ha-ok-bg`, `--ha-warning`, `--ha-warn-bg`, `--ha-err-bg`, `--ha-toggle-track`, `--ha-toggle-knob`.
- **Elevation & motion:** `--ha-float`, `--ha-backdrop`, `--ha-ease`, `--ha-quick` (`110ms`), `--ha-medium` (`180ms`).

### Signature Classes (`styles/helve/signature.css`)

- **Five-tier buttons & controls:** `.ha-btn-primary`, `.ha-btn-cadmium` (`.ha-cadmium`), `.ha-btn-secondary`, `.ha-btn-outline` (`.ha-specimen-btn`), `.ha-btn-ghost`, `.ha-btn-destructive`, `.ha-orb`, `.ha-rule-field`, `.ha-checkbox`, `.ha-switch-track`, `.ha-switch-knob`, `.ha-slider-rail`, `.ha-slider-knob`, `.ha-progress-rail`, `.ha-progress-fill`, `.ha-index-bar`, `.ha-press`, `.ha-pressable`, `.ha-focus`.
- **Surfaces & chrome:** `.ha-specimen`, `.ha-card-sheet`, `.ha-callout-plate`, `.ha-plate`, `.ha-window-bar`, `.ha-strip`, `.ha-specimen-head`, `.ha-foundry-rule`, `.ha-overlay`, `.ha-menu-panel`, `.ha-menu-item`, `.ha-select-option`, `.ha-radio-slip`, `.ha-toast-slip`, `.ha-tooltip-plate`, `.ha-sheet-frame`, `.ha-code-plate`, `.ha-composer`.
- **Data, states & typography:** `.ha-index`, `.ha-index-focal`, `.ha-split-head`, `.ha-active-row`, `.ha-ledger-row`, `.ha-badge-cell`, `.ha-pill`, `.ha-chip`, `.ha-ticker`, `.ha-ruler`, `.ha-grid-cells`, `.ha-meta`, `.ha-display`, `.ha-metric-value`, `.ha-num`, `.ha-tnum`, `.ha-cents`, `.ha-keycap`, `.ha-monogram`, `.ha-unit-tag`, `.ha-ping`, `.ha-shimmer`, `.ha-shimmer-text`.

---

## 6 · Components (81 Files)

Import from `@/components/helve/<file>`. Generated per-component references live in `docs/*.md` and `llms.txt`.

| Category | Component | File | Exports (shadcn-compatible where shadcn has one) |
|---|---|---|---|
| Charts | Bar chart | `bar-chart` | `BarChart` (monochrome Swiss bars with `1px` hairline grid & mono ticks, stacked via `series`) |
| | Area chart | `area-chart` | `AreaChart` (monochrome series, hairline rules, square marker, `.ha-overlay` tooltip) |
| | Line chart | `line-chart` | `LineChart` (multi-series, `dashed` comparison line, keyboard-accessible tooltip) |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` (monochrome ring + cardinal ticks + tabular legend) |
| | Sparkline | `sparkline` | `Sparkline` |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip` (`title`, `rows`, `total`, `footer`), `ChartTooltipKey` |
| | Composed chart | `composed-chart` | `ComposedChart` (`series` of `bar` / `line`, right axis, total, tooltip, keyboard) |
| | Radar chart | `radar-chart` | `RadarChart` (`axes`, 1–3 `series`, `grid="polygon" \| "circle"`, `dots`, tooltip, keyboard) |
| | Radial chart | `radial-chart` | `RadialChart` (`variant="rings" \| "gauge"`, `value`, `caption`, `legend`) |
| Data display | KPI card | `kpi` | `Kpi` (`label`, `value`, `delta`, `trend`, `tone="card" \| "gold"` pure-card focal mark), `KpiGroup` |
| | Data table | `data-table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell` (`mono`, `numeric`), `TableCaption` |
| | Timeline | `timeline` | `Timeline`, `TimelineItem` |
| | Kanban | `kanban` | `Kanban`, `KanbanColumn`, `KanbanCard` |
| | List view | `list-view` | `ListView`, `ListItem` |
| | Empty state | `empty-state` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyState` |
| | File tree | `file-tree` | `FileTree`, `FileTreeFolder`, `FileTreeFile` |
| | Avatar group | `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` |
| | Data grid | `data-grid` | `DataGrid`, types `DataGridColumn`, `DataGridSort` |
| | Action bar | `action-bar` | `ActionBar`, `ActionBarSeparator` |
| | Agenda | `agenda` | `Agenda`, types `AgendaEvent`, `AgendaColor` |
| | Carousel | `carousel` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| | Floating TOC | `floating-toc` | `FloatingToc`, type `TocItem` |
| | Holo card | `holo-card` | `HoloCard` (`maxTilt`, `sheen`) |
| | Hover card | `hover-card` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| | Item card | `item-card` | `ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction` |
| | Map | `map` | `Map`, type `MapMarker` |
| | Widget | `widget` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` |
| AI | Prompt input | `prompt-input` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` |
| | Chat message | `chat-message` | `ChatMessage`, `ChatMessageActions`, `ChatMessageAction` |
| | Tool call | `tool-call` | `ToolCall` (`name`, `status`, `args`, `result`) |
| | Chain of thought | `chain-of-thought` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep` |
| | Code block | `code-block` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment` |
| | Loading shimmer | `text-shimmer` | `TextShimmer`, `Skeleton` |
| | Chat attachment | `chat-attachment` | `ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes` |
| | Chat conversation | `chat-conversation` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` |
| | Chat list | `chat-list` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` |
| | Chat loader | `chat-loader` | `ChatLoader` (`variant="dots" \| "shimmer" \| "steps"`) |
| | Chat sources | `chat-source` | `ChatSources`, `ChatSource` |
| | Markdown | `markdown` | `Markdown` (top/bottom hairline blockquote tray, `CodeBlock` fences, hairline tables) |
| | Prompt suggestions | `prompt-suggestion` | `PromptSuggestions`, `PromptSuggestion` |
| Forms | Button | `button` | `Button`, `buttonVariants` (`default` carbon · `accent` cadmium · `secondary` stone · `outline` 1px hairline · `ghost` · `destructive` · `link`; `xs` `sm` `default` `lg` `icon*`) |
| | Input | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Checkbox | `checkbox` | `Checkbox` |
| | Radio cards | `radio-cards` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` |
| | Switch | `switch` | `Switch` |
| | Slider | `slider` | `Slider` (`label`, `showValue`) |
| | Number stepper | `number-stepper` | `NumberStepper` |
| | Drop zone | `drop-zone` | `DropZone` (`onFiles`, `accept`, `maxSize`) |
| | Cell | `cell` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` |
| | Inline select | `inline-select` | `InlineSelect`, `InlineSelectTrigger` |
| | Native select | `native-select` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` |
| | Rich text editor | `rich-text-editor` | `RichTextEditor` (top/bottom hairline blockquote tray) |
| Navigation | Sidebar | `sidebar` | `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar` |
| | Segment | `segment` | `Segment`, `SegmentItem` |
| | Tabs | `tabs` | `Tabs`, `TabsList` (`default` \| `well`), `TabsTrigger`, `TabsContent` |
| | Stepper | `stepper` | `Stepper`, `StepperItem` |
| | Command palette | `command` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator` |
| | Pagination | `pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| | Breadcrumb | `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| | Navbar | `navbar` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` |
| | App layout | `app-layout` | `AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent` |
| | Context menu | `context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuShortcut`, … |
| Feedback | Badge | `badge` | `Badge` (`default` · `success` · `warning` · `destructive` · `ink` · `outline`; zero status dots) |
| | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` (flat `1px` hairline notice, zero left bar) |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` |
| | Progress | `progress` | `Progress` (`label`, `valueLabel`) |
| | Trend chip | `trend-chip` | `TrendChip` (`value`, `invert`) |
| | Rating | `rating` | `Rating` |
| | Number value | `number-value` | `NumberValue` (`format`, `animate`, `mono`) |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Emoji reaction | `emoji-reaction` | `EmojiReactions`, `EmojiReactionButton`, `EmojiReactionAdd` |
| Overlays | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuShortcut`, … |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerContent` |
| Layout | Card / Panel | `card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` |
| | Kbd | `kbd` | `Kbd`, `KbdGroup` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

### Integration Notes

- `Card` clips overflow so badges or tables remain crisply aligned inside the `4px` hairline frame.
- `Toaster` must be mounted once (root layout) before `toast.add` displays notifications; the settings template mounts its own for standalone use.
- `Alert` defaults to `role="alert"`; pass `role="note"` for static notices.
- `SidebarProvider` wraps the shell whenever `<SidebarTrigger />` is used.

---

## 7 · Templates

`templates/` holds four complete Swiss Type Foundry pages importing exclusively from `@/components/helve/*`:

| Template | Shows | Copy to (example) |
|---|---|---|
| `dashboard/page.tsx` | Helve Foundry Release & Commercial Licensing Workbench: flush `244px` rail, `48px` calibration bar, five-tier header button hierarchy, 4 flat pure-card KPI tiles, live variable-axis specimen preview strip, monochrome licensing revenue area & license mix donut charts, `42px` commercial licenses ledger, CSV export, and Issue License dialog | `app/releases/page.tsx` |
| `assistant/page.tsx` | OpenType & Kerning QA Reviewer: flush `244px` audit thread rail, `48px` hairline header, GPOS/GSUB `inspect_opentype_tables` tool output, `ChainOfThought` proof steps, font master attachments, and `.ha-composer` bottom input | `app/assistant/page.tsx` |
| `settings/page.tsx` | Foundry Packaging & Distribution Settings: flush `244px` rail, numbered `1px` hairline sections (`01`–`04`) for CDN host & domain allowlist, OpenType WOFF2/OTF/OEM output radio cards, unicode-range subsetting switches, signing key revocation danger alert, and confirmation dialog | `app/settings/page.tsx` |
| `landing/page.tsx` | Helve Foundry Flagship Specimen Website: `58px` hairline navbar, high-contrast Swiss display hero with disciplined CTA hierarchy, live interactive Type Specimen Tester (size/weight/tracking sliders + `tnum`/`liga` toggles), typeface catalogue matrix, CLI pull block, 3-tier commercial licensing comparison, and hairline footer | `app/page.tsx` (only if asked) |

Use them as layout references when restyling. Only copy a template in as a new page if the user asks for that page.

---

## 8 · Done Means

- Type-check and lint pass; the dev server renders with zero console errors.
- Every page has a before and after screenshot (1440×900 and 390×844, light and dark) showing modern flat Swiss specimen typography, refined `1px` hairlines, unmistakable five-tier button hierarchy, monochrome data visualizations, and zero left bars or colored status dots.
- `git diff` contains only presentation changes: styles, tokens, classNames, component swaps, and layout wrappers.

Licence: for use in your own and your clients' products. Do not resell or redistribute the pack itself. Fonts are SIL Open Font License (see `styles/helve/fonts/`).
