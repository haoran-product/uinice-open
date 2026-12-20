# Cyanotype Plan — STYLE.md

UINice Open Design System (MIT) · **Dark-first flat precision architectural cyanotype blueprint & structural drawing review workbench** (深蓝工程蓝图).
Deep Prussian blueprint navy canvas (`#08172b`) overlaid with an ultra-fine `1px` `28px`/`140px` drafting coordinate grid, flat tonal Prussian artboards (`#0d213d` / `#112a4d`) with `1px` hairlines (`#1a3860` / `#2f5b96`) and subtle four-corner registration ticks (zero card or button drop shadows), crisp drafting-white ink (`#ebf4ff`), high-contrast flat primary actions (`#dff1ff` with `#061529` Prussian ink, 15.1:1 AAA), mid-Prussian secondary controls (`#153159`), and luminous cyanotype cyan (`#38bdf8`) reserved for active focus, grid datum, and monochrome telemetry. Light mode switches cleanly to archival diazo blueprint paper (`#eef5fc` / `#ffffff`) with deep Prussian blue primary actions (`#0b4a8c`, 8.9:1 AAA) and soft diazo secondary fills (`#d7e7f7`). Paired with Space Grotesk display heads, IBM Plex Sans reading copy, and sentence-case `tabular-nums` IBM Plex Mono coordinate readouts.

You are an AI coding agent. The user pasted a prompt asking you to restyle their project with this pack.
This file sits in the `uinice` skill at `.claude/skills/uinice/systems/cyanotype-plan/`. The method is `.claude/skills/uinice/SKILL.md`.
Follow this file top to bottom. **Change only the look. Keep every feature, route, data source, handler and piece of copy exactly as it is.**

```
.claude/skills/uinice/systems/cyanotype-plan/ ← this design system inside the uinice skill
├── README.md                                 ← the look, genre, and the five rules
├── STYLE.md                                  ← this file
├── choose.md · llms.txt · docs/              ← when to choose, situation → component, per-component docs
├── styles/cyanotype/
│   ├── tokens.css                            ← Prussian/diazo palette, measured --hb-* geometry, fonts, light + dark
│   ├── signature.css                         ← drafting grids, artboards, dashed zones, flow controls (.hb-*)
│   └── fonts/                                ← Space Grotesk, IBM Plex Sans, IBM Plex Mono (woff2, SIL OFL)
├── components/cyanotype/                     ← 81 files, 85 components (§5), shadcn/ui-compatible, Base UI
└── templates/                                ← 4 drafting-table pages: dashboard · assistant · settings · landing
```

---

## 1 · Install

Do these once per project.

### 1.1 Check the stack

The pack expects **React 18+/19, Tailwind CSS v4, and a shadcn/ui-style `cn()` helper at `@/lib/utils`**.

- Next.js, Vite, React Router, TanStack Start, and Astro (React islands) all work.
- No Tailwind v4 or shadcn/ui yet → run `npx shadcn@latest init -d` first (creates Tailwind v4 setup, `lib/utils.ts`, and `components.json`).
- Tailwind v3 → tell the user the pack requires Tailwind v4 and ask before upgrading. Never upgrade silently.
- If `@/` resolves elsewhere (`components.json` → `aliases` or `tsconfig.json` → `paths`), mirror that alias and update imports in the copied files.

### 1.2 Copy the files

| From (inside `.claude/skills/uinice/systems/cyanotype-plan/`) | To |
|---|---|
| `styles/cyanotype/` | next to your global stylesheet, e.g. `app/cyanotype/` (Next.js) or `src/styles/cyanotype/` |
| `components/cyanotype/` | your components alias folder, e.g. `components/cyanotype/` or `src/components/cyanotype/` |

Do **not** overwrite `components/ui/`. Existing shadcn components stay intact and inherit colours through semantic tokens while you migrate pages to `@/components/cyanotype/*`.

Commit `.claude/skills/uinice/` with the project and exclude `.claude/**` from ESLint (`globalIgnores([".claude/**"])`) so the reference copy is not double-linted.

### 1.3 Wire up the styles

