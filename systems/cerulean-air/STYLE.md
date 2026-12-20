# Cerulean Air — STYLE.md

UINice Open Design System (MIT) · **airy sky-mist SaaS & AI workspace** (calibrated sky-mist geometry and capsule controls).
Luminous sky-mist canvas (`#e9f4fc`), borderless `24px` pure white floating cards, `52px` floating white capsule navigation rails with solid ocean-ink active pills, `44px` circular utility orbs vs `32px` `10px`-rounded quiet card squircles, luminous cerulean-to-teal `.ca-atmos` telemetry panels, and weightless Outfit Light / ExtraLight numerals paired with DM Sans prose and DM Mono technical identifiers.

You are an AI coding agent. The user pasted a prompt asking you to restyle their project with this pack.
This file sits in the `uinice` skill at `.claude/skills/uinice/systems/cerulean-air/`. The method is `.claude/skills/uinice/SKILL.md`.
Follow this file top to bottom. **Change only the look. Keep every feature, route, data source, handler and piece of copy exactly as it is.**

```
.claude/skills/uinice/systems/cerulean-air/  ← this design system inside the uinice skill
├── README.md                                ← the look, genre, and the five rules
├── STYLE.md                                 ← this file
├── choose.md · llms.txt · docs/             ← when to choose, situation → component, per-component docs
├── styles/cerulean/
│   ├── tokens.css                           ← sky-mist palette, measured --ca-* sizes, shadows, fonts, light + dark
│   ├── signature.css                        ← Cerulean Air surfaces, capsule rails, orbs, atmos gradients & numerals (.ca-*)
│   └── fonts/                               ← Outfit, DM Sans, DM Mono (variable woff2, SIL OFL)
├── components/cerulean/                     ← 81 files, 85 components (§5), shadcn/ui-compatible, Base UI
└── templates/                               ← 4 airy SaaS & AI pages: dashboard · assistant · settings · landing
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

| From (inside `.claude/skills/uinice/systems/cerulean-air/`) | To |
|---|---|
| `styles/cerulean/` | next to your global stylesheet, e.g. `app/cerulean/` (Next.js) or `src/styles/cerulean/` |
| `components/cerulean/` | your components alias folder, e.g. `components/cerulean/` or `src/components/cerulean/` |

Do **not** overwrite `components/ui/`. Existing shadcn components stay intact and inherit colours through semantic tokens while you migrate pages to `@/components/cerulean/*`.

Commit `.claude/skills/uinice/` with the project and exclude `.claude/**` from ESLint (`globalIgnores([".claude/**"])`) so the reference copy is not double-linted.

### 1.3 Wire up the styles

In the global stylesheet (where `@import "tailwindcss"` lives), add the two pack imports right after your existing imports:

```css
@import "tailwindcss";
@import "tw-animate-css";             /* keep whatever is already here */
@import "shadcn/tailwind.css";
@import "./cerulean/tokens.css";      /* ← add */
@import "./cerulean/signature.css";   /* ← add */
```

- `tokens.css` declares `html:root` and `html.dark`, outranking shadcn's bare `:root` and `.dark` blocks.
- If `@theme inline` overrides `--font-sans` or `--font-mono`, point them at `var(--ca-sans)` and `var(--ca-mono)`.
- Remove any hardcoded font utility class on `<html>`/`<body>` (such as `inter.className`) so **Outfit**, **DM Sans**, and **DM Mono** take effect.

### 1.4 Install dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the project's package manager (`pnpm`, `yarn`, or `bun`) when a lockfile is present. Skip packages already installed.

### 1.5 Dark mode

Dark mode uses the standard `dark` class on `<html>` (`html.dark`), shifting from luminous sky-mist (`#e9f4fc`) and pure white borderless cards (`#ffffff`) to deep ocean-night (`#081624`) and slate-blue floating cards (`#0f2236`) with bright cerulean (`#38bdf8`) highlights. Keep any existing theme toggle; do not add one unless asked.

---

## 2 · Measured, not shadcn

