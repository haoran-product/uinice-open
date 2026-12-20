# Riso Press — STYLE.md

UINice Open Design System (MIT) · **3-drum Risograph print craft** (孔版油印).
Uncoated archival 170gsm cream cotton stock, three soy-based spot-ink drums (Fluorescent Carmine, Federal Blue, Sunflower Yellow) plus Pine Spruce, square-cut `0px` paper geometry, hard `2px`/`3px` blue misregistration plates with zero blur, and upright condensed Antonio poster headlines.

You are an AI coding agent. The user pasted a prompt asking you to restyle their project with this pack.
This file sits in the `uinice` skill at `.claude/skills/uinice/systems/riso-press/`. The method is `.claude/skills/uinice/SKILL.md`.
Follow this file top to bottom. **Change only the look. Keep every feature, route, data source, handler and piece of copy exactly as it is.**

```
.claude/skills/uinice/systems/riso-press/    ← this design system inside the uinice skill
├── README.md                                ← the look, genre, and the five rules
├── STYLE.md                                 ← this file
├── choose.md · llms.txt · docs/             ← when to choose, situation → component, per-component docs
├── styles/riso/
│   ├── tokens.css                           ← 4-drum inks, measured --dr-* sizes, fonts, light + dark
│   ├── signature.css                        ← print marks, surfaces, controls & textures (.dr-*)
│   └── fonts/                               ← Antonio, Work Sans, Spline Sans Mono (variable woff2, SIL OFL)
├── components/riso/                         ← 81 files, 85 components (§5), shadcn/ui-compatible, Base UI
└── templates/                               ← 4 print-editorial pages: dashboard · assistant · settings · landing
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

| From (inside `.claude/skills/uinice/systems/riso-press/`) | To |
|---|---|
| `styles/riso/` | next to your global stylesheet, e.g. `app/riso/` (Next.js) or `src/styles/riso/` |
| `components/riso/` | your components alias folder, e.g. `components/riso/` or `src/components/riso/` |

Do **not** overwrite `components/ui/`. Existing shadcn components stay intact and inherit colours through semantic tokens while you migrate pages to `@/components/riso/*`.

Commit `.claude/skills/uinice/` with the project and exclude `.claude/**` from ESLint (`globalIgnores([".claude/**"])`) so the reference copy is not double-linted.

### 1.3 Wire up the styles

In the global stylesheet (where `@import "tailwindcss"` lives), add the two pack imports right after your existing imports:

```css
@import "tailwindcss";
@import "tw-animate-css";        /* keep whatever is already here */
@import "shadcn/tailwind.css";
@import "./riso/tokens.css";     /* ← add */
@import "./riso/signature.css";  /* ← add */
```

- `tokens.css` declares `html:root` and `html.dark`, outranking shadcn's bare `:root` and `.dark` blocks.
- If `@theme inline` overrides `--font-sans` or `--font-mono`, point them at `var(--dr-sans)` and `var(--dr-mono)`.
- Remove any hardcoded font utility class on `<html>`/`<body>` (such as `inter.className`) so **Work Sans**, **Antonio**, and **Spline Sans Mono** take effect.

### 1.4 Install dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the project's package manager (`pnpm`, `yarn`, or `bun`) when a lockfile is present. Skip packages already installed.

### 1.5 Dark mode

Dark mode uses the standard `dark` class on `<html>` (`html.dark`), switching from uncoated cream cotton stock (`#f2ebdc`) to matte charcoal black-stock proofing (`#161311`). Keep any existing theme toggle; do not add one unless asked.

---

## 2 · Measured, not shadcn

Every dimension, stroke, radius, spacing step, and typographic role in Riso Press v2 is measured directly from the Riso Press "Moment Cards V3 (Risograph)" Figma specimen rather than inherited from shadcn/ui defaults. Components keep only the **shadcn interface** (file names, exports, prop types, variant/size keys, `data-slot` attributes, keyboard/ARIA behaviour) and replace every physical measure below.