In the global stylesheet (where `@import "tailwindcss"` lives), add the two pack imports right after your existing imports:

```css
@import "tailwindcss";
@import "tw-animate-css";            /* keep whatever is already here */
@import "shadcn/tailwind.css";
@import "./cyanotype/tokens.css";    /* ← add */
@import "./cyanotype/signature.css"; /* ← add */
```

- `tokens.css` declares `html:root` and `html.dark`, outranking shadcn's bare `:root` and `.dark` blocks.
- If `@theme inline` overrides `--font-sans` or `--font-mono`, point them at `var(--hb-sans)` and `var(--hb-mono)`.
- Remove any hardcoded font utility class on `<html>`/`<body>` (such as `inter.className`) so **Space Grotesk**, **IBM Plex Sans**, and **IBM Plex Mono** take effect.

### 1.4 Install dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the project's package manager (`pnpm`, `yarn`, or `bun`) when a lockfile is present. Skip packages already installed.

### 1.5 Dark mode

Dark mode uses the standard `dark` class on `<html>` (`html.dark`), switching from archival diazo paper (`#eef5fc`) to the hero Prussian cyanotype drafting canvas (`#08172b`). Keep any existing theme toggle; do not add one unless asked.

---

## 2 · Flat Precision Blueprint Geometry & Five-Tier Button Matrix

Every physical measure in Cyanotype Plan v3 is calibrated for a flat architectural & structural drawing review workbench. Components preserve the **shadcn interface** (file names, exports, prop types, variant/size keys, `data-slot` attributes, keyboard/ARIA behaviour) while replacing generic SaaS rounding, drop shadows, and mushy button styling with crisp Prussian drafting geometry.

| Element | Cyanotype Plan v3 (flat architectural) | shadcn default it replaces |
|---|---|---|
| Drafting canvas | `28px` minor coordinate grid (`.hb-grid`) + `140px` (`5×28px`) major grid (`.hb-grid-major`) | flat solid canvas |
| Corner radius scale | `2px` checkbox (`--hb-r-check`), `3px` buttons/inputs/tags (`--hb-r-ctl`), `4px` dashed zones & flow nodes (`--hb-r-node`), `6px` artboards & overlays (`--hb-r-board`) | `--radius` `10px`, `rounded-md` / `rounded-lg` / `rounded-xl` |
| Strokes & hairlines | `1px` structural hairlines (`--hb-hair`) and drafting rules (`--hb-rule`); `1px dashed` schematic zone enclosures (`.hb-zone`, `--hb-dash`); zero `border-left` accent bars | thick borders or inset drop rings |
| Elevation & shadows | **Flat tonal stepping** (`#061223` well → `#08172b` canvas → `#0d213d` sheet → `#112a4d` popover); `--hb-card-lift: none` and zero button shadows; overlays use crisp `1px` `--hb-rule` + restrained `--hb-float` | `shadow-xs` / `shadow-sm` / `shadow-md` / `shadow-lg` |
| Control heights | `xs 24px` (`--hb-h-xs`) · `tag 24px` (`--hb-h-pill`) · `sm 30px` (`--hb-h-sm`) · `icon 34px` (`--hb-h-ind`) · `default 38px` (`--hb-h-ctl`) · `lg 44px` (`--hb-h-lg`) · `nav 60px` / wide `68px` | `h-8` / `h-9` / `h-10` |
| Five-tier buttons | **Primary** `.hb-action` (`#dff1ff`/`#061529` dark, `#0b4a8c`/`#ffffff` light) · **Secondary** `.hb-tool` (`#153159` + hairline / `#d7e7f7`) · **Outline** `.hb-outline` (`1px solid --hb-rule`) · **Ghost** `.hb-ghost` (borderless hover) · **Destructive** `.hb-destructive` (`#b53232` flat vermilion-brick) | flat look-alike secondary/outline or heavy shadowed primary |
| Padding & spacing | `20px` artboard padding (`--hb-pad-node`), `14px` compact zone (`--hb-pad-zone`), `8px` tight gap, `16px` group gap, `20px` block gap, `244px` sidebar rail | `p-4` / `p-6` / `w-64` |
| Type scale | Display `40px/1.05` · Heading `26px/1.1` · Subhead `18px/1.15` · Body `15px/23px` · UI control `13.5px` · Coordinate mono `11px/16px` sentence-case `tabular-nums` (`.hb-coord`) | `text-xs` / `text-sm` / all-caps tracked badges |
| Focus treatment | Crisp `1.5px` solid `outline-ring` (`#38bdf8` dark / `#0b4a8c` light, `2px` offset), zero blurred halo | `focus-visible:ring-3` |
| Icon stroke | `1.5px` stroke width (`[&_svg]:stroke-[1.5]`), `15px` default button icon | `stroke-2` |
| Selection & status | Full-perimeter `1px` cyan border + `.hb-selected` wash; text-led flat tags in tabular mono; **zero left vertical bars, zero colored status dots, zero backdrop blur** | left bars, circular dots, rainbow donuts |

