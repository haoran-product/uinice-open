# Citron Block — STYLE.md

UINice Open Design System (MIT) · **Neo-brutalist Citron Blocks** (新粗野 · 块面).
Warm cream paper (`#fbf4dc`) in light mode, deep olive ink (`#3a3829`) in dark mode, crisp pure-white / charcoal blocks outlined in `2px solid #000000`, and hard `4px 4px 0 0 #000000` offset shadows with zero blur. One saturated citron yellow (`#facc00`) drives every primary action, active tab, table header, and hero metric — always paired with pure black text. Buttons physically sink `4px` down and right into their shadow on hover. Bold **DM Sans** leads every control and title, paired with uppercase **DM Mono** kickers and tags.

You are an AI coding agent. The user pasted a prompt asking you to restyle their project with this pack.
This file sits in the `uinice` skill at `.claude/skills/uinice/systems/citron-block/`. The method is `.claude/skills/uinice/SKILL.md`.
Follow this file top to bottom. **Change only the look. Keep every feature, route, data source, handler, and piece of copy exactly as it is.**

```
.claude/skills/uinice/systems/citron-block/    ← this design system inside the uinice skill
├── README.md                                  ← the look, genre, and the five rules
├── STYLE.md                                   ← this file
├── choose.md · llms.txt · docs/               ← when to choose, situation → component, per-component docs
├── styles/citron/
│   ├── tokens.css                             ← colours, spec-calibrated --cb-* sizes, shadows, motion, fonts, light + dark
│   ├── signature.css                          ← neo-brutal surfaces, controls, marquee & typography (.cb-*)
│   └── fonts/                                 ← DM Sans (variable) + DM Mono (woff2, SIL OFL, licences included)
├── components/citron/                         ← 81 files, 85 components (§5), shadcn/ui-compatible, built on Base UI
└── templates/                                 ← 4 full pages: dashboard · assistant · settings · landing
```

---

## 1 · Install

Do these once per project.

### 1.1 Check the stack

The pack expects **React 18+/19, Tailwind CSS v4, and a shadcn/ui-style `cn()` helper at `@/lib/utils`**.

- Next.js, Vite, React Router, TanStack Start, and Astro (React islands) all work.
- No Tailwind v4 or shadcn/ui yet → run `npx shadcn@latest init -d` first (it adds Tailwind v4, `lib/utils.ts`, and `components.json`).
- Tailwind v3 → tell the user the pack needs Tailwind v4 and ask before upgrading. Do not upgrade silently.
- If the `@/` alias points somewhere else (check `components.json` → `aliases`, or `tsconfig.json` → `paths`), use that location everywhere below and fix imports in the copied files.

### 1.2 Copy the files

| From (inside `.claude/skills/uinice/systems/citron-block/`) | To |
|---|---|
| `styles/citron/` | next to your global stylesheet, e.g. `app/citron/` (Next.js) or `src/styles/citron/` |
| `components/citron/` | your components alias folder, e.g. `components/citron/` or `src/components/citron/` |

Do **not** overwrite `components/ui/`. The user's existing shadcn components stay intact and inherit colours through semantic tokens while you migrate pages over to `@/components/citron/*` in §4.

Commit `.claude/skills/uinice/` with the project and exclude `.claude/**` from ESLint (`globalIgnores([".claude/**"])`) so the reference copy is not double-linted.

### 1.3 Wire up the styles

In the global stylesheet (the file with `@import "tailwindcss"`, usually `app/globals.css` or `src/index.css`), add two imports **right after** the existing `@import` lines:

```css
@import "tailwindcss";
@import "tw-animate-css";          /* keep whatever is already here */
@import "shadcn/tailwind.css";
@import "./citron/tokens.css";     /* ← add */
@import "./citron/signature.css";  /* ← add */
```