| Element | Riso Press v2 (measured) | shadcn default it replaces |
|---|---|---|
| Corner radius | `rounded-none` (`0px`) on all rectangles; `rounded-full` only on tags/pills (`.dr-tag`), dots, avatars, and step discs (`.dr-step`); `rounded-[4px]` only on colour swatches | `--radius` `10px`, `rounded-md` / `rounded-lg` / `rounded-xl` |
| Main control & overlay stroke | `border-2` (`2px` solid soy ink) | `1px` (`border`) |
| Tag / pill stroke | `border-[1.5px]` (`.dr-tag`) | `1px` |
| Internal hairline rule | `1px` at 40% ink (`border-foreground/40`) | `border-border` `1px` |
| Section head rule | `3px` heavy ink rule (`border-t-[3px]`, `border-b-[3px]`, `.dr-sheet`) | none (cards rely on 4-sided borders/shadows) |
| Elevation / shadow | Zero blurred shadows ever. Depth = hard misregistration plate: `shadow-[2px_2px_0_0_var(--dr-ink-blue)]` (controls, `.dr-ink`) or `3px 3px` (overlays/posters, `.dr-overlay`) | `shadow-xs` / `shadow-sm` / `shadow-md` / `shadow-lg` |
| Spacing scale | `2, 4, 6, 8, 10, 12, 14, 18, 32` px (`gap-[10px]`, `px-[18px]`). `32px` = sheet margin (`--dr-margin`); `18px` = column gutter (`--dr-gutter`) | 4px Tailwind scale (`gap-2`, `p-4`, `p-6`, `gap-6`) |
| Padding pairs (x / y) | `5/1` chip · `10/4` sticker & xs · `12/6` sm & stat band · `14/8` · `18/8` default · `18/12` · `20/14` lg | `px-4 py-2`, `px-3`, `px-6` |
| Control heights | `xs 23px` (`--dr-ctl-h-xs`) · `sm 30px` (`--dr-ctl-h-sm`) · `default 38px` (`--dr-ctl-h`) · `lg 46px` (`--dr-ctl-h-lg`); icon buttons square of same | `32px` / `36px` / `40px` (`h-8` / `h-9` / `h-10`) |
| Ledger & list row height | `34px` (`--dr-row-h`) ledger rows; `34–46px` list rows | `40–48px` (`h-10` / `h-12`) |
| Index rail / sidebar width | `--dr-index-w` `248px` | `256px` (`w-64`) |
| Mono label scale | `8px` chip (+12%) · `9px` data, table head & chart axis (+20%, `.dr-label`) · `10px` folio/meta/footer (+20%, `.dr-folio`, `.dr-colophon`) · `11px` kicker & button (+18%, `.dr-kicker`) — all `font-dr-mono font-bold uppercase` | `text-xs` (`12px`) / `text-sm` (`14px`) |
| Body copy | `14px` Work Sans, `leading-[1.5]` | `text-sm` / `text-base` |
| Lede copy | `20px` Work Sans | none |
| Stat band numeral | `26px` Spline Sans Mono, `tracking-[-0.02em] leading-none` (`.dr-num`) | `text-2xl` sans |
| Display scale | Upright **Antonio** (`font-dr-display uppercase leading-[0.92]`): sticker `20px` (+6%), stamp `36px` (+4%), h2 `40px` (-1.5%), h1 `56px`, poster `110 / 140 / 180px` (-3%, `.dr-poster`) | `text-lg` … `text-4xl` |
| Misregistration ghost | Type printed again `2px` (`--dr-misreg`) or `3px` (`--dr-misreg-wide`) down-right in drum-2 blue at 22% (`.dr-ghost`, `.dr-poster`) | none |
| Registration ribbon | 4 ink bars `28×4px`, gap `4px`, bleeding off the top sheet edge (`.dr-ribbon .dr-ribbon-bleed`) | none |
| Kicker mark | `7px` drum-1 dot + `11px` mono +18% uppercase, gap `8px` (`.dr-kicker`) | plain eyebrow text |
| Sub-stat lead rule | `24×2px` horizontal rule + `11px` mono +15%, gap `10px` (`.dr-lead-rule`) | muted caption |
| Reversed stat band | Solid ink fill, `3px` top drum-1 rule, pad `6/12`, gap `8px` (`.dr-stat-band`) | secondary card |
| Corner sticker | `2px` drum-1 border on drum-3 yellow, pad `4/10`, `20px` Antonio +6%, rotated `12deg` (`.dr-sticker`) | badge pill |
| Solid chip | Solid drum-2 blue, pad `1/5`, `8px` mono +12% (`.dr-chip`) | small badge |
| Colophon footer | `10px` mono +20%, `3px` dot separators (`.dr-dot`), gap `8px` (`.dr-colophon`) | plain footer row |
| Step disc | Circular drum-2 blue disc, `110:44` disc-to-figure ratio (`.dr-step`, e.g. `size-[44px] text-[18px]`) | small circle step |
| Tally mark track | `2×12px` vertical strokes `2px` apart (`.dr-tally`) | smooth rounded track |