---

## 3 · The rules

### Colour & dual-mode cyanotype optics

1. **Dark mode (hero — Deep Prussian cyanotype blueprint):**
   - Canvas `--background` (`#08172b`) with ultra-fine `28px` grid `--hb-grid-line` (`rgb(56 189 248 / 0.048)`).
   - Artboards `--card` (`#0d213d`), floating overlays `--popover` (`#112a4d`), recessed wells `--hb-well` (`#061223`).
   - Hairlines `--hb-hair` (`#1a3860`), solid rules `--hb-rule` (`#2f5b96`), dashed zone frames `--hb-dash` (`#3c72b5`).
   - Primary button `--primary` (`#dff1ff`) with deep Prussian ink `--primary-foreground` (`#061529`, **15.1:1 AAA**); hover `#f2f9ff`, active `#c8e7fe`.
   - Secondary button `--secondary` (`#153159`) with ice-white ink `--secondary-foreground` (`#e6f2ff`, 11.5:1 AAA) and `1px` `--hb-sec-border` (`#285186`).
   - Active selection `--hb-select` (`#102e54`) with cyan ink `--hb-select-ink` (`#8cd8fd`) and `1px` `--hb-brand` (`#38bdf8`) border.
2. **Light mode (archival diazo blueprint paper):**
   - Canvas `--background` (`#eef5fc`) with `28px` grid `--hb-grid-line` (`rgb(11 74 140 / 0.045)`).
   - Artboards `--card` (`#ffffff`), recessed wells `--hb-well` (`#e1edf8`), hairlines `--hb-hair` (`#bdd4ea`), solid rules `--hb-rule` (`#7da5ce`), dashed zone frames `--hb-dash` (`#4c82b8`).
   - Primary button `--primary` (`#0b4a8c`) with pure white ink (`#ffffff`, **8.9:1 AAA**); Secondary `--secondary` (`#d7e7f7`) with `#0a203b` ink and `#a5c6e5` border.
3. **Datum plate (`.hb-plate`):** Reserve `<Kpi tone="gold">` for at most two lead datum metrics per screen, using recessed Prussian `#061222` overlaid with a subtle `28px` cyan grid and crisp `1px` `#2f5b96` frame (never a gaudy solid-fill neon card).
4. **Restrained semantic states (zero colored status dots):** Success `#0f766e` (dark `#45c49e`), Warning `#9a5b13` (dark `#d9a441`), Destructive `#b42b2b` (dark `#b53232` fill / `#e05a5a` border).
5. **Strict monochrome blueprint charts (zero rainbow rings):** Light `#0b4a8c` → `#1e6cb8` → `#4b94d6` → `#7cb4e4` → `#5e7a99`; Dark `#38bdf8` → `#7dd3fc` → `#2486c2` → `#4c7ba8` → `#294c78`. Gridlines are `1px` dashed `--hb-hair`; axes use sentence-case `11px` tabular IBM Plex Mono.

### Geometry, flat button discipline & anti-slop rules