Every radius, height, padding pair, border rule, elevation step, icon stroke, and typographic role in Cerulean Air v2 is measured directly from the **Cerulean Air · SaaS & AI Flows UI Kit · Free Sample** Figma canvas rather than inherited from shadcn/ui defaults. Components preserve the **shadcn interface** (file names, exports, prop names, variant/size keys, `data-slot` attributes, keyboard/ARIA semantics) while replacing every physical measure below.

| Element | Cerulean Air v2 (Cerulean Air spec) | shadcn default it replaces |
|---|---|---|
| Standard card surface | `rounded-[24px]`, **borderless** pure white `bg-card` floating directly on `#e9f4fc` sky-mist canvas (`shadow-none`, `px-[22px] py-[20px]`, internal `gap-[14px]`) | `rounded-xl border shadow-sm py-6 px-6 gap-6` |
| Atmospheric panel (`.ca-atmos`) | `rounded-[28px]` (banner `24px`, `px-[24px] py-[22px]`), luminous cerulean-to-teal linear gradient with white Outfit Light/ExtraLight numerals | no equivalent |
| Sunken inner row (`.ca-sunken-row`) | `rounded-[14px]`, `bg-(--ca-sunken)` (`#eef6fd`), `p-[10px]`, `gap-[10px]` (sources, attachments, notification rows) | bordered sub-card |
| Dialog & command sheet (`.ca-float`) | `rounded-[28px]`, borderless white `bg-popover`, `Elevation/Float` shadow (`0 24px 56px -8px rgb(12 36 56 / 0.18)`), `p-[26px]` | `rounded-lg border shadow-lg p-6` |
| Popover / menu / tooltip | `rounded-[20px]` menus (`p-[6px]`), `rounded-[16px]` tooltips (`px-[14px] py-[10px]`), `Elevation/Float` or `Elevation/Soft` | `rounded-md border shadow-md p-1` |
| Buttons | Full pills (`rounded-full`): `xs 28px` · `sm 34px` · `default 42px` (`px-[18px] text-[14px] font-normal`) · `lg 48px`; primary = solid cerulean (`.ca-primary`), dark nav/action = ocean-ink (`.ca-ink`), secondary = white + 1px `--ca-line-strong` | `h-9 px-4 rounded-md font-medium shadow-xs` |
| Inputs & selects | Full pills (`rounded-full`) `h-[40px] px-[16px]` with `1px` `--ca-line-strong` (or borderless `--ca-sunken` inside overlays); Textarea `rounded-[16px] px-[14px] py-[12px]` | `h-9 px-3 rounded-md border shadow-xs` |
| Two icon-button shapes | **Header chrome orb** (`.ca-orb`): `44×44px` `rounded-full` `border-border bg-card`, 20px icon · **Card-corner squircle** (`.ca-tile-btn`): `32×32px` `rounded-[10px]`, 18px icon | uniform `size-9 rounded-md` |
| Primary nav bar (`.ca-nav-rail`) | `h-[52px] rounded-full bg-card border border-border p-[5px] gap-[4px]`; active item flips solid ocean-ink (`bg-foreground text-background`) | flat link bar or boxed header |
| Secondary selection (`.ca-active-row`) | `rounded-[14px]`, `bg-(--ca-tint)` (`#dff1fc`) + `text-(--ca-tint-ink)` (`#035887`) — sidebar items, list rows, chat rows, menu highlights, radio cards | `bg-accent text-accent-foreground rounded-sm` |
| Grid & section rhythm | `gap-[16px]` between cards on open sky-mist canvas; `gap-[22px]` between page bands; no giant outer card wrapper | `gap-4` / `gap-6` inside boxed shell |
| Display & page headings | Outfit **Light (300)** & **Regular (400)**: `Display/L` `64px / 1.05 / -0.025em` (`.ca-display`), `H1` `44px / 1.1 / -0.02em` (`.ca-h1`), `H2` `30px / 1.2` (`.ca-h2`), `H3` `22px / 1.25` (`.ca-h3`) | bold/semibold `text-2xl` / `text-4xl` |
| Numerals (KPI & hero) | Outfit **ExtraLight (200)** & **Light (300)** `tabular-nums`: `XL 88px` (`.ca-num-xl`), `L 56px` (`.ca-num-lg`), `M 36px` (`.ca-num-md`), `S 24px` (`.ca-num-sm`) | `text-2xl font-bold` |
| Card titles & micro labels | `Title/L` `18px` Outfit Medium (`.ca-title-l`) · `Title/M` `15px` Medium (`.ca-title-m`) · `Micro` `10px` Medium `+6%` uppercase (`.ca-micro`) · `Mono` `11px` / `13px` DM Mono | `text-sm font-semibold` / `text-xs` |
| Icons | `lucide-react`, delicate `strokeWidth={1.35}` (`[&_svg]:stroke-[1.35]`), `16px` in controls, `18px` in squircles, `20px` in orbs | default `strokeWidth={2}` |
| Elevation steps | Flat cards (`shadow-none`) · `Elevation/Soft` (`0 6px 20px rgb(12 36 56 / 0.06)`) · `Elevation/Float` (`0 24px 56px -8px rgb(12 36 56 / 0.18)`) · `Dock` (`backdrop-blur-[24px]`, `0 12px 30px rgb(12 36 56 / 0.14)`) | `shadow-xs` / `shadow-sm` / `shadow-md` |
| Confidence / progress bar | `h-[6px] rounded-[3px] bg-(--ca-well)` (`.ca-confidence-track`) with cerulean fill (or white fill over `.ca-atmos`) | `h-2 rounded-full bg-primary/20` |
| Source citation index dot | `22×22px` solid ocean-ink circle (`.ca-index-dot`) + `11px DM Mono` document name | plain text link |
| Switch & checkbox | `Switch` `46×26px` pill with `20px` white thumb (`--ca-well` off, cerulean on); `Checkbox` `20×20px` `rounded-[7px]` | `Switch` `32×18px`; `Checkbox` `16×16px rounded-[4px]` |
| Focus outline | `1.5px solid var(--ring)` with `2px` offset (`focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring`) | `ring-3 ring-ring/50` |