---

## 3 · The rules

### Colour & four-drum ink palette

1. **Treat colour as physical spot-ink drums on paper.**
   - **Light mode (hero — 170gsm uncoated cotton)**: canvas `--background` (`#f2ebdc`), proof sheet `--card` (`#f9f5eb`), popover `--popover` (`#fcf9f2`), soy black `--foreground` (`#161411`), Drum 1 Fluorescent Carmine `--primary` (`#cc1b62`), dark carmine text `--dr-brand-text` (`#a5144e`), Drum 2 Federal Blue `--dr-ink-blue` (`#15489c`), Drum 3 Sunflower Yellow `--dr-ink-yellow` (`#e5a600`), Drum 4 Pine Spruce `--dr-spark` (`#1b694f`).
   - **Dark mode (black-stock proofing)**: canvas `--background` (`#161311`), sheet `--card` (`#201b18`), chalk ink `--foreground` (`#f4edd9`), bright carmine `--primary` (`#ff4f93`), cobalt `--dr-ink-blue` (`#6ba5ff`), chrome yellow `--dr-ink-yellow` (`#f6c438`), mint pine `--dr-spark` (`#4cd4a3`).
2. **Never hard-code hex/rgb/hsl colours in components or pages.** Always consume tokens (`bg-background`, `bg-card`, `bg-popover`, `bg-surface-2`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `var(--dr-ink-blue)`, `var(--dr-ink-yellow)`, `var(--dr-spark)`, `var(--dr-brand-text)`, `var(--dr-rule)`, `var(--chart-1…5)`).
3. **Charts use `var(--chart-1…5)` with halftone SVG patterns, square markers, crisp 2px ink lines/rules, and 9px mono uppercase axis labels** — never glossy gradients or soft grid boxes.

### Actions & form controls

