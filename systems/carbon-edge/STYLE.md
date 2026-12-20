# Carbon Edge — STYLE.md

UINice Open Design System (MIT) 12 · **Swiss-industrial IBM Blue precision** (锐蓝钢尺).
Built from measured geometry built on a strict steel-rule industrial grid specification rather than shadcn/ui defaults: razor-sharp `0px` architectural rectangles, stepped neutral layers (White / Gray 10 `#f4f4f4` in light; Gray 100 `#161616` / Gray 90 `#262626` / Gray 80 `#393939` in dark), bottom-bordered filled fields (`.ce-field`), a 48px Carbon Gray 100 global header (`.ce-shell-header`), a flush 256px left navigation panel with Blue 10 tinted active blocks and 1px perimeter frames (`.ce-nav-active`), solid Gray 80 secondary buttons (`.ce-secondary`), 64px split-column modal footers (`.ce-modal-footer`), and IBM Plex Sans paired with IBM Plex Mono.

You are an AI coding agent restyling a project with Carbon Edge.
This document lives inside the `uinice` skill at `.claude/skills/uinice/systems/carbon-edge/`. The shared method is `.claude/skills/uinice/SKILL.md`.
Follow this specification top to bottom. **Change presentation only. Preserve every feature, route, API call, state hook, handler, validation rule, and piece of copy verbatim.**

```
.claude/skills/uinice/systems/carbon-edge/   ← this design system inside the uinice skill
├── README.md                                ← overview, genre, five non-negotiable rules
├── STYLE.md                                 ← this file
├── choose.md · llms.txt · docs/             ← selection guide, component index, generated prop pages
├── styles/carbon/
│   ├── tokens.css                           ← Carbon v11 layered neutrals, measured --ce-* sizes, fonts, light + dark
│   ├── signature.css                        ← Carbon surfaces, fields, rails, notices, overlays (.ce-*)
│   └── fonts/                               ← IBM Plex Sans (variable) + IBM Plex Mono (400/500/600) woff2, SIL OFL
├── components/carbon/                       ← 81 files, 85 components (§5), shadcn/ui-compatible, Base UI
└── templates/                               ← 4 complete Carbon Shell pages: dashboard · assistant · settings · landing
```

---

## 1 · Install

Run these setup steps once per repository.

### 1.1 Verify the stack

Carbon Edge requires **React 18+/19, Tailwind CSS v4, and a shadcn-compatible `cn()` utility at `@/lib/utils`**.

- Works with Next.js, Vite, React Router, TanStack Start, and Astro (React islands).
- If Tailwind v4 or `lib/utils.ts` is missing, initialize first with `npx shadcn@latest init -d`.
- If the repository runs Tailwind v3, inform the user that Tailwind v4 is required and wait for approval before upgrading.
- If `@/` maps to a custom path in `tsconfig.json` or `components.json`, mirror that alias in copied files.

### 1.2 Copy pack files

| Source (inside `.claude/skills/uinice/systems/carbon-edge/`) | Destination |
|---|---|
| `styles/carbon/` | beside your global stylesheet, e.g. `app/carbon/` or `src/styles/carbon/` |
| `components/carbon/` | your components folder, e.g. `components/carbon/` or `src/components/carbon/` |

Keep existing `components/ui/` intact while migrating pages to `@/components/carbon/*`. Exclude `.claude/**` from ESLint/formatter targets so reference files are not linted twice.

### 1.3 Import stylesheets

In the global CSS file where `@import "tailwindcss"` resides, append the two Carbon Edge imports immediately after existing imports:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "./carbon/tokens.css";
@import "./carbon/signature.css";
```

- `tokens.css` targets `html:root` and `html.dark`, outranking bare `:root` and `.dark` declarations regardless of CSS order.
- Point any custom `--font-sans` or `--font-mono` overrides at `var(--ce-sans)` and `var(--ce-mono)`.
- Remove hardcoded font utility classes on `<html>` or `<body>` so bundled IBM Plex Sans and IBM Plex Mono apply everywhere.

### 1.4 Dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the workspace's lockfile package manager (`pnpm`, `yarn`, or `bun`) when present.

### 1.5 Dark mode

Dark mode follows the standard `.dark` class on `<html>` (`html.dark`), stepping from White / Gray 10 layering into Carbon Gray 100 (`#161616`) / Gray 90 (`#262626`) / Gray 80 (`#393939`) while keeping the 48px Gray 100 global header anchored across both modes. Keep existing theme toggles unchanged unless asked.