---

## 3 · The rules

### Colour & atmospheric hierarchy

1. **Open sky-mist canvas + borderless pure white cards.**
   - **Light mode (hero)**: canvas `--background` (`#e9f4fc`), floating white cards `--card` (`#ffffff`), sunken inner rows `--ca-sunken` (`#eef6fd`), tracks/wells `--ca-well` (`#d8ebf8`), ocean-slate ink `--foreground` (`#0c2438`), muted ink `--muted-foreground` (`#48647a`), tertiary ink `--ca-muted-2` (`#6b869b`), primary cerulean `--primary` (`#0277b5` / `--ca-cerulean` `#0284c7`), sky-tint selection `--ca-tint` (`#dff1fc`) + `--ca-tint-ink` (`#035887`), structural hairline `--border` (`#d7e7f4`), control hairline `--ca-line-strong` (`#b8d5eb`).
   - **Dark mode**: ocean-night canvas `--background` (`#081624`), slate cards `--card` (`#0f2236`), sunken rows `--ca-sunken` (`#132a42`), wells `--ca-well` (`#1b3652`), mist ink `--foreground` (`#eef7ff`), luminous cerulean `--primary` (`#38bdf8`), sky-tint `--ca-tint` (`#12314e`) + `--ca-tint-ink` (`#7dd3fc`).
2. **Never hard-code hex/rgb/hsl colours in components or pages.** Always consume semantic or `--ca-*` CSS tokens (`bg-background`, `bg-card`, `bg-popover`, `bg-(--ca-sunken)`, `bg-(--ca-well)`, `bg-(--ca-tint)`, `text-(--ca-tint-ink)`, `text-(--ca-muted-2)`, `var(--chart-1…5)`, `var(--ca-up)`, `var(--ca-warn)`, `var(--ca-down)`).
3. **Reserve `.ca-atmos` and `.ca-atmos-banner` for at most one hero telemetry or AI Answer panel per screen.** Putting the cerulean-to-teal gradient on every card destroys the calm white-on-sky rhythm.
4. **Status always pairs colour with a dot or icon and a word.** Semantic statuses use `--ca-up` / `--ca-up-tint` (emerald), `--ca-warn` / `--ca-warn-tint` (amber), and `--ca-down` / `--ca-down-tint` (coral rust) — never use primary cerulean for errors.

### Actions & navigation grammar

