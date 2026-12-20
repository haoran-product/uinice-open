# Terracotta Linen — STYLE.md

UINice Open Design System (MIT) 11 · **Warm Terracotta Linen & Measured 0.5px Hairline Craft**.
Warm ivory linen (`#faf9f5` / `#f0eee6`), three-tier charcoal ink (`#141413` / `#3d3d3a` / `#73726c`), translucent `0.5px` charcoal hairlines, and one matte terracotta clay (`#c6613f`) carrying the primary action with crisp white text. Every control height, corner radius, border weight, shadow rule, icon stroke, and spacing rhythm is calibrated to a measured warm-linen app-panel specimen rather than shadcn/ui defaults: zero card drop shadows, `52px`/`64px` bottom-ruled App headers, `41px` status footers, `6px` squircle semantic tags, `20px` checkboxes, `3px` progress/slider rails, `32px` inputs, `256px` flush linen sidebars, and `16px` floating chat composers. Source Sans 3 sets every heading and paragraph at `1.4` leading; JetBrains Mono sets code, IDs, coordinates, and tabular figures. Light is the home theme; dark steps into warm obsidian charcoal (`#1f1e1d` / `#141413`) with `#dedcd1` translucent hairlines and warm clay accents.

You are an AI coding agent. The user asked you to restyle their project with Terracotta Linen.
Follow this file top to bottom. **Change only the presentation. Keep every feature, route, data source, handler, and piece of copy exactly as it is.**

```
systems/terracotta-linen/
├── README.md                   ← five non-negotiable rules & signature class index
├── STYLE.md                    ← this file (install, measured geometry, rules, 81-file catalogue)
├── choose.md                   ← when to pick Terracotta Linen + situation → component guide
├── llms.txt                    ← generated machine index
├── docs/                       ← 81 generated per-component API & geometry references
├── styles/terracotta/
│   ├── tokens.css              ← warm linen, 3-tier ink, 0.5px hairlines, 3 measured shadows, fonts (light + dark)
│   ├── signature.css           ← .tl-clay .tl-hair-btn .tl-ink-btn .tl-frame .tl-page-sheet .tl-bar .tl-rule .tl-tag .tl-composer .tl-nav-active .tl-folio-well .tl-folio-chip .tl-folio-row .tl-folio-meter .tl-editorial-caption .tl-focus .tl-meta .tl-display .tl-cents .tl-press .tl-pulse-ink .tl-shimmer .tl-shimmer-text
│   └── fonts/                  ← Source Sans 3 + JetBrains Mono (variable woff2, SIL OFL, licences included)
├── components/terracotta/      ← 81 files, 85 components in 8 categories (§5), shadcn/ui-compatible, built on Base UI
└── templates/                  ← 4 complete pages: dashboard · assistant · settings · landing
```

---

## 1 · Install

Do these steps once per project.

### 1.1 Check the stack

The pack expects **React 18+/19, Tailwind CSS v4, and a shadcn/ui-style `cn()` helper at `@/lib/utils`**.

- Next.js, Vite, React Router, TanStack Start, and Astro (React islands) all work out of the box.
- No Tailwind v4 or no shadcn/ui yet → run `npx shadcn@latest init -d` first (it adds Tailwind v4, `lib/utils.ts`, and `components.json`).
- Tailwind v3 → tell the user the pack needs Tailwind v4 and ask before upgrading. Do not upgrade silently.
- If the `@/` alias points elsewhere (check `components.json` → `aliases`, or `tsconfig.json` → `paths`), mirror that alias and update imports in the copied files.

### 1.2 Copy the files

| From (inside `systems/terracotta-linen/`) | To |
|---|---|
| `styles/terracotta/` | next to your global stylesheet, e.g. `app/terracotta/` (Next.js) or `src/styles/terracotta/` |
| `components/terracotta/` | your components alias folder, e.g. `components/terracotta/` or `src/components/terracotta/` |