---

## 2 · Measured, not shadcn

Every height, padding step, border thickness, radius exception, shadow, and type pair below was calibrated to Carbon Edge's strict steel-rule industrial grid specification (`canvas.fig`, 187,756 decoded nodes). Components preserve **only the shadcn interface** (filenames, exported symbols, prop shapes, variant/size keys, `data-slot` attributes, keyboard/ARIA semantics) and replace every default shadcn physical measure.

| Property | Carbon Edge v2 (measured from `.fig`) | shadcn default replaced |
|---|---|---|
| Corner radius | `rounded-none` (`0px`) on all tiles, buttons, inputs, tags, tables, tabs, switchers, dialogs, menus, checkboxes, progress bars (`128,947` zero-radius nodes). `rounded-full` strictly on Toggles (`48×24` / `32×16`), Radios, and Avatars (zero status dots) | `rounded-md`, `rounded-lg`, `rounded-xl` |
| Control heights | `xs 24px` (`h-(--ce-ctl-xs)`) · `sm 32px` (`h-(--ce-ctl-sm)`) · `default 40px` (`h-(--ce-ctl-md)`) · `lg 48px` (`h-(--ce-ctl-lg)`) · `xl 64px` (`h-(--ce-ctl-xl)`). Icon buttons match square dimensions | `h-8` (32), `h-9` (36), `h-10` (40) |
| Input geometry | Bottom-bordered layer field `.ce-field`: `bg-(--ce-field)` (`#f4f4f4` / `#262626`) + `border-b border-(--ce-field-line)` (`#8d8d8d`), `px-4` (`16px`), heights `32 / 40 / 48px` | 4-sided 1px rounded box, `h-9 px-3` |
| Focus treatment | Crisp `2px` solid inset outline `.ce-focus` (`outline-2 -outline-offset-2 outline-(--ce-focus)`). Solid buttons add a `1px` inner inverse frame. Invalid fields use `2px` solid `--ce-danger` inset outline | `focus-visible:ring-3 ring-ring/25` |
| Stroke weights | `1px` structural dividers and active perimeter frames (`21,482` nodes); `2px` focus frames, line tabs, and stepper top rails (`3,829` nodes); `3px` shell header bottom bar, featured tile top bar, and notification top stripe (`524` nodes). Never draw vertical left accent bars | Uniform `1px border-border` |
| Elevation & shadows | `shadow-none` on all tiles, cards, tables, buttons, and inputs. Floating overlays (Popover, Dropdown, Menu, Toast, Dialog) use the measured Carbon shadow `shadow-ce-float` (`0 2px 6px 0 rgb(0 0 0 / 0.30)`, `3,103` nodes) | `shadow-xs`, `shadow-sm`, `shadow-md` |
| Spacing & padding | Carbon 2x grid: `4 / 8 / 16 / 24 / 32px` (`gap-2` `19,606` nodes, `gap-4` `5,459` nodes, `p-4` `4,313` nodes). Control vertical padding `7px` (sm), `11px` (md), `15px` (lg); modal split buttons `gap-px` | `gap-1.5`, `px-3`, `p-6` |
| Table density | `48px` `#e0e0e0` / `#393939` header band (`.ce-table-head`), `48px` / `40px` / `32px` data rows with `1px` bottom rule, `48px` solid `#0f62fe` batch selection bar (`.ce-table-batch`) | Unfilled header, `h-10` rows |
| UI Shell | `48px` global Gray 100 header (`.ce-shell-header`) with `3px` bottom blue active rail; flush `256px` left panel (`.ce-shell-nav`) with `32px` links and Blue 10 tinted active block + `1px` perimeter frame (`.ce-nav-active`) | Floating 236px sidebar + padded shell |
| Type ramp | `12px/16px tracking-[0.32px]` (`label-01`, `code-01`); `14px/18px tracking-[0.16px]` (`body-compact-01`); `14px/20px tracking-[0.16px]` (`body-01`); `16px/22px` (`heading-02`); `20px/28px` (`heading-03`); `28px/36px` (`heading-04`); `32px/40px` (`heading-05`); `42px/50px` (`heading-06`); `54px/64px font-light` (`expressive-07`) | `text-xs`, `text-sm`, `tracking-tight` |
| Font weights | `font-normal` (400) for body, controls, and standard headings; `font-semibold` (600) for compact titles, table heads, and active nav; `font-light` (300) for expressive hero display. Avoid `font-medium` (500) and `font-bold` (700) | `font-medium`, `font-bold` |
| Icon stroke | `lucide-react` at `16px` (`14px` compact, `20px` large), `[&_svg]:stroke-[1.5]` (not defined in `.fig`, standardized per STYLE.md) | `stroke-2` |
| Motion | Productive easing `ease-ce` (`cubic-bezier(0.2, 0, 0.38, 0.9)`), `70ms` / `110ms` / `150ms`, zero spring bounce or scale overshoot | `200ms` ease + scale |