- `tokens.css` uses `html:root` / `html.dark` selectors, so it wins over bare `:root { … }` / `.dark { … }` blocks shadcn puts further down the same file. You may delete those old colour blocks for tidiness, but you do not have to.
- If the file's `@theme inline` overrides `--font-sans` or `--font-mono`, change them to `--font-sans: var(--cb-sans);` and `--font-mono: var(--cb-mono);`. If `--font-heading` is set, point it at `var(--cb-sans)` too.
- If the root layout puts a font **class** (not a CSS variable) on `<html>`/`<body>` (e.g. `className={inter.className}`), remove that class so **DM Sans** and **DM Mono** apply. Keep `.variable` classes.

### 1.4 Install dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the project's package manager (`pnpm` / `yarn` / `bun`) when a lockfile is present. Skip packages already installed.

### 1.5 Dark mode

Dark mode is a `dark` class on `<html>` (`html.dark`), switching from warm cream paper (`#fbf4dc`) with pure-white blocks to olive ink (`#3a3829`) with charcoal blocks (`#1f1f1c`) — while keeping the exact same `#000000` `2px` edges, `#000000` hard shadows, and `#facc00` citron yellow with black ink. If the project already has a theme toggle, keep it. Do not add one unless asked.

### 1.6 Verify setup