Do **not** overwrite `components/ui/`. Existing shadcn components stay untouched and automatically inherit the warm linen palette through the CSS tokens while you migrate pages over to `components/terracotta/*`.

Add the downloaded skill folder (e.g. `.uinice/`) to `.gitignore`, to `exclude` in `tsconfig.json`, and to your linter's ignore list (e.g. `globalIgnores([".uinice/**"])` in `eslint.config.mjs`) so linting does not duplicate reports.

### 1.3 Wire up the styles

In the global stylesheet (the file containing `@import "tailwindcss"`, usually `app/globals.css` or `src/index.css`), add two imports immediately after the existing `@import` lines:

```css
@import "tailwindcss";
@import "tw-animate-css";              /* keep whatever is already here */
@import "shadcn/tailwind.css";
@import "./terracotta/tokens.css";     /* ← add */
@import "./terracotta/signature.css";  /* ← add */
```

- `tokens.css` targets `html:root` and `html.dark`, so its specificity beats default `:root { … }` / `.dark { … }` blocks further down the same stylesheet.
- If `@theme inline` points `--font-sans` at another font (such as `var(--font-geist-sans)`), switch it to `--font-sans: var(--tl-sans);` and `--font-mono: var(--tl-mono);`. Point `--font-heading` at `var(--tl-sans)` too.
- If the root layout applies a compiled font class (e.g. `className={inter.className}`) directly to `<html>` or `<body>`, remove that class so Source Sans 3 renders cleanly while keeping any `.variable` classes.

### 1.4 Install dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the project's package manager (`pnpm`, `yarn`, or `bun`) if a lockfile is present. Skip packages already installed.

### 1.5 Dark mode

Dark mode activates through a `dark` class on `<html>` (matching shadcn/ui and `next-themes` with `attribute="class"`). Keep any existing theme toggle; do not invent one unless the user asks.

### 1.6 Verify