6. **Artboards, nodes, and dashed zones:**
   - Top-level workspace sheets use `.hb-board` (`6px` radius, `1px` hairline, four-corner `6px` registration ticks, zero drop shadow, optional flat `28px` `.hb-chrome` title block with zero traffic-light dots).
   - Interactive choice tiles, kanban cards, and rows use `.hb-node` (`4px` radius, `1px` hairline, crisp border step on hover).
   - Drop zones, empty states, kanban columns, and blockquotes use `.hb-zone` (`4px` radius, `1px dashed border-(--hb-dash)`).
7. **Zero left vertical accent bars, zero colored status dots, zero blur/glow (strict):** Never use left vertical border bars, narrow left pseudo-elements, 2px colored bottom underlines, circular status dots on chips/badges/headers, pulsing dot animations, frosted glass blur, or neon radial glows anywhere.
8. **Typography:** Space Grotesk (`--hb-display`, upright `600`/`700`, `-0.025em`) for headings and datum numerals; IBM Plex Sans (`--hb-sans`, `15/23px` body, `13.5px` controls) for prose and forms; IBM Plex Mono (`--hb-mono`, `11px` `.hb-coord`, sentence-case, `tabular-nums`) for sheet codes (`Sheet A-204`), elevations (`+18.40m`), scales (`1:50`), and tolerances (`±1.5mm`). Never apply all-caps tracked pill gimmicks or `[SECTION]` / `//` bracket decoration.

---

## 4 · Restyle workflow

1. Screenshot the existing app before touching (1280×800, light and dark).
2. Swap `@/components/ui/<x>` imports to `@/components/cyanotype/<x>`.
3. Replace plain SaaS card grids with `.hb-board` artboards, `.hb-zone` dashed groups, `.hb-plate` lead KPIs, and `.hb-rule` section dividers.
4. Check `templates/` for rhythm (`244px` rail, `20px` padding, `10px`/`16px`/`20px` spacing).
5. Screenshot after in the same viewport. Never alter copy, routes, handlers, or data.

---

## 5 · Components

Import from `@/components/cyanotype/<file>`. Each component's own doc page lives in `docs/<file>.md`.