5. **Distinguish primary cerulean, ocean-ink chrome, and quiet secondary pills.**
   - Single primary CTA per screen: `<Button>` (`variant="default"`, cerulean pill).
   - Active top-level nav tab, New analysis button, or floating jump button: `variant="ink"` (`.ca-ink`, solid ocean-ink pill).
   - Secondary actions: `variant="secondary"` (white pill + 1px `--ca-line-strong`), `outline`, or `ghost`.
6. **Two distinct icon-button geometries.** Top-bar utility controls (notifications, search, quick settings) use `size="icon"` (`44px` circular `.ca-orb`). Inside cards, tables, and drawers, quiet secondary icon actions use `size="icon-sm"` (`32px` `10px`-rounded `.ca-tile-btn`).
7. **Capsule navigation + sky-tint list selection.** Top navigation lives in `.ca-nav-rail` (`52px` floating white capsule with ocean-ink active item). Sidebars, chat histories, command palettes, file trees, and selectable list rows highlight into `14px` `--ca-tint` / `--ca-tint-ink`.
8. **Destructive actions stay in a Danger Zone** (`Alert variant="destructive"` + `Dialog` confirmation), never loose red buttons inside ordinary forms.

### Surfaces, typography & charts

9. **Cards never carry outer borders or grey boxes by default.** Pure white `bg-card` at `rounded-[24px]` creates clean figure-ground contrast directly against `#e9f4fc` sky-mist. Only floating popovers, dialogs, and drawers use `Elevation/Float` (`.ca-float`).
10. **Weightless Outfit numerals & headings.** Keep `Outfit` (`font-ca-display`) upright and light (`font-extralight` 200 on 88px hero figures, `font-light` 300 on 24–64px headings and KPI numerals, `font-normal` 400 on 22–30px subheadings, `font-medium` 500 on 15–18px card titles). Never set heavy `font-bold` on large numbers.
11. **DM Sans for body and controls; DM Mono for technical identifiers.** Prose and form values use `DM Sans` (`14px / 1.45`, captions `12–13px`). `DM Mono` (`font-ca-mono`) is reserved for order IDs, file names, source names, code, shortcuts, and Y-axis ticks (`11px` / `13px`).
12. **Charts follow Cerulean Air's two modes.** Standard cards embed charts in calm `16–20px` `--ca-sunken` sky-mist beds with `8px`-rounded columns, `1.75px` curves, circular `124px` halo donuts, and `10px` Micro uppercase axis labels. Inside `.ca-atmos` panels, pass `surface="atmos"` (`BarChart`, `RadialChart`, `AreaChart`, `ComposedChart`, `RadarChart`) or `tone="atmos"` (`Progress`) so arcs, micro-bars, and gauges turn crisp luminous white over translucent white tracks.
13. **Signature classes only from `signature.css`.** Available classes: `.ca-card`, `.ca-atmos`, `.ca-atmos-banner`, `.ca-sunken-row`, `.ca-float`, `.ca-dock`, `.ca-nav-rail`, `.ca-primary`, `.ca-ink`, `.ca-orb`, `.ca-tile-btn`, `.ca-pill-tag`, `.ca-active-row`, `.ca-index-dot`, `.ca-confidence-track`, `.ca-callout-pill`, `.ca-display`, `.ca-h1`, `.ca-h2`, `.ca-h3`, `.ca-title-l`, `.ca-title-m`, `.ca-micro`, `.ca-num-xl`, `.ca-num-lg`, `.ca-num-md`, `.ca-num-sm`, `.ca-press`, `.ca-ping`, `.ca-shimmer`, `.ca-shimmer-text`.

---

## 4 · Restyle workflow

For every existing page in the user's app:
1. Capture a before screenshot (`1280×800` light, and dark if the project toggles dark mode).
2. Swap `@/components/ui/*` imports to `@/components/cerulean/*` (interfaces match shadcn/ui; adjust only callback shapes where a native control moves to Base UI, e.g. `onCheckedChange`).
3. Replace boxed borders, heavy shadows, and generic gray headers with Cerulean Air's open sky-mist canvas (`bg-background`), borderless `24px` white `Card`s, floating `.ca-nav-rail` top navigation, `40px` full-pill inputs, and at most one `.ca-atmos` / `.ca-atmos-banner` highlight panel per view — guided by the closest template in `templates/`.
4. Verify zero hard-coded hex colours, zero unwanted borders on white cards, zero horizontal scroll at `1280px` and `375px`, and capture after screenshots.