---

## 3 · Design Rules

### Colour & Layering

1. **Stepped neutral architecture.** Never paint floating white cards with blurred shadows over a grey background. In light mode, base canvas is `#ffffff` (`bg-background`), layer-01 tiles and fields are Gray 10 `#f4f4f4` (`bg-(--ce-layer-01)` / `bg-(--ce-field)`), raised layer-02 panels are `#ffffff` (`bg-(--ce-layer-02)`) with `1px` `#e0e0e0` structural rules (`border-(--ce-rule)`), hover shifts to `#e8e8e8`, and selected surfaces shift to `#e0e0e0`. In dark mode, canvas is Gray 100 `#161616`, layer-01 is Gray 90 `#262626`, layer-02 is Gray 80 `#393939`, and rules are `#393939` / `#525252`.
2. **IBM Blue (`#0f62fe` light / `#4589ff` dark) marks primary action, focus, and focal readouts.** Reserve `.ce-primary` for one primary action per screen region. Use `--ce-brand` for 2px focus frames, 3px header bottom bars, 3px notice top bars, 2px stepper rails, tinted selection frames (`.ce-nav-active`), primary chart series (`--chart-1`), and progress fills.
3. **Carbon Gray 80 (`#393939` / `#6f6f6f` dark) is the secondary action voice.** `<Button variant="secondary">` renders solid `.ce-secondary` with crisp white text—never a white bordered button. Outlined tertiary actions use `<Button variant="outline">` (`.ce-tertiary`, `1px` IBM Blue border).
4. **Semantic channels pair colour with geometry, never status dots.** Errors use Carbon Red 60 (`#da1e28` / `#fa4d56` dark), success uses Carbon Green 60 (`#198038` / `#42be65`), warnings use Carbon Yellow/Ochre (`#f1c21b` bar / `#8e6a00` ink), and info uses IBM Blue (`#0043ce` / `#4589ff`). Notices stay on calm neutral surfaces with a `3px` top accent bar (`.ce-notice`) and `1px` structural border; status tags use crisp text-only labels with zero coloured dots.
5. **Zero hardcoded colours.** Every component reads CSS custom properties from `tokens.css` so light and dark themes remain balanced and WCAG AA+ legible.

### Actions & Selection