4. **One primary `.dr-ink` button per screen.** Secondary controls use `variant="secondary"` (`.dr-plate`), `outline` (dashed crop line), or `ghost`.
5. **Inputs are form lines, not rounded boxes.** `Input`, `Textarea`, and `SelectTrigger` use `.dr-line-field` (`2px` ink under-rule that shifts to drum-1 carmine + 2px blue plate on focus).
6. **Visible focus and touch ergonomics.** Every focusable control keeps a `2px` `--dr-ink-blue` outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)`) or `.dr-line-field` focus rule, and maintains at least `30px` hit target on interactive controls.

### Surfaces & print layout

7. **No rounded boxes, no blurred shadows, no SaaS card grids.** Use `.dr-sheet` (`3px` top ink rule, paper stock, `0px` corners), `.dr-columns` (columns split by `1px` 40% ink hairlines), `.dr-stat-band` (reversed ink band with `3px` drum-1 top rule), and `.dr-overlay` (`2px` frame + `3px 3px` blue misregistration plate) exclusively for floating layers (dialogs, sheets, menus, popovers, toasts).
8. **No left accent bars (不用左侧竖条).** Never place coloured vertical bars along the left edge of navigation items, alerts, cards, blockquotes, timelines, list items, or selected table rows (`border-left`, `border-inline-start`, `::before`/`::after` vertical strips, or `inset` left shadows). Express selection, status, and hierarchy with Riso Press signatures instead: reversed solid ink fills, soft carmine tint fills, `3px` top ink rules, full `2px` spot-ink frames, registration dots, bold type, or bottom underlines.
9. **Shared page measure.** Wrap pages in `dr-grain min-h-screen bg-background text-foreground`, set the print column to `max-w-[1180px] px-(--dr-page-margin) pb-[32px] pt-[32px]`, anchor one bleeding `.dr-ribbon .dr-ribbon-bleed` at the top edge, open with a `.dr-folio` line + `3px` masthead rule, and close with `.dr-colophon`.
10. **Signature classes only from `signature.css`.** Use `.dr-ribbon`, `.dr-kicker`, `.dr-label`, `.dr-folio`, `.dr-ghost`, `.dr-display`, `.dr-poster`, `.dr-lead-rule`, `.dr-broken-rule`, `.dr-colophon`, `.dr-dot`, `.dr-tally`, `.dr-sunburst`, `.dr-sheet`, `.dr-columns`, `.dr-stat-band`, `.dr-sticker`, `.dr-chip`, `.dr-tag`, `.dr-step`, `.dr-ink`, `.dr-plate`, `.dr-line-field`, `.dr-overlay`, `.dr-halftone`, `.dr-halftone-ink`, `.dr-grain`, `.dr-num`, `.dr-press`, `.dr-ping`, `.dr-shimmer`, `.dr-shimmer-text`.

### Typography

11. **Antonio is always upright and uppercase (`font-dr-display`).** Never italicize display headings or shrink them below `20px`.
12. **Spline Sans Mono (`font-dr-mono`) carries all indices, kickers, badges, table headers, axis labels, shortcuts, and tabular figures (`.dr-num`).**
13. **Work Sans (`font-dr-sans`) handles prose, descriptions, and form values at `14px / 1.5`.**

---

## 4 · Restyle workflow

For every existing page in the user's app:
1. Capture a before screenshot (`1280×800` light, and dark if the app toggles dark mode).
2. Swap `@/components/ui/*` imports to `@/components/riso/*` (interfaces match shadcn/ui; adjust only callback shapes where a native control moves to Base UI, e.g. `onCheckedChange`).
3. Replace ad-hoc card grids and boxed inputs with Riso print layout primitives (`.dr-sheet`, `.dr-columns`, `3px` head rules, `.dr-kicker`, `.dr-line-field`, `.dr-colophon`) guided by the closest template in `templates/`.
4. Verify zero hard-coded hex colours, zero blurred shadows, zero horizontal scroll at `1280px` and `375px`, and capture after screenshots.

Never alter routes, business logic, API calls, form validation, or user copy.

---

## 5 · Components (81 files, 85 components)

Import from `@/components/riso/<file>`. Detailed prop docs live in `docs/<file>.md` (generated from each component header).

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
| | Cell | `cell` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` |
| | Checkbox | `checkbox` | `Checkbox` |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` |
| | Drop zone | `drop-zone` | `DropZone` |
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
| | Number value | `number-value` | `NumberValue` |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Progress | `progress` | `Progress` |
| | Rating | `rating` | `Rating` |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` |
| | Trend chip | `trend-chip` | `TrendChip` |
| Overlays | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuShortcut`, … |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerContent` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| Layout | Card / Panel | `card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` |
| | Kbd | `kbd` | `Kbd` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

---

## 6 · Print-editorial templates

`templates/` ships four complete pages using only `@/components/riso/*`, `@/lib/utils`, `react`, and `lucide-react`:

1. **`dashboard/page.tsx` — Broadsheet Front Page**: bleeding ribbon, folio masthead, running-head section index, 4-column ruled KPI band with one reversed `.dr-stat-band` hero plate, filterable 34px edition ledger, press notes rail, and right-edge proof `Sheet`.
2. **`assistant/page.tsx` — Printed Interview Transcript**: `248px` margin index rail of separation jobs + halftone LPI slider, single-measure Q&A transcript with inline coverage bars, and a perforated tear-off reply slip.
3. **`settings/page.tsx` — Pressroom Order Form**: numbered `01 / 02 / 03` `.dr-step` discs in the left gutter, `3px` section head rules, underline `.dr-line-field` inputs, cotton stock radio slips, drift slider, pre-flight switches, and `.dr-stat-band` summary.
4. **`landing/page.tsx` — Risograph Poster**: running-head masthead, `.dr-sunburst` rays behind a `180px` overprinted `.dr-poster` headline and rotated `.dr-sticker`, `.dr-stat-band`, ruled 2-column live drum specimen + spot-ink matrix, numbered 3-step workflow, selectable edition tickets, and `.dr-colophon`.

---

## 7 · Done means

- Type-check and lint pass with zero browser console errors.
- Light and dark views both read like printed sheets on `1280px` and `375px` viewports with zero horizontal overflow and zero clipped text.
- `git diff` touches only presentation layers; no hard-coded hex colours or blurred shadows remain.

Licence: for use in your own and your clients' products. Do not resell or redistribute the pack itself. Fonts are SIL Open Font License (see `styles/riso/fonts/`).