Never change routes, business logic, API calls, form validation, accessibility links, or user copy.

---

## 5 · Components (81 files, 85 components)

Import from `@/components/cerulean/<file>`. Detailed prop and shape docs live in `docs/<file>.md` (generated from each component header).

| Category | Component | File | Exports |
|---|---|---|---|
| Charts | Area chart | `area-chart` | `AreaChart` (`surface="default" \| "atmos"`) |
| | Bar chart | `bar-chart` | `BarChart` (`variant="columns" \| "spectrum"`, `surface="default" \| "atmos"`) |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip`, `ChartTooltipKey` |
| | Composed chart | `composed-chart` | `ComposedChart` (`surface="default" \| "atmos"`) |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` |
| | Line chart | `line-chart` | `LineChart`, `chartDomain` |
| | Radar chart | `radar-chart` | `RadarChart` (`surface="default" \| "atmos"`) |
| | Radial chart | `radial-chart` | `RadialChart` (`variant="rings" \| "gauge"`, `surface="default" \| "atmos"`) |
| | Sparkline | `sparkline` | `Sparkline` |
| Data display | Action bar | `action-bar` | `ActionBar`, `ActionBarSeparator` |
| | Agenda | `agenda` | `Agenda`, `AgendaEvent`, `AgendaColor` |
| | Avatar | `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` |
| | Carousel | `carousel` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| | Data grid | `data-grid` | `DataGrid`, `DataGridColumn`, `DataGridSort` |
| | Data table | `data-table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption` |
| | Empty state | `empty-state` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyState` |
| | File tree | `file-tree` | `FileTree`, `FileTreeFolder`, `FileTreeFile` |
| | Floating TOC | `floating-toc` | `FloatingToc`, `TocItem` |
| | Holo card | `holo-card` | `HoloCard` (`tone="default" \| "atmos"`) |
| | Hover card | `hover-card` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| | Item card | `item-card` | `ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction` |
| | Kanban | `kanban` | `Kanban`, `KanbanColumn`, `KanbanCard` |
| | KPI & group | `kpi` | `Kpi`, `KpiGroup` |
| | List view | `list-view` | `ListView`, `ListItem` |
| | Map | `map` | `Map`, `MapMarker` |
| | Timeline | `timeline` | `Timeline`, `TimelineItem` |
| | Widget | `widget` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` |
| AI & Content | Chain of thought | `chain-of-thought` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep` |
| | Chat attachment | `chat-attachment` | `ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes` |
| | Chat conversation | `chat-conversation` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` |
| | Chat list | `chat-list` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` |
| | Chat loader | `chat-loader` | `ChatLoader` |
| | Chat message | `chat-message` | `ChatMessage`, `ChatMessageActions`, `ChatMessageAction` |
| | Chat source | `chat-source` | `ChatSources`, `ChatSource` |
| | Code block | `code-block` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment` |
| | Markdown | `markdown` | `Markdown` |
| | Prompt input | `prompt-input` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` |
| | Prompt suggestion | `prompt-suggestion` | `PromptSuggestions`, `PromptSuggestion` |
| | Text shimmer | `text-shimmer` | `TextShimmer`, `Skeleton` |
| | Tool call | `tool-call` | `ToolCall` |
| Forms | Button | `button` | `Button`, `buttonVariants` (`default` · `ink` · `secondary` · `outline` · `ghost` · `destructive` · `link`; `icon` · `icon-sm`) |
| | Cell | `cell` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` |
| | Checkbox | `checkbox` | `Checkbox` |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` |
| | Drop zone | `drop-zone` | `DropZone`, `DropZoneRejection` |
| | Inline select | `inline-select` | `InlineSelect`, `InlineSelectTrigger` |
| | Input | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` |
| | Native select | `native-select` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` |
| | Number stepper | `number-stepper` | `NumberStepper` |
| | Radio cards | `radio-cards` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` |
| | Rich text editor | `rich-text-editor` | `RichTextEditor` |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Slider | `slider` | `Slider` |
| | Switch | `switch` | `Switch` |
| Navigation | App layout | `app-layout` | `AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent` |
| | Breadcrumb | `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| | Command | `command` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator` |
| | Context menu | `context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuShortcut`, … |
| | Navbar | `navbar` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` |
| | Pagination | `pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| | Segment | `segment` | `Segment`, `SegmentItem` |
| | Sidebar | `sidebar` | `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar` |
| | Stepper | `stepper` | `Stepper`, `StepperItem` |
| | Tabs | `tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants` |
| Feedback | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` |
| | Badge | `badge` | `Badge`, `badgeVariants` |
| | Emoji reaction | `emoji-reaction` | `EmojiReactions`, `EmojiReactionButton`, `EmojiReactionAdd` |
| | Number value | `number-value` | `NumberValue` (`size="xl" \| "lg" \| "md" \| "sm"`) |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Progress | `progress` | `Progress` (`tone="default" \| "atmos" \| "success"`), `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue` |
| | Rating | `rating` | `Rating` |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` |
| | Trend chip | `trend-chip` | `TrendChip` |
| Overlays | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuShortcut`, … |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerContent` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| Layout | Card / Panel | `card` | `Card` (`tone="default" \| "bordered" \| "atmos" \| "sunken"`), `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` |
| | Kbd | `kbd` | `Kbd` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