6. **Carbon button geometry.** Controls default to `40px` (`h-(--ce-ctl-md)`), with `24px` (`xs`), `32px` (`sm`), and `48px` (`lg`). Use `px-4` (`16px`) padding, `0px` corners, and Carbon's double-line inset focus on solid buttons.
7. **Content Switcher replaces rounded pills.** Use `Segment` (`.ce-switcher`, `1px` inverse-ink frame) for filters and view toggles; the active item flips solid `bg-foreground text-background`.
8. **Active selection without left vertical bars or 2px coloured bottom rules.** Never place coloured vertical accent bars on the left edge of sidebar items, tree nodes, cards, alerts, blockquotes, lists, or timelines (`border-left`, `border-inline-start`, left `inset` shadows, or left pseudo-element strips are forbidden). Instead, Sidebar links, Tree View nodes, and list rows use `.ce-nav-active` / `.ce-tree-active` (Blue 10 `--ce-brand-tint` fill + `1px` perimeter frame + SemiBold `--ce-brand-text` ink & `--ce-brand` icon); Line Tabs use selected surface fill + `1px` ink rule (`.ce-tab-line`); Contained Tabs and Alerts use top bars (`.ce-tab-contained`, `.ce-notice`).
9. **Destructive workflows.** Place irreversible actions inside a red top-bar `Alert variant="destructive"` with `Button variant="destructive"`, confirmed in a 640px `Dialog` whose `.ce-modal-footer` splits Cancel (`.ce-secondary`) and Confirm (`.ce-danger`) full-bleed at `64px` height.

### Surfaces, Shell & Overlays

10. **Carbon UI Shell layout.** Anchor applications with a `48px` Gray 100 top bar (`.ce-shell-header`) and a flush `256px` left panel (`.ce-shell-nav`) separated by `1px` borders—no outer `p-2 gap-2` floating panel margins.
11. **Flat neutral tiles with restrained IBM Blue text emphasis.** Use `.ce-tile` (`bg-(--ce-layer-01)`) or `.ce-tile-raised` (`bg-(--ce-layer-02) border border-(--ce-rule)`) with `p-4` (`16px`) padding. Never paint full-bleed tinted KPI hero blocks; focal metrics stay on neutral `.ce-tile` surfaces and use `--ce-brand-text` on the lead number.
12. **Floating overlays only cast shadow.** Dialogs, popovers, dropdowns, context menus, command palettes, hover cards, and toasts apply `.ce-float` or `.ce-notice-hc` with `shadow-ce-float` (`0 2px 6px 0 rgb(0 0 0 / 0.30)`). Code blocks always sit on Carbon Gray 100 (`#161616`).

### Typography & Data Viz

13. **Exact IBM Plex roles.** Body and controls run `14px/18px` or `14px/20px` Regular (`tracking-[0.16px]`). Labels, captions, helper text, and badges run `12px/16px` (`tracking-[0.32px]`). Compact titles and table headers use `font-semibold`. Large KPI figures and hero titles step into `font-light` (`32px/40px`, `42px/50px`, `54px/64px`, `tracking-normal`).
14. **Monospace metadata.** Settlement batch IDs, timestamps, keyboard shortcuts, chart axis ticks, and code snippets use `.ce-meta` (`IBM Plex Mono`, `12px/16px`, `tracking-[0.32px]`) and `.ce-num` (`tabular-nums`).
15. **Charts follow monochrome Swiss drafting rules.** Rectangular `0px` bars, `2px` crisp trend lines, `1px` `--ce-rule` horizontal grid hairlines, `12px` mono axes, `.ce-float` tooltips with a `2px` top blue bar, and a strictly monochrome `--chart-1…5` palette stepping from IBM Blue (`#0f62fe` / `#4589ff`) through Carbon Graphite grays (`#161616` / `#525252` / `#8d8d8d` / `#c6c6c6`).

---

## 4 · Restyle Workflow

For every route in the target project:
1. Capture before screenshots (`1280×800`, light and dark if supported).
2. Swap `@/components/ui/*` imports to `@/components/carbon/*`.
3. Replace rounded cards, 4-sided inputs, and floating sidebars with Carbon Shell layout, `.ce-tile`, `.ce-field`, `.ce-switcher`, `.ce-table-head`, and `.ce-modal-footer`, referencing `templates/`.
4. Verify zero hardcoded hex colours, zero `rounded-md`/`rounded-lg` leftovers, zero blurred `ring-3` focus halos, and zero horizontal overflow at `1280px` and `390px`.
5. Capture after screenshots and verify before/after parity.