| Category | Component | File | Exports (shadcn-compatible where shadcn has one) |
|---|---|---|---|
| Charts | Bar chart | `bar-chart` | `BarChart` (`4px` blueprint-radius bars, dashed `0.5px` grid, `10px` mono axes, stacked `series`) |
| | Area chart | `area-chart` | `AreaChart` (`2px` drafting stroke, cyan gradient wash, hollow hover marker, `.hb-overlay` tooltip) |
| | Line chart | `line-chart` | `LineChart` (multi-series `2px` strokes, `dashed` baseline, hollow circle nodes, keyboard navigation) |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` |
| | Sparkline | `sparkline` | `Sparkline` |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip`, `ChartTooltipKey` (`.hb-overlay` coordinate readout card) |
| | Composed chart | `composed-chart` | `ComposedChart` (`bar` + `line`, `axis="right"`, dashed grid, keyboard) |
| | Radar chart | `radar-chart` | `RadarChart` (polygon/circle blueprint web, `0.5px` radial spokes, 1–3 series) |
| | Radial chart | `radial-chart` | `RadialChart` (`rings` / `gauge`, Space Grotesk center figure) |
| Data display | KPI card | `kpi` | `Kpi` (`tone="card" \| "gold"` Prussian `.hb-plate`), `KpiGroup` |
| | Data table | `data-table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` (`0.5px` hairlines, `42px` rows, `.hb-coord` headers) |
| | Timeline | `timeline` | `Timeline`, `TimelineItem` (circular step indicators + dashed `.hb-connector` rail) |
| | Kanban | `kanban` | `Kanban`, `KanbanColumn` (`.hb-zone` dashed lane), `KanbanCard` (`.hb-node`) |
| | List view | `list-view` | `ListView`, `ListItem` (`42px` `.hb-node` rows, `10px` gaps) |
| | Empty state | `empty-state` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyState` (`.hb-zone` dashed enclosure) |
| | File tree | `file-tree` | `FileTree`, `FileTreeFolder`, `FileTreeFile` (`0.5px` neutral tree guide, full-border `.hb-selected`) |
| | Avatar group | `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` (`26/36/48px` circular framed) |
| | Data grid | `data-grid` | `DataGrid`, types `DataGridColumn`, `DataGridSort` (`.hb-board` sticky-header ledger) |
| | Action bar | `action-bar` | `ActionBar`, `ActionBarSeparator` (floating `.hb-overlay` selection toolbar) |
| | Agenda | `agenda` | `Agenda`, types `AgendaEvent`, `AgendaColor` (blueprint schedule with top-ruled event nodes) |
| | Carousel | `carousel` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| | Floating TOC | `floating-toc` | `FloatingToc`, type `TocItem` (`.hb-board` index rail, full-border active pill, no left bar) |
| | Holo card | `holo-card` | `HoloCard` (tilting cyanotype blueprint plate with cyan specular sheen) |
| | Hover card | `hover-card` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` (`.hb-overlay` preview card) |
| | Item card | `item-card` | `ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction` |
| | Map | `map` | `Map`, type `MapMarker` (`.hb-grid` coordinate map with pulsing circular `.hb-indicator` pins) |
| | Widget | `widget` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` |
| AI | Prompt input | `prompt-input` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` |
| | Chat message | `chat-message` | `ChatMessage`, `ChatMessageActions`, `ChatMessageAction` |
| | Tool call | `tool-call` | `ToolCall` (`.hb-node` collapsible trace with `23px` `.hb-key-chip` status) |
| | Chain of thought | `chain-of-thought` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep` |
| | Code block | `code-block` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment` (`.hb-chrome` header + `20px` code body) |
| | Loading shimmer | `text-shimmer` | `TextShimmer`, `Skeleton` |
| | Chat attachment | `chat-attachment` | `ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes` |
| | Chat conversation | `chat-conversation` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` |
| | Chat list | `chat-list` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` |
| | Chat loader | `chat-loader` | `ChatLoader` (`dots` · `shimmer` · `steps`) |
| | Chat sources | `chat-source` | `ChatSources`, `ChatSource` (`.hb-key-chip` citation + `.hb-overlay` hover card) |
| | Markdown | `markdown` | `Markdown` (dashed `.hb-zone` blockquotes — never left bars — plus `0.5px` ruled tables & `CodeBlock`) |
| | Prompt suggestions | `prompt-suggestion` | `PromptSuggestions`, `PromptSuggestion` (`.hb-zone` / `.hb-node` prompt triggers) |
| Forms | Button | `button` | `Button`, `buttonVariants` (five-tier flat: `default` `.hb-action`, `secondary` `.hb-tool`, `outline` `.hb-outline`, `ghost` `.hb-ghost`, `destructive` `.hb-destructive`, `link`; `24/30/38/44px`) |
| | Input | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` (`42px` `.hb-field`, `4px` radius, `1.5px` crisp focus outline) |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Checkbox | `checkbox` | `Checkbox` (`16px`, `2px` radius, `1px` rule) |
| | Radio cards | `radio-cards` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` (`6px` `.hb-node` tiles, full-border selection) |
| | Switch | `switch` | `Switch` (`12×32px` track + `18px` overhanging elevated knob) |
| | Slider | `slider` | `Slider` (`4px` rail, `6px` active range, `20px` knob) |
| | Number stepper | `number-stepper` | `NumberStepper` (`42px` `.hb-field` with `1px` inner rules) |
| | Drop zone | `drop-zone` | `DropZone` (`.hb-zone` dashed drop enclosure with `36px` `.hb-indicator`) |
| | Cell | `cell` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` |
| | Inline select | `inline-select` | `InlineSelect`, `InlineSelectTrigger` |
| | Native select | `native-select` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` |
| | Rich text editor | `rich-text-editor` | `RichTextEditor` (`.hb-board` editor with `36px` tool buttons and `.hb-zone` blockquotes) |
| Navigation | Sidebar | `sidebar` | `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar` (`244px` `.hb-board` rail, full-border `.hb-selected`, zero left bar) |
| | Segment | `segment` | `Segment`, `SegmentItem` (`.hb-tray` recessed well) |
| | Tabs | `tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (`0.5px` rule + `2px` bottom cyan indicator, or `well` `.hb-tray`) |
| | Stepper | `stepper` | `Stepper`, `StepperItem` (`36px` `.hb-indicator` discs + dashed `.hb-connector` rails) |
| | Command palette | `command` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator` |
| | Pagination | `pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| | Breadcrumb | `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| | Navbar | `navbar` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` (`64px`/`74px` height, `25px` side pad, `0.5px` `.hb-rule`) |
| | App layout | `app-layout` | `AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent` |
| | Context menu | `context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuShortcut`, … |
| Feedback | Badge | `badge` | `Badge` (`26px` `.hb-pill`, `30px` radius, `px-[16px]`; `default` · `ink` · `outline` · `success` · `warning` · `destructive`; `dot`) |
| | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` (full `1px` frame + `2px` top channel rule, zero left bar) |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` (`.hb-overlay` + `2px` top channel rule) |
| | Progress | `progress` | `Progress` (`6px` blueprint track with tick scale + mono percentage) |
| | Trend chip | `trend-chip` | `TrendChip` (`23px` `.hb-key-chip` with semantic tone) |
| | Rating | `rating` | `Rating` |
| | Number value | `number-value` | `NumberValue` |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Emoji reaction | `emoji-reaction` | `EmojiReactions`, `EmojiReactionButton`, `EmojiReactionAdd` |
| Overlays | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuShortcut`, … |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerContent` |
| Layout | Card / Panel | `card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` |
| | Kbd | `kbd` | `Kbd` (`23px` `.hb-key-chip` keycap) |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

`Toaster` must be mounted once (root layout) before `toast.add` displays anything; the settings template mounts its own so it runs standalone — drop that one if your layout already mounts a `Toaster`. `Alert` uses `role="alert"` by default; pass `role="note"` for static notices. `SidebarProvider` wraps the app shell whenever you render `SidebarTrigger`.

---

## 6 · Templates

`templates/` holds four complete drafting-table pages importing only from `@/components/cyanotype/*`.

| Template | Shows | Copy to (example) |
|---|---|---|
| `dashboard/page.tsx` | `244px` `.hb-board` sidebar + flat `.hb-board` workspace with `.hb-chrome` title block (`Sheet A-204 · Structural Drawing Control`), five-tier flat button toolbar (`Issue Rev 05`, `Export DWG`, `Compare Rev`, `Reset view`, `Void hold`), restrained clearance datum KPI plates, monochrome revision area + discipline donut boards, `1px`-ruled searchable sheet register, new-sheet & void dialogs | `app/sheets/page.tsx` |
| `assistant/page.tsx` | Code compliance & drawing diff AI workbench: `244px` review thread rail, flat `.hb-board` sheet with `.hb-chrome` bar, `diff_drawing_rev` tool trace, dashed IBC 1011 chain-of-thought verification, DWG/PDF attachments, `.hb-board` composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Studio drawing standards: `244px` rail, flat `.hb-board` specification sections with `1px` `.hb-rule` headers, `38px` `.hb-field` inputs, `.hb-node` ISO A1/A0/ARCH D radio cards, tolerance QA switches, full-perimeter destructive archive alert & confirm dialog | `app/settings/page.tsx` |
| `landing/page.tsx` | Blueprint control product sheet on `.hb-board`: opaque `68px` `.hb-rule` navbar, `.hb-grid-major` hero with Space Grotesk display type and flat Primary + Outline CTAs, partner studio strip, 6-column workbench bento, ruled colophon footer | `app/page.tsx` (only if the user asks) |

Use templates as layout references when restyling. Copy one in as a new page only when the user asks for that page.

---

## 7 · Done means

- Type-check and lint pass; the dev server shows zero console errors.
- Every page has a before and after screenshot (light and dark). Show them to the user in pairs.
- `git diff` contains only presentation changes: styles, classNames, component swaps, layout wrappers. Zero left vertical accent bars anywhere.

Licence: for use in your own and your clients' products. Do not resell or redistribute the pack itself. Fonts are SIL Open Font License (see `styles/cyanotype/fonts/`).