Type-check (`npx tsc --noEmit` or the project's script) and restart the dev server: one started before you edited the global stylesheet can keep serving the old CSS. Every page should immediately pick up DM Sans, cream paper (olive ink in dark), `2px` black borders, `4px` hard shadows, and citron primary buttons with black text.

---

## 2 · Measured, not shadcn

Every dimension, border stroke, corner radius, shadow offset, control height, and typography weight in Citron Block v2 is measured directly from Citron Block's neo-brutalist geometry specification rather than inherited from shadcn/ui defaults. Components preserve only the **shadcn interface** (file names, exports, prop types, variant/size keys, `data-slot` attributes, keyboard/ARIA behaviour) and replace every physical measure below.

| Element | Citron Block v2 (Citron Block spec) | shadcn default it replaces |
|---|---|---|
| Corner radius | `5px` (`--cb-radius`) on cards, buttons, inputs, dialogs, popovers, badges, tabs, segments, tooltips; `0px` (`rounded-none`) on `Checkbox`, `Table`, `Sheet` drawers, `Marquee`; `rounded-full` only on `Avatar`, `Switch`, `Slider` thumb, `EmojiReaction` bubbles | `--radius: 0.625rem` (`10px`), `rounded-md` / `rounded-lg` / `rounded-xl` |
| Structural border | `2px solid #000000` (`--cb-border: 2px`, `--cb-line: #000000`) in both light and dark modes | `1px solid` muted grey (`border`) |
| Shadow / elevation | Zero blur everywhere. Default block/control: `4px 4px 0 0 #000000` (`--cb-shadow`); Reverse pop: `-4px -4px 0 0 #000000` (`--cb-shadow-reverse`); Tight inline badge/active item: `2px 2px 0 0 #000000` (`--cb-shadow-tight`); Modal/sheet: `6px 6px 0 0 #000000` (`--cb-shadow-modal`) | `shadow-xs` / `shadow-sm` / `shadow-md` / `shadow-lg` blurred shadows |
| Focus indicator | Crisp `outline-2 outline-offset-2 outline-foreground` (no blurred halo) | `focus-visible:ring-3 focus-visible:ring-ring/50` |
| Control heights | `default 40px` (`--cb-h`) · `sm 36px` (`--cb-h-sm`) · `lg 44px` (`--cb-h-lg`) · `xs 30px` (`--cb-h-xs`); icon buttons are matching squares | `h-9` (`36px`) / `h-8` (`32px`) / `h-10` (`40px`) |
| Card padding & gap | `24px` padding (`--cb-pad`), `16px` compact (`--cb-pad-sm`), `12px–16px` gaps | `p-6` with `py-6` / `px-6` split & `gap-6` |
| Table geometry | Square `0px` outer frame (`border-2 border-border`), `48px` (`--cb-head-h`) solid citron `#facc00` header bar with bold black text, `50px` (`--cb-row-h`) white body rows separated by `2px` black rules | `h-10` transparent header, `1px` grey dividers, `48px` muted rows |
| Tabs bar | `48px` (`--cb-head-h`) bordered strip with `4px` inner inset; active trigger fills citron yellow with `2px` black border | `h-9` muted grey pill well with soft white pill |
| Alert & Toast | `66px` minimum height, `px-[16px] py-[14px]`, `2px` border + `4px` hard shadow | `px-4 py-3` hairline card |
| Tooltip | `32px` height, `px-[12px] py-[6px]`, citron fill (`bg-primary text-primary-foreground`), `2px` border + `4px` hard shadow | Inverted dark pill (`bg-primary text-primary-foreground` 6px) |
| Badge | `22px` height (`px-[10px] py-[2px]`), `2px` border, `5px` radius (never pill), bold `12px` | `rounded-full` `px-2 py-0.5` `1px` border |
| Checkbox | `16×16px` square (`rounded-none`), `2px` black border, citron fill + crisp black checkmark when checked | `size-4 rounded-[4px]` 1px border |
| Switch | `48×24px` pill track (`2px` black border), `16×16px` bordered circular thumb translating `24px` | `32×18.4px` (`w-8 h-[1.15rem]`) borderless pill |
| Slider | `12px` tall bordered track (`rounded-full border-2`), `20×20px` circular bordered thumb with `2px` offset shadow | `h-1.5` hairline track, `size-4` thumb |
| Progress | `16px` tall bordered bar (`rounded-(--cb-radius) border-2`), solid citron fill with `2px` right black divider | `h-2 rounded-full` borderless bar |
| Avatar | `40×40px` default (`sm 32px`, `lg 52px`), `rounded-full border-2 border-border`, bold monogram on citron/paper-alt | `size-8` borderless circle |
| Chat bubble & attachment | Bubble `px-[12px] py-[10px]` `.cb-block` (user = citron, assistant = white); horizontal attachment `56px` tall with `40×40px` framed media square; image tile `68×68px` | Soft grey/primary pills with `h-11` attachments |
| Sidebar & shell | `240px` (`--cb-sidebar-w`) bordered panel paired with `.cb-slab` main panel, `12px` apart on `bg-background` | `256px` flat border-r rail |
| Motion | Tactile physical press: hover sinks `translate(4px, 4px)` collapsing shadow to `0`; reverse-pop buttons lift `translate(-4px, -4px)` expanding `-4px -4px` shadow; `150ms cubic-bezier(0, 0, 0.2, 1)` | Subtle opacity/colour hover fade |
| Typography | **DM Sans** Medium (`500`) body (`14px/20px`), Bold (`700`) controls/titles/labels, ExtraBold (`800`) display/h1 (`-0.03em`); **DM Mono** Bold (`700`) uppercase kickers (`11px`, `+0.08em`, `.cb-kicker`) and code | Inter/Geist `400` regular, `600` semibold |

---

## 3 · The rules

### Colour & surfaces

1. **Structure is cream paper, pure blocks, and black ink.**
   - **Light mode (home theme):** page ground `--background` (`#fbf4dc`), main framed panel `--cb-paper` (`#fbf4dc`, `.cb-block bg-paper`), elevated card `--card` (`#ffffff`, `.cb-block`), hero citron slab (`#facc00`, `.cb-slab`), subtle alternate band `--cb-paper-alt` (`#f3efe0`), deep muted fill `--cb-paper-deep` (`#e6dfc4`), ink `--cb-ink` (`#000000`), dimmed ink `--cb-ink-dim` (`#4a4943`), quiet hint `--cb-ink-quiet` (`#6b6a63`), border `--cb-line` (`#000000`).
   - **Dark mode (`html.dark`):** olive ink ground `--background` (`#3a3829`), main framed panel `--cb-paper` (`#3a3829`, `.cb-block bg-paper`), charcoal block `--card` (`#1f1f1c`), alternate band `--cb-paper-alt` (`#26251f`), deep muted fill `--cb-paper-deep` (`#3a392f`), chalk ink `--cb-ink` (`#eeefe9`), dimmed ink `--cb-ink-dim` (`#b6b4a9`), quiet hint `--cb-ink-quiet` (`#8c8a80`), border `--cb-line` (`#000000` — still pure black!).
2. **Citron (`#facc00`) is the single brand voice — always under black ink.**
   - `--primary` / `--cb-brand` (`#facc00`) powers primary buttons (`.cb-action`), active navigation items, active tabs/segments, `48px` table headers, checked toggles/checkboxes, progress fills, tooltips, and up to two hero KPIs per page (`<Kpi tone="gold">`).
   - Never put white text on citron. Text on citron always uses `--cb-on-citron` (`#000000`) and `--cb-on-citron-dim` (`#3a3400`).
   - Soft citron hover/highlight surfaces use `--cb-citron-tint` (`#fff1b0` in light, `#3d3510` in dark) with `--cb-citron-tint-fg`.
3. **Black is the structural counter-voice; periwinkle (`#7a83ff`) is secondary accent only.**
   - Chart series run in order through `var(--chart-1…5)`: citron (`#facc00`), black/chalk ink, periwinkle (`#7a83ff`), emerald (`#00b884`), and coral red (`#ff4d50`). Merge a 6th series and beyond into "Other".
4. **Errors use coral red, never citron.**
   - Destructive buttons (`.cb-danger`) fill `--cb-err-fill` (`#ff4d50`) under **black** ink with a `2px` black border and `4px` hard shadow. Error copy uses `text-destructive` (`#d42a2d` light / `#ff6164` dark); error banners use `bg-(--cb-err-tint)`.
   - Status uses `--cb-ok` / `--cb-ok-fill` (emerald), `--cb-warn` / `--cb-warn-fill` (amber), and `--destructive` / `--cb-err-fill` (coral), always paired with a square dot or icon **and** a word.
5. **Remove non-brutal decoration and never use left vertical accent bars (不用左侧竖条).**
   - Strip blurred shadows, neon glows, glassmorphism (`backdrop-blur`), film grain, dot grids, gradient buttons, gradient text, rainbow badges, and hard-coded hex/rgb/hsl values in components. Use tokens from `tokens.css` exclusively.
   - **Never draw a coloured or heavy left vertical bar** (`border-left`, `border-inline-start`, `::before`/`::after` edge strips, left `inset` shadows, or hard-edge left gradients) on sidebar items, cards, alerts, blockquotes, list rows, timelines, or table rows. Express active state, emphasis, and hierarchy with Citron Block's own signatures: solid citron fills (`.cb-active`), full `2px` black frames (`.cb-frame` / `.cb-block`), `2px` horizontal black dividers, bold weights, and inline square markers.

### Actions & interactive states

6. **One primary `.cb-action` button per screen.** Everything else is `variant="secondary"` (`.cb-neutral` white block), `outline` (flat `2px` frame), `ghost`, or `link`. On a marketing page the hero holds the primary citron CTA; the navbar repeats it as `variant="secondary"`.
7. **Destructive actions live in a Danger zone** (`Alert variant="destructive"` + `Button variant="destructive"`) and confirm in a `.cb-modal` `Dialog`. Never scatter red buttons across ordinary forms.
8. **Active and selected states lock into solid citron with a `2px` black border** (`.cb-active` or `bg-primary text-primary-foreground border-border shadow-cb-tight`) on sidebars, tabs, segments, pagination, chat lists, and command menus. Hover states use `bg-citron-tint`.
9. **Motion is physical shadow displacement.**
   - `.cb-action`, `.cb-neutral`, `.cb-danger`, and `.cb-sink` rest at `4px 4px 0 0 #000` and translate `(4px, 4px)` on hover so the block lands flush onto its own shadow (`box-shadow: 0 0 0 0`).
   - `.cb-pop` rests flat (`0 0`) and lifts `(-4px, -4px)` on hover, casting a reverse `-4px -4px 0 0 #000` shadow.
   - Always honour `@media (prefers-reduced-motion: reduce)` by disabling transforms.

### Surfaces & layout

10. **App shell:** pair a `240px` (`--cb-sidebar-w`) bordered `Sidebar` with a `.cb-block bg-paper` main panel on `bg-background`, `12px` apart (`gap-[12px] md:p-[12px]`). A single-view or marketing page uses one `.cb-block bg-paper` panel — never invent a sidebar for one link. Reserve `.cb-slab` strictly for solid citron hero KPI tiles (`<Kpi tone="gold">`).
11. **Sticky `Navbar` is solid `bg-paper` with a `2px` bottom black border and zero blur.** Code blocks follow the active theme through `--cb-code-*` tokens (`#f3efe0` in light, `#1f1f1c` in dark) inside a `.cb-block` frame.
12. **Signature classes come only from `signature.css`:** `.cb-block`, `.cb-slab`, `.cb-frame`, `.cb-overlay`, `.cb-modal`, `.cb-marquee`, `.cb-divider`, `.cb-action`, `.cb-neutral`, `.cb-danger`, `.cb-pop`, `.cb-sink`, `.cb-field`, `.cb-active`, `.cb-inverted`, `.cb-badge`, `.cb-kicker`, `.cb-mono-tag`, `.cb-display`, `.cb-figure`, `.cb-cents`, `.cb-press`, `.cb-ping`, `.cb-shimmer`, `.cb-shimmer-text`.
13. **Never apply Tailwind state variants directly to `@layer components` utility classes** (e.g. `hover:cb-block` does nothing); compose state changes with Tailwind utilities or use the built-in hover rules on `.cb-action` / `.cb-neutral` / `.cb-sink` / `.cb-pop`.

### Typography & spacing

14. **DM Sans leads everywhere.** Body copy `14px/20px` weight `500`; controls `14px` bold (`700`, sm `13px`); card titles `16px`–`18px` bold (`tracking-[-0.02em]`); page `h1` `28px/32px` ExtraBold (`800`, `tracking-[-0.03em]`) paired with a `.cb-kicker` subtitle. Hero marketing headlines use `.cb-display`: `48px` on mobile, `78px` on desktop, ExtraBold, uppercase, `leading-[0.98]`.
15. **Small kickers, metadata, table column captions, shortcuts, and chart ticks use DM Mono Bold uppercase (`.cb-kicker` / `.cb-mono-tag`)** at `10px–11px` with `+0.06em` to `+0.08em` tracking. Numbers, amounts, and IDs use `.cb-figure` (`tabular-nums`); decimal cents use `.cb-cents`.
16. **Uppercase is reserved for `.cb-display` heroes, `.cb-kicker` / `.cb-mono-tag` labels, and `.cb-marquee` tickers.** Keep buttons, headings, and body copy in sentence case.
17. **Leave room for hard shadows.** Keep at least `10px–14px` between adjacent `.cb-block` elements so `4px` offset shadows never collide with neighbouring borders. Icons come from `lucide-react` at `16px` (`14px–15px` in `sm`/`xs` controls) with `strokeWidth={2.2}` to match the `2px` border weight.

---

## 4 · Restyle workflow

For every existing page in the user's app:

1. Capture a **before** screenshot (`1280×800`, light — and dark if the project has an active dark toggle or `prefers-color-scheme` switcher).
2. Swap `@/components/ui/<x>` imports to `@/components/citron/<x>` (exports and props stay shadcn-compatible; only update native callback signatures when switching e.g. `onChange` → `onCheckedChange`). Note that `Button` defaults to `type="button"`, so form submit buttons need `type="submit"`.
3. Replace ad-hoc card divs, custom stat boxes, hand-rolled charts, and pill badges with pack components (`Card`, `Kpi`, `BarChart` / `AreaChart` / `LineChart` / `DonutChart`, `Badge`, `Segment`, `Table`) and wrap page shells in `.cb-block bg-paper` on `bg-background`.
4. Apply §3 to any remaining custom CSS or Tailwind utilities, moving CSS Modules into Tailwind + pack tokens and deleting unused modules once clean.
5. Verify zero hard-coded hex colours, zero blurred shadows, zero console errors, and clean responsive stacking at `1280px` and `390px`. Capture **after** screenshots in the same viewport and present before/after pairs to the user.

Never change business logic, routes, API requests, form validation, copy, or ARIA relationships.

---

## 5 · Components (81 files, 85 components)

Import from `@/components/citron/<file>`. Detailed prop docs live in `docs/<file>.md` (generated from each component header).

| Category | Component | File | Exports (shadcn-compatible where shadcn has one) |
|---|---|---|---|
| Charts | Bar chart | `bar-chart` | `BarChart` (2px black-outlined bars, paper-deep muted bars lighting citron on latest/active, stacked `series`) |
| | Area chart | `area-chart` | `AreaChart` (2px top rule, single-series translucent citron fill over 2.5px miter stroke) |
| | Line chart | `line-chart` | `LineChart` (multi-series 2.5px miter strokes, 2px crosshair, square black-outlined vertex nodes) |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` |
| | Sparkline | `sparkline` | `Sparkline` (2px bottom baseline, 2.5px miter polyline, square black-outlined citron terminal node) |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip` (`.cb-overlay` card with mono title & square keys), `ChartTooltipKey` |
| | Composed chart | `composed-chart` | `ComposedChart` (`series` of `type: "bar" \| "line"`; framed 2px L-axes, `axis="right"`, `total`) |
| | Radar chart | `radar-chart` | `RadarChart` (bordered plot stage, black-ruled polygon/circle web, square vertex nodes, `axes`, `series`) |
| | Radial chart | `radial-chart` | `RadialChart` (`variant="rings" \| "gauge"`, 2px-outlined tracks, bold center figure, `legend`) |
| Data display | KPI card | `kpi` | `Kpi` (`label`, `value`, `delta`, `trend`, `tone="card" \| "gold"`, children), `KpiGroup` |
| | Data table | `data-table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell` (`mono`, `numeric`), `TableCaption` |
| | Timeline | `timeline` | `Timeline`, `TimelineItem` (2px horizontal black dividers, inline square black-bordered step markers) |
| | Kanban | `kanban` | `Kanban`, `KanbanColumn`, `KanbanCard` (paper-alt 2px lanes + `.cb-block` cards) |
| | List view | `list-view` | `ListView`, `ListItem` (`.cb-block` stack with 2px dividers and citron active/hover rows) |
| | Empty state | `empty-state` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyState` |
| | File tree | `file-tree` | `FileTree`, `FileTreeFolder`, `FileTreeFile` |
| | Avatar group | `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` |
| | Data grid | `data-grid` | `DataGrid`, types `DataGridColumn`, `DataGridSort` |
| | Action bar | `action-bar` | `ActionBar`, `ActionBarSeparator` |
| | Agenda | `agenda` | `Agenda`, types `AgendaEvent`, `AgendaColor` |
| | Carousel | `carousel` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| | Floating TOC | `floating-toc` | `FloatingToc`, type `TocItem` |
| | Holo card | `holo-card` | `HoloCard` (`maxTilt`, `sheen`, lifts from 4px to 6px modal shadow on hover) |
| | Hover card | `hover-card` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| | Item card | `item-card` | `ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction` |
| | Map | `map` | `Map`, type `MapMarker` |
| | Widget | `widget` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` |
| AI | Prompt input | `prompt-input` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` |
| | Chat message | `chat-message` | `ChatMessage` (`from="user" \| "assistant"`, citron vs white `.cb-block`), `ChatMessageActions`, `ChatMessageAction` |
| | Tool call | `tool-call` | `ToolCall` (`name`, `status`, `args`, `result`), type `ToolCallStatus` |
| | Chain of thought | `chain-of-thought` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep`, type `ChainOfThoughtStepStatus` |
| | Code block | `code-block` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses`, type `CodeTokenKind` |
| | Loading shimmer | `text-shimmer` | `TextShimmer`, `Skeleton` |
| | Chat attachment | `chat-attachment` | `ChatAttachments`, `ChatAttachment` (`56px` chip / `68px` image), `fileKind`, `formatBytes` |
| | Chat conversation | `chat-conversation` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` |
| | Chat list | `chat-list` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` |
| | Chat loader | `chat-loader` | `ChatLoader` (`variant="dots" \| "shimmer" \| "steps"`, square black-bordered pulse blocks) |
| | Chat sources | `chat-source` | `ChatSources`, `ChatSource` (`variant="chip" \| "inline"`, `.cb-overlay` preview card) |
| | Markdown | `markdown` | `Markdown` (zero-dependency React renderer with citron-headed tables & 2px black-framed quotes) |
| | Prompt suggestions | `prompt-suggestion` | `PromptSuggestions` (`variant="chips" \| "cards"`), `PromptSuggestion` |
| Forms | Button | `button` | `Button`, `buttonVariants` (`default` `.cb-action` · `secondary` `.cb-neutral` · `outline` · `ghost` · `destructive` `.cb-danger` · `link`; `40/36/44/30px` sizes) |
| | Input | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Checkbox | `checkbox` | `Checkbox` (`16×16px` square `rounded-none`, 2px border, citron checked fill) |
| | Radio cards | `radio-cards` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` |
| | Switch | `switch` | `Switch` (`48×24px` bordered pill track, `16px` bordered thumb) |
| | Slider | `slider` | `Slider` (`12px` bordered track, `20px` circular thumb with 2px offset shadow) |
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
| Feedback | Badge | `badge` | `Badge` (`default` · `secondary` · `success` · `warning` · `destructive` · `ink` · `outline`; `22px`, `2px` border, `5px` radius) |
| | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` |
| | Progress | `progress` | `Progress` (`16px` bordered bar with citron fill) |
| | Trend chip | `trend-chip` | `TrendChip` |
| | Rating | `rating` | `Rating` |
| | Number value | `number-value` | `NumberValue`, type `NumberValueFormat` |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Emoji reaction | `emoji-reaction` | `EmojiReactions`, `EmojiReactionButton`, `EmojiReactionAdd` |
| Overlays | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuShortcut`, … |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerContent`, type `EmojiPickerItem` |
| Layout | Card / Panel | `card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` |
| | Kbd | `kbd` | `Kbd` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

### Integration notes

- `cn()` (tailwind-merge) does not recognise custom shadow utilities like `shadow-cb-block` alongside `shadow-none`; override cleanly or omit the redundant utility.
- `Toaster` must be mounted once in the root layout before `toast.add()` displays anything; `templates/settings/page.tsx` mounts its own for standalone use — drop it if your root layout already provides one.
- `Alert` renders `role="alert"` by default; pass `role="note"` for static callouts (such as a Danger zone block).
- `SidebarProvider` wraps any layout that uses `<SidebarTrigger />`.

---

## 6 · Templates

`templates/` holds four complete pages importing only from `@/components/citron/*`.

| Template | Shows | Copy to (example) |
|---|---|---|
| `dashboard/page.tsx` | Two-panel `.cb-block bg-paper` app shell, 4 KPIs (2 `.cb-slab` citron lead tiles), revenue area chart + plan donut, searchable square-cut orders table with `48px` citron header, CSV export, new-order modal | `app/orders/page.tsx` |
| `assistant/page.tsx` | AI chat in the same shell: 240px conversation list, citron user blocks & white assistant blocks, collapsible tool call, square-node chain of thought, 56px attachments, bordered composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Workspace settings: stacked 22px-padded card blocks, 40px bordered inputs, citron-selected radio cards, 48×24 switches, coral-red danger zone with confirm modal, save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Single `.cb-block bg-paper` marketing page: solid 2px-ruled navbar, uppercase `.cb-display` hero, citron `.cb-marquee` customer ticker bar, 6-column live component bento, 2px-ruled footer | `app/page.tsx` (only if asked) |

---

## 7 · Done means

- Type-check and lint pass; the dev server shows zero console errors.
- Every restyled page has before and after screenshots (light, plus dark if the project switches themes).
- `git diff` contains presentation changes only (styles, classes, component imports, layout wrappers).

Licence: for use in your own and your clients' products. Do not resell or redistribute the pack itself. Fonts are SIL Open Font License (see `styles/citron/fonts/`).