---

## 5 · Components (81 files, 85 components)

Import from `@/components/carbon/<file>`. Detailed per-component API summaries live in `docs/<file>.md` (generated via `tools/pack-skill/gen.py`).

| Category | Component | File | Exports |
|---|---|---|---|
| Charts | Area chart | `area-chart` | `AreaChart` |
| | Bar chart | `bar-chart` | `BarChart` |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip`, `ChartTooltipKey` |
| | Composed chart | `composed-chart` | `ComposedChart` |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` |
| | Line chart | `line-chart` | `LineChart` |
| | Radar chart | `radar-chart` | `RadarChart` |
| | Radial chart | `radial-chart` | `RadialChart` |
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
| | Holo card | `holo-card` | `HoloCard` |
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
| Forms | Button | `button` | `Button`, `buttonVariants` |
| | Checkbox | `checkbox` | `Checkbox` |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` |
| | Drop zone | `drop-zone` | `DropZone` |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerTrigger`, `EmojiPickerContent`, `EmojiPickerSearch`, `EmojiPickerList`, `EmojiPickerFooter` |
| | Emoji reaction | `emoji-reaction` | `EmojiReaction`, `EmojiReactionGroup` |
| | Inline select | `inline-select` | `InlineSelect`, `InlineSelectTrigger`, `InlineSelectContent`, `InlineSelectItem` |
| | Input & fields | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` |
| | Native select | `native-select` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` |
| | Number stepper | `number-stepper` | `NumberStepper` |
| | Number value | `number-value` | `NumberValue`, `formatNumberValue` |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Radio cards | `radio-cards` | `RadioCards`, `RadioCardItem` |
| | Rating | `rating` | `Rating` |
| | Rich text editor | `rich-text-editor` | `RichTextEditor`, `RichTextToolbar`, `RichTextToolbarButton`, `RichTextToolbarSeparator`, `RichTextContent` |
| | Segment | `segment` | `Segment`, `SegmentItem` |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Slider | `slider` | `Slider` |
| | Switch | `switch` | `Switch` |
| Navigation | Breadcrumb | `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| | Command | `command` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandSeparator`, `CommandShortcut` |
| | Navbar | `navbar` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` |
| | Pagination | `pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| | Sidebar | `sidebar` | `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `SidebarTrigger`, `useSidebar` |
| | Stepper | `stepper` | `Stepper`, `StepperItem` |
| | Tabs | `tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` |
| Feedback | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` |
| | Badge | `badge` | `Badge`, `badgeVariants` |
| | Kbd | `kbd` | `Kbd` |
| | Progress | `progress` | `Progress` |
| | Toast | `toast` | `Toaster`, `toast` |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| | Trend chip | `trend-chip` | `TrendChip` |
| Overlays | Context menu | `context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuSeparator`, `ContextMenuLabel`, `ContextMenuShortcut` |
| | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`, `DropdownMenuLabel`, `DropdownMenuShortcut` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetFooter`, `SheetClose` |
| Layout | App layout | `app-layout` | `AppLayout`, `AppLayoutHeader`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutFooter` |
| | Card & Panel | `card` | `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`, `Panel` |
| | Cell | `cell` | `Cell`, `CellGroup`, `CellRow`, `CellLeading`, `CellContent`, `CellTitle`, `CellDescription`, `CellTrailing`, `CellAction` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

---

## 6 · Templates & Done Criteria

`templates/` provides four full-page Carbon UI Shell references (`dashboard`, `assistant`, `settings`, `landing`) importing strictly from `@/components/carbon/*`.

Done means:
- `react-router typegen` / `tsc --noEmit` and project build pass with zero console errors.
- Before and after screenshots verified at `1280×800` (and `390×844` for responsive routes).
- Diff touches presentation only; business logic, copy, and routes stay unchanged.

Licence: for use in your own and client projects. Fonts ship under SIL Open Font License in `styles/carbon/fonts/`.