Run type-check (`npx tsc --noEmit` or the project's check script) and restart the dev server so Tailwind v4 picks up the new `@import` directives. Every screen should immediately shift to Source Sans 3, warm linen paper (warm obsidian charcoal in dark), translucent `0.5px` hairlines, and matte terracotta clay primary actions.

---

## 2 · Measured, not shadcn

Every structural dimension in Terracotta Linen is calibrated to its measured warm-linen app-panel specification rather than inheriting shadcn/ui's default scale. Follow this table whenever styling custom markup alongside pack components:

| Element | Terracotta Linen measured value | Measured specification | shadcn default (do not use) |
|---|---|---|---|
| Border weight & ink | `border-[0.5px]` in `var(--tl-hair)` (15% charcoal), controls `var(--tl-hair-mid)` (30%), active/focus `var(--tl-hair-strong)` (40%) | `Border/Width/Regular = 0.5`; `Border/Tertiary #1f1e1d@0.15`, `Secondary @0.30`, `Primary @0.40` (dark `#dedcd1` same alpha) | `border border-border` (1px opaque grey) |
| Elevation / shadows | **Zero shadow** on cards, buttons, inputs, tables, and rows. Exactly 3 measured shadows: `shadow-tl-composer` (`0 2px 8px rgb(0 0 0 / 0.08)`), `shadow-tl-float` (`0 2px 8px rgb(0 0 0 / 0.08)`), `shadow-tl-modal` (`0 8px 24px rgb(0 0 0 / 0.12)`) | `Chat input` shadow `(0,2,8,0.08)`; `Modal/Fullscreen` shadow `(0,8,24,0.12)` | `shadow-xs` / `shadow-sm` / `shadow-md` on cards & buttons |
| Focus ring | `.tl-focus` (`outline: 2px solid var(--tl-focus); outline-offset: 2px;`) double-ring paper separation | `TextInput State=Active` dual effect (`spread 2px #fff` + `spread 4px ring@0.5`) | `focus-visible:ring-3 focus-visible:ring-ring/25` |
| Container radii | Inline App container / card `rounded-[10px]` (`Radius/LG`); floating menus & user chat bubbles `rounded-[12px]` (`Radius/XL`); fullscreen `.tl-page-sheet`, dialogs & chat composer `rounded-[16px]` (`2xl`) | `App container` `Radius/LG=10`; fullscreen sheet `r=16`; `Border radius/xl=12` | `rounded-xl` / `rounded-lg` everywhere |
| Control radii | Default button & input `rounded-[8px]` (`Radius/MD`); tags, badges, small buttons, large checkbox, tooltips `rounded-[6px]` (`Radius/SM`); small checkbox, `Kbd`, chart bar tops `rounded-[4px]` (`Radius/XS`); large buttons `rounded-[10px]`; `rounded-full` strictly for switches, radios, avatars, dots | `Button` `MD=8, SM=6, LG=10`; `Tag r=6`; `Checkbox 20px r=6 / 16px r=4`; `ToggleSwitch / Radio / Avatar r=999` | `rounded-md` controls & `rounded-full` pill badges |
| Control heights | Input `h-[32px]` (`lg` `h-[40px]`); Textarea `min-h-[132px] p-[16px]`; Button `h-[36px]` (`xs` `28px`, `sm` `32px`, `lg` `44px`); Icon button `size-[32px]` (`28`/`40`); App header `h-[52px]` inline / `h-[64px]` fullscreen; Table row `h-[36px]`; Footer bar `min-h-[41px]` | `TextInput 32/40`; `Button 32/36/44`; `Icon button 28/32/40`; `App header 52/64`; `Task table row 36`; `List footer 41` | `h-9` / `h-8` / `h-10` / `size-9` |
| Padding & spacing | Button `px-[16px]` (`sm` `12px`, `lg` `20px`); Input `px-[12px]`; Card body `p-[24px]` (compact `16px`); List rows `px-[24px] py-[16px]`; Sidebar `w-[256px]` flush with `px-[8px]` and `gap-[24px]` between groups | `Button pad=(16,0)`; `TextInput pad=(12,0)`; `App container Column pad=24`; `List Item pad=(24,16)`; `Sidebar gap=24` | `px-3` / `p-6` / `gap-1.5` |
| Typography | Body `16px` (`text-[14px]` compact UI, `text-[12px]` caption/meta/tag, `text-[18px]` lead); headings `20px` / `24px` / `28px` / `36px`; uniform **`leading-[1.4]`** on UI copy; weights `400` / `500` / `600` (avoid `700` outside hero display); `tracking-normal` below `28px`, `-0.02em` at `28px+` | `[Set: Typography]` `Text/xs=12, sm=14, md=16, lg=18`; `Line height` ratio `1.4`; `Weight 400/500/600` | `text-sm` / `text-xs` / `font-bold` / `tracking-tight` |
| Ink tiers | Three warm charcoal stops: primary `text-foreground` (`#141413` / `#faf9f5`), secondary `text-(--tl-ink-2)` (`#3d3d3a` / `#c2c0b6`), tertiary `text-(--tl-ink-3)` (`#62605a` / `#a09e96`, AA >= 4.5:1 on both bed and card) | `Text/Primary`, `Text/Secondary`, `Text/Tertiary` | Two-tier grey `muted-foreground` |
| Icons | **`1.5` stroke weight** (`[&_svg]:stroke-[1.5]`); `20px` in icon buttons & primary nav, `16px` in compact controls | `Icons` sheet: 651 of 662 icons measured at `strokeWeight = 1.5` | Lucide default `stroke-2` |
| Tracks & toggles | Switch `w-[36px] h-[20px]` (`sm` `28×16`); Checkbox & Radio `size-[20px]` (`sm` `16px`); Slider & Progress track **`h-[3px]`** in `bg-(--tl-stone)` | `ToggleSwitch 36×20`; `Checkbox / Radio 20×20`; `Data viz` slider rail `432×3` | `h-5 w-9` / `size-4` / `h-2` thick bar |
| Selection state | Warm terracotta wash row (`bg-(--tl-wash)`) framed by a full `0.5px` hairline (`--tl-wash-line`), deep terracotta ink (`--tl-wash-ink`), medium weight, and terracotta icon (`.tl-nav-active`); zero left accent bars, zero floating white chips | `Sidebar Recents` active row `h=32 r=8` + Terracotta Linen wash & `0.5px` hairline | Elevated white card inside grey track or left accent bar |

---

## 3 · Restyle the pages

Go through every page and route in the user's app. For each page:

1. Capture a **before** screenshot (`1280×800`, light; dark too if the app actively switches dark mode).
2. Swap imports from `@/components/ui/<x>` to `@/components/terracotta/<x>` using the catalogue in §5. Component names, exports, variants, props, and `data-slot` attributes stay shadcn-compatible. When upgrading native controls to Base UI pack components, adapt callback signatures (`onChange={(e) => set(e.target.checked)}` → `onCheckedChange={set}`) while leaving business logic untouched.
3. Replace hand-rolled markup with pack components: custom boxes → `Card` (`.tl-frame` with `52px` `CardHeader` and `24px` `CardContent`), stat blocks → `Kpi`, custom charts → `BarChart` / `AreaChart` / `LineChart` / `DonutChart`, status spans → `Badge` (`6px` squircle). Remember `Button` defaults to `type="button"`, so write `type="submit"` explicitly on form submit buttons.
4. Apply the rules in §4 to remaining layout wrappers and custom Tailwind classes.
5. Align page shells with the closest template in `templates/`:
   - App pages use a flush `256px` warm-linen `Sidebar` (`border-r-[0.5px] border-(--tl-hair)`) beside a `12px` linen margin wrapping a `16px`-radius `.tl-page-sheet` with a `64px` top header bar.
   - Marketing pages sit on `bg-(--tl-linen)` with a full-width `64px` `0.5px`-hairline `Navbar` and flat `.tl-frame` bento containers.
   - Move CSS Module presentation into Tailwind classes and pack components, preserving all `id`, `role`, and `aria-*` attributes.
6. Capture an **after** screenshot in the exact same viewport and show before/after pairs.

Never alter copy, numbers, routes, data fetching, state logic, validation rules, or accessibility attributes.

---

## 4 · The rules

### Colour & ink

1. **Paper and ink carry the layout.** Outer workspace bed `bg-background` (`#f0eee6` light / `#141413` dark), active editorial paper cards `bg-card` (`#faf9f5` / `#262624`), sidebar & recessed linen `bg-(--tl-linen)` (`#f5f3ec` / `#1d1c1b`), subtle inset fills `bg-(--tl-parchment)` and `bg-(--tl-stone)`. Every neutral carries a subtle warm stone tint; never introduce cool slate or blue-grey neutrals.
2. **Terracotta clay marks action and active place.** Matte terracotta `#c6613f` (dark `#d97757`, `bg-primary` / `.tl-clay`) with AA warm charcoal ink `#141413` carries the single primary action button — zero gradient, zero drop shadow. Checkboxes, radios, switches, sliders, and progress bars fill with `bg-primary`. Selected nav rows use a warm terracotta wash fill (`bg-(--tl-wash)`), a full `0.5px` hairline (`--tl-wash-line`), deep terracotta ink (`--tl-wash-ink`), and a terracotta icon (`.tl-nav-active`) — never a left vertical bar.
3. **Warm charcoal is the second structural voice.** Secondary buttons (`.tl-hair-btn`) stay transparent/card with a `0.5px` 30%-ink hairline (`--tl-hair-mid`) and hover into `--tl-stone`. For high-contrast monochrome actions, use `<Button variant="ink">` (`.tl-ink-btn`, warm charcoal `#141413` with warm linen text).
4. **All KPI tiles sit on flat neutral paper (zero solid-colored stat cards).** Every `<Kpi>` rests on neutral `bg-card` (`.tl-frame`, `#faf9f5` light / `#262624` dark) with `0.5px` warm charcoal hairline and zero colored fill or gradient.
5. **Semantic tags are text-only 6px squircles (zero colored status dots).** Every status `Badge` is a `6px`-radius squircle pairing exact semantic surfaces, `0.5px` borders, and AA text tokens:
   - Success (olive): `--tl-success-soft` + `--tl-success-border` + `--tl-success`
   - Warning (ochre): `--tl-warning-soft` + `--tl-warning-border` + `--tl-warning`
   - Destructive (crimson, never terracotta): `--tl-danger-soft` + `--tl-danger-border` + `--tl-danger-ink`
   - Info (slate-blue): `--tl-info-soft` + `--tl-info-border` + `--tl-info`
   Never prepend decorative colored status dots before labels.
6. **Charts use a monochrome terracotta-to-charcoal scale and 0.5px dashed hairlines.** Single-series or active bars take `--chart-1` (`#c6613f` light / `#d97757` dark), resting bars use `--tl-parchment` with `0.5px` `--tl-hair` edges and `4px` top radii, multi-series follow the five-step terracotta-to-warm-charcoal ramp `--chart-1…5` (never rainbow blue/green/pink), and a 6th slice merges into "Other". Axes and tabular chart values render in `font-tl-mono text-[12px] text-(--tl-ink-3)`.
7. **Ban visual noise.** Never add drop shadows to cards/buttons/inputs, colored status dots, solid-colored KPI fills, coloured glows, backdrop glass blur, dot-matrix page backgrounds, gradient buttons, gradient text, decorative uppercase pill capsules, emoji used as UI chrome, or hard-coded hex values inside TSX.
8. **No left accent bars (不用左侧竖条).** Never place a vertical accent stripe on the left edge of sidebar items, cards, alerts, blockquotes, list rows, timelines, or tables — whether via `border-left`, `border-inline-start`, `::before`/`::after` strips, inset shadows, or hard-edge gradients (nor mirrored right-edge or bottom colored stripe substitutes). Express selection and emphasis with Terracotta Linen's native signatures: `--tl-wash` fills, full `0.5px` hairlines, weight, and semantic/terracotta icons or ink.

### Actions & motion

9. **One primary button per screen.** Keep one `.tl-clay` (`variant="default"`) action per view; demote secondary actions to `secondary` (`.tl-hair-btn`), `ink` (`.tl-ink-btn`), `ghost`, or `outline`.
10. **Danger zones confirm in a 16px modal.** Place destructive publication actions inside `Alert variant="destructive"` (full `0.5px` crimson semantic hairline + soft crimson wash + optional 1.5-stroke icon, zero status dots) and confirm in a `16px`-radius `Dialog`.
11. **Filters use `Segment`, not rainbow pill chips.** `Segment` is a `34px` warm-linen well (`0.5px` hairline) whose selected option sits flat on `bg-card` with a `0.5px` mid-hairline.
12. **Motion stays crisp and paper-light.** Transitions use `duration-150` / `duration-200` and `ease-(--tl-ease)`. Interactive buttons apply `.tl-press` (`scale(0.985)` on active) and disable motion cleanly under `prefers-reduced-motion`.

### Surfaces & layout

13. **App container anatomy (`.tl-frame`).** Inline cards use `rounded-[10px] border-[0.5px] border-(--tl-hair) bg-card` with zero shadow. `CardHeader` is a `52px` bottom-ruled App header (`border-b-[0.5px] border-(--tl-hair) px-[16px] py-[12px]`); `CardContent` breathes with `p-[24px]`; `CardFooter` is a `41px` warm-linen status strip (`border-t-[0.5px] border-(--tl-hair) bg-(--tl-linen)/60 px-[16px]`).
14. **Fullscreen workspace shell (`.tl-page-sheet`).** Pair a flush `256px` warm-linen `Sidebar` (`border-r-[0.5px] border-(--tl-hair)`) with `p-[12px]` outer linen framing a `16px`-radius `0.5px`-hairline `bg-card` sheet topped by a `64px` App header.
15. **Floating elevation is strictly scoped.** Only `.tl-composer` (`shadow-tl-composer`), floating menus/popovers/tooltips (`shadow-tl-float`), and dialogs/sheets (`shadow-tl-modal`) cast shadows.
16. **Code blocks follow the theme.** `CodeBlock` uses `rounded-[10px] border-[0.5px] border-(--tl-hair) bg-(--tl-code-bg)` with warm parchment code in light mode and deep charcoal in dark mode.

### Typography & density

17. **Source Sans 3 at 1.4 leading.** Standard UI text is `14px/1.4`, long-form editorial/chat copy is `15px–16px/1.5`, metadata/tags/captions are `12px/1.4` (`.tl-meta`). Page headings are `20px–28px` semibold (`font-semibold`, `tracking-[-0.02em]` only at `28px+`). Hero marketing headlines use `.tl-display` in natural sentence case — never all-caps, never italic.
18. **JetBrains Mono for precision.** Use `font-tl-mono tabular-nums` for order IDs, amounts in tables, timestamps, chart axis ticks, keyboard shortcuts (`Kbd`), and code. Use `.tl-cents` for muted decimal/fractional currency digits.
19. **Never apply Tailwind state variants to `@layer components` classes.** Write stateful styling with utility classes (`data-active:bg-(--tl-wash)`) rather than `data-active:tl-hair-btn`.

---

## 5 · Components

Import from `@/components/terracotta/<file>`. Every component's header documents its measured Terracotta Linen geometry and usage; detailed prop references live in `docs/<file>.md`.

| Category | Component | File | Exports (shadcn-compatible where shadcn has one) |
|---|---|---|---|
| Charts | Bar chart | `bar-chart` | `BarChart` |
| | Area chart | `area-chart` | `AreaChart` |
| | Line chart | `line-chart` | `LineChart`, `chartDomain` |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` |
| | Sparkline | `sparkline` | `Sparkline` |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip`, `ChartTooltipKey` |
| | Composed chart | `composed-chart` | `ComposedChart` |
| | Radar chart | `radar-chart` | `RadarChart` |
| | Radial chart | `radial-chart` | `RadialChart` |
| Data display | KPI card | `kpi` | `Kpi` (flat neutral paper `.tl-frame` / `paper` recessed well), `KpiGroup` |
| | Data table | `data-table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` |
| | Timeline | `timeline` | `Timeline`, `TimelineItem` |
| | Kanban | `kanban` | `Kanban`, `KanbanColumn`, `KanbanCard` |
| | List view | `list-view` | `ListView`, `ListItem` |
| | Empty state | `empty-state` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyState` |
| | File tree | `file-tree` | `FileTree`, `FileTreeFolder`, `FileTreeFile` |
| | Avatar group | `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` |
| | Data grid | `data-grid` | `DataGrid`, `DataGridColumn`, `DataGridSort` |
| | Action bar | `action-bar` | `ActionBar`, `ActionBarSeparator` |
| | Agenda | `agenda` | `Agenda`, `AgendaEvent`, `AgendaColor` |
| | Carousel | `carousel` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| | Floating TOC | `floating-toc` | `FloatingToc`, `TocItem` |
| | Holo card | `holo-card` | `HoloCard` |
| | Hover card | `hover-card` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| | Item card | `item-card` | `ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction` |
| | Map | `map` | `Map`, `MapMarker` |
| | Widget | `widget` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` |
| AI | Prompt input | `prompt-input` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit`, `usePromptInput` |
| | Chat message | `chat-message` | `ChatMessage`, `ChatMessageActions`, `ChatMessageAction` |
| | Tool call | `tool-call` | `ToolCall` |
| | Chain of thought | `chain-of-thought` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep` |
| | Code block | `code-block` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses` |
| | Loading shimmer | `text-shimmer` | `TextShimmer`, `Skeleton` |
| | Chat attachment | `chat-attachment` | `ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes` |
| | Chat conversation | `chat-conversation` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` |
| | Chat list | `chat-list` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` |
| | Chat loader | `chat-loader` | `ChatLoader` |
| | Chat sources | `chat-source` | `ChatSources`, `ChatSource` |
| | Markdown | `markdown` | `Markdown` |
| | Prompt suggestions | `prompt-suggestion` | `PromptSuggestions`, `PromptSuggestion` |
| Forms | Button | `button` | `Button`, `buttonVariants` (`default` `.tl-clay` · `secondary` `.tl-hair-btn` · `ink` `.tl-ink-btn` · `ghost` · `outline` · `destructive` · `link`) |
| | Input | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Checkbox | `checkbox` | `Checkbox` |
| | Radio cards | `radio-cards` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` |
| | Switch | `switch` | `Switch` |
| | Slider | `slider` | `Slider` |
| | Number stepper | `number-stepper` | `NumberStepper` |
| | Drop zone | `drop-zone` | `DropZone` |
| | Cell | `cell` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` |
| | Inline select | `inline-select` | `InlineSelect`, `InlineSelectTrigger` |
| | Native select | `native-select` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` |
| | Rich text editor | `rich-text-editor` | `RichTextEditor` |
| Navigation | Sidebar | `sidebar` | `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar` |
| | Segment | `segment` | `Segment`, `SegmentItem` |
| | Tabs | `tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` |
| | Stepper | `stepper` | `Stepper`, `StepperItem` |
| | Command palette | `command` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator` |
| | Pagination | `pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| | Breadcrumb | `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| | Navbar | `navbar` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` |
| | App layout | `app-layout` | `AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent` |
| | Context menu | `context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuShortcut`, … |
| Feedback | Badge | `badge` | `Badge` (`default` · `success` · `warning` · `destructive` · `info` · `ink` · `outline`; text-only, zero dots) |
| | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` |
| | Progress | `progress` | `Progress` |
| | Trend chip | `trend-chip` | `TrendChip` |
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
| | Kbd | `kbd` | `Kbd` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

---

## 6 · Templates

`templates/` holds four complete pages importing exclusively from `@/components/terracotta/*`.

| Template | Shows | Copy to (example) |
|---|---|---|
| `dashboard/page.tsx` | Flush `256px` linen sidebar + `16px` `.tl-page-sheet`, `64px` header (`⌘K` search, CSV export, New draft dialog), four flat paper KPIs, monochrome terracotta-to-charcoal charts, `36px`-row Issue #42 manuscript schedule + `41px` footer | `app/issues/page.tsx` |
| `assistant/page.tsx` | Flush `256px` manuscript outline sidebar + `16px` `.tl-page-sheet`, `52px` header, `12px` parchment user notes, unboxed editorial copy-desk replies, `0.5px`-hairline `ToolCall` & `ChainOfThought`, floating `16px` `.tl-composer` | `app/editor/page.tsx` |
| `settings/page.tsx` | Same editorial shell: `64px` header, `.tl-frame` form sections (`24px` padding), masthead domain & DKIM mail inputs, membership tier radio cards, `36×20` switches, crimson archive alert, `16px` confirm dialog | `app/settings/page.tsx` |
| `landing/page.tsx` | Warm linen editorial publication homepage: `64px` `0.5px`-hairline `Navbar`, sentence-case display hero, reading-room strip, 6-column bento of Issue #42 table of contents & membership tiers, `0.5px`-ruled footer | `app/page.tsx` (only if the user asks) |

---

## 7 · Done means

- Type-check and lint pass; the dev server shows zero console errors.
- Every restyled page has a before/after screenshot pair (light, and dark if supported).
- `git diff` touches presentation only: styles, class names, component imports, and layout shells. List anything that could not be restyled and why.

Licence: for use in your own and your clients' products. Do not resell or redistribute the pack itself. Fonts are SIL Open Font License (see `styles/terracotta/fonts/`).