### Integration notes

- `Toaster` must be mounted once (root layout) before `toast.add` renders anything; `settings/page.tsx` mounts its own so it runs standalone — remove it if your layout already has one.
- `Alert` defaults to `role="alert"`; pass `role="note"` for static notices.
- `SidebarProvider` wraps the app shell whenever you mount `<SidebarTrigger />`.
- `@layer components` signature classes do not take Tailwind state prefixes (`data-pressed:ca-ink` has no effect); write stateful variants with Tailwind utilities instead.

---

## 6 · Templates

`templates/` ships four complete pages built exclusively from `@/components/cerulean/*`, `@/lib/utils`, `react`, and `lucide-react`:

1. **`dashboard/page.tsx` — Orders & Telemetry Workspace**: open sky-mist canvas, floating `52px` `.ca-nav-rail` top bar with `.ca-orb` icons, `44px` Outfit Light heading, 4 borderless `24px` white KPIs, full-height `28px` `.ca-atmos` Real-time Throughput panel (white semicircular gauge + `56px` Outfit Light numeral + white micro-bar spectrum), Revenue area + Plan donut cards, searchable orders table, CSV export, and new-order dialog.
2. **`assistant/page.tsx` — AI Review Workspace**: floating `260px` white `24px` conversation rail with `.ca-ink` New analysis pill, luminous `.ca-atmos-banner` AI Answer summary with confidence `Progress` bar, grounded `Sources` card with `22px` `.ca-index-dot` citations, `ToolCall`, streaming `ChainOfThought`, attachments, and `PromptInput`.
3. **`settings/page.tsx` — Workspace Settings**: floating `260px` white `Sidebar` beside borderless `24px` white section cards, `40px` full-pill fields, `20px` sky-tint `RadioCards`, sunken notification `Switch` rows, Danger zone `Alert` + confirmation `Dialog`, and `Toaster`.
4. **`landing/page.tsx` — Marketing Landing**: open sky-mist canvas, transparent `Navbar` with centered `.ca-nav-rail`, `64px` Outfit Light `.ca-display` hero, customer row, 6-column borderless `24px` bento with `.ca-atmos` live pulse tile, closing `.ca-atmos-banner` CTA, and footer.

---

## 7 · Done means

- Type-check (`npx tsc --noEmit`) and lint pass with zero errors; browser console is clean in both light and dark modes.
- Every primary card sits borderless at `24px` on `#e9f4fc` sky-mist (or `#081624` dark ocean-night), buttons and inputs are full pills, numerals use Outfit Light/ExtraLight, and at most one `.ca-atmos` / `.ca-atmos-banner` panel anchors the view.
- Zero legacy tokens or hard-coded hex values remain, and both `1280×800` desktop and `375px` phone viewports render without horizontal overflow.
