# Helios HUD — STYLE.md

UINice Open Design System (MIT) 41 · **cybernetic brutalist tactical HUD & telemetry console**.
Built on measured geometry from the Relic Interface System: zero border radius (`--radius: 0px`), 1.5px instrument frames, 45° chamfer cuts, four-corner reticle brackets, segmented LED meters, and dual-mode optics (obsidian void with 24px crimson wireframe grid in dark mode; cool drafting paper with 24px slate blueprint grid in light mode).

You are an AI coding agent. The user pasted a prompt asking you to restyle their project with this pack.
This file sits in the `uinice` skill at `.claude/skills/uinice/systems/helios-hud/`. The method is `.claude/skills/uinice/SKILL.md`.
Follow this file top to bottom. **Change only the look. Keep every feature, route, data source, handler and piece of copy exactly as it is.**

```
.claude/skills/uinice/systems/helios-hud/   ← this design system inside the uinice skill
├── README.md                               ← the look and the five rules
├── STYLE.md                                ← this file
├── choose.md · llms.txt · docs/            ← situation → component, index, one page per component
├── styles/helios/
│   ├── tokens.css                          ← Relic-measured --hh-* geometry, text-hh-* type ramp, light + dark tokens
│   ├── signature.css                       ← HUD geometry & telemetry primitives (.hh-primary, .hh-brackets, .hh-led, .hh-cut…)
│   └── fonts/                              ← Chakra Petch + Archivo Variable + Azeret Mono Variable (woff2, SIL OFL)
├── components/helios/                      ← 81 files, 85 components in 8 categories (§5), shadcn/ui-compatible, Base UI
└── templates/                              ← 4 bespoke HUD pages: dashboard · assistant · settings · landing
```

---

## 1 · Install

Do these once per project.

### 1.1 Check the stack

The pack expects **React 18+/19, Tailwind CSS v4, and a shadcn/ui-style `cn()` helper at `@/lib/utils`**.

- Next.js, Vite, React Router, TanStack Start, Astro (React islands) all work.
- No Tailwind v4 or no shadcn/ui yet → run `npx shadcn@latest init -d` first (adds Tailwind v4, `lib/utils.ts`, and `components.json`).
- Tailwind v3 → tell the user the pack needs Tailwind v4 and ask before upgrading. Do not upgrade silently.
- If the `@/` alias points somewhere else (check `components.json` → `aliases` or `tsconfig.json` → `paths`), use that location everywhere below and fix imports in the copied files.

### 1.2 Copy the files

| From (inside `.claude/skills/uinice/systems/helios-hud/`) | To |
|---|---|
| `styles/helios/` | next to your global stylesheet, e.g. `app/styles/helios/` (Next.js) or `src/styles/helios/` |
| `components/helios/` | your components alias folder, e.g. `components/helios/` or `src/components/helios/` |

Do **not** overwrite `components/ui/`. The user's existing shadcn components stay untouched and inherit Helios tokens automatically; move pages over to `components/helios/*` in §2.

Commit `.claude/skills/uinice/` with the project so every session and teammate's agent loads the skill. Add it to the linter ignore list (e.g. `globalIgnores([".claude/**"])` in `eslint.config.mjs`).

### 1.3 Wire up the styles

In the global stylesheet (the file containing `@import "tailwindcss"`), add two imports **right after** the existing `@import` lines:

```css
@import "tailwindcss";
@import "tw-animate-css";             /* keep whatever is already here */
@import "shadcn/tailwind.css";
@import "./styles/helios/tokens.css";    /* ← add */
@import "./styles/helios/signature.css"; /* ← add */
```

- `tokens.css` uses `html:root` and `html.dark` selectors so it wins over default `:root` / `.dark` blocks further down the file.
- If `@theme inline` in your global stylesheet binds `--font-sans` or `--font-mono` to another font, point them to `var(--hh-sans)` and `var(--hh-mono)`.
- If the root layout applies a hardcoded font class (e.g. `className={inter.className}`), remove it so bundled `Chakra Petch`, `Archivo Variable`, and `Azeret Mono Variable` apply cleanly.

### 1.4 Install dependencies

```sh
npm i @base-ui/react class-variance-authority lucide-react
```

Use the project's package manager (pnpm / yarn / bun) if a lockfile exists. Skip packages already installed.

### 1.5 Dark mode & Drafting light mode

- **Dark mode (`html.dark`)** is the signature cockpit: obsidian void (`#0b0708`), 24px crimson wireframe grid, and solar tactical gold (`#f5cc1b`, 12.8:1 AAA contrast with `#0b0708` ink).
- **Light mode (`html:root`)** is the technical drafting console: instrumentation paper (`#edf2f6`), 24px slate blueprint grid, and burnished brass-gold (`#8c6d00`, 5.15:1 AA+ contrast with `#ffffff` ink).
- Dark mode toggles via the `.dark` class on `<html>` (compatible with `next-themes` `attribute="class"`). Keep any existing theme toggle; do not invent one unless asked.

### 1.6 Check

Run `npx tsc --noEmit` and start the dev server. Verify zero console errors and zero horizontal scroll at 1280px and 375px before moving to page-by-page restyling.

---

## 2 · Restyle the pages

Go through every route the user has. For each page:

1. Screenshot it **before** editing (1280×800 and 375×812; dark and light if dark mode is active).
2. Swap imports from `@/components/ui/<x>` to `@/components/helios/<x>` using the inventory in §5. Component names, exports, props, `data-slot`, and keyboard navigation remain shadcn/Base UI compatible. Where a native checkbox/switch handler changes signature (`onChange` → `onCheckedChange`), adapt the callback while keeping the logic intact.
3. Replace hand-rolled SaaS containers with Helios HUD primitives (`Card`, `Widget`, `Panel`, `Kpi`, `Progress`, `Badge`, `DataTable`, HUD-framed charts).
4. Strip every shadcn default size, radius, shadow, and generic font class (`rounded-sm/md/lg/xl/2xl/full`, `text-xs/sm/base/lg`, `h-9`, `p-6`, `shadow-sm`) and replace with `--hh-*` tokens and `text-hh-*` type utilities (§3).
5. Align page structure to the nearest HUD template in `templates/` (§6) — eliminate generic SaaS "top bar + sidebar + rounded card wall" patterns.
6. Screenshot **after** in the same viewports and verify zero horizontal overflow (`scrollWidth <= innerWidth`).

Never alter user copy, routes, data fetching, state logic, validation, or ARIA semantics.

---

## 3 · Measured Relic Tokens & Visual System

Helios HUD replaces every shadcn sizing, spacing, radius, and typography default with values measured directly from the Relic Interface System `.fig` specification. All tokens live in `styles/helios/tokens.css`.

### 3.1 Geometry, Control & Spacing Tokens (`--hh-*` vs shadcn defaults)

| Token | Value | Tailwind v4 Usage | Role | shadcn Default Replaced |
|---|---|---|---|---|
| `--hh-frame` | `1.5px` | `border-(length:--hh-frame)` | Panel, input, and button outer frames | `1px` (`border`) |
| `--hh-hair` | `1px` | `border-(length:--hh-hair)` | Internal hairline dividers and table rules | `1px` |
| `--hh-rail` | `3px` | `h-(--hh-rail)` | Active horizontal tab rails, panel top rails | none |
| `--hh-cut-xs` | `4px` | `[--hh-c:var(--hh-cut-xs)]` | Micro chamfer cut (small badges, chips) | `rounded-sm` (4px) |
| `--hh-cut-sm` | `6px` | `[--hh-c:var(--hh-cut-sm)]` | Button and action chamfer cut (`.hh-primary`, `.hh-raised`) | `rounded-md` (6px) |
| `--hh-cut` | `9px` | `[--hh-c:var(--hh-cut)]` | Default chamfer panel cut (`.hh-cut`, `.hh-chamfer-panel`) | `rounded-lg` (8px) |
| `--hh-cut-lg` | `12px` | `[--hh-c:var(--hh-cut-lg)]` | Hero & featured container chamfer | `rounded-xl` (12px) |
| `--hh-ctl-xs` | `20px` | `h-(--hh-ctl-xs)` | Hex badges, micro pills, switch tracks | badge ~22px |
| `--hh-ctl-sm` | `26px` | `h-(--hh-ctl-sm)` | Small buttons, segment well cells, icon chips | `h-8` (32px) |
| `--hh-ctl` | `34px` | `h-(--hh-ctl)` | Default buttons, inputs, selects, nav items, table rows | `h-9` (36px) |
| `--hh-ctl-md` | `36px` | `h-(--hh-ctl-md)` | Double-chamfered primary override button | — |
| `--hh-ctl-chip` | `38px` | `h-(--hh-ctl-chip)` | Hero spec chips, filter channel chips, tab bars | — |
| `--hh-ctl-lg` | `52px` | `h-(--hh-ctl-lg)` | Hero CTA triggers and large command buttons | `h-10` (40px) |
| `--hh-pad-chip` | `14px` | `px-(--hh-pad-chip)` | Input, chip, and table cell horizontal padding | `px-3` (12px) |
| `--hh-pad-ctl` | `20px` | `px-(--hh-pad-ctl)` | Button horizontal padding | `px-4` (16px) |
| `--hh-pad-tile` | `20px` | `p-(--hh-pad-tile)` | Compact tiles (270×140 KPI, widget body, list tiles) | `p-6` (24px) |
| `--hh-pad-panel` | `32px` | `p-(--hh-pad-panel)` | Large instrument panels and dialogs | `p-6` (24px) |
| `--hh-pad-page` | `40px` | `p-(--hh-pad-page)` | Desktop outer page gutter | `p-6` / `p-8` |
| `--hh-gap-led` | `6px` | `gap-(--hh-gap-led)` | LED cell gap, icon-to-label gap, micro stacks | `gap-2` (8px) |
| `--hh-gap-chip` | `14px` | `gap-(--hh-gap-chip)` | Chip strips and form control spacing | `gap-4` (16px) |
| `--hh-gap-btn` | `16px` | `gap-(--hh-gap-btn)` | CTA pairs, panel grids, section columns | `gap-6` (24px) |
| `--hh-led-h` / `--hh-led-w` | `8px` / `36px` | `h-(--hh-led-h)` + `.hh-led` | Hardware LED meter cell dimensions | `h-2 rounded-full` |
| `--hh-dot` | `7px` | `size-(--hh-dot)` / `.hh-dot` | Square status indicator dot | rounded `size-2` |
| `--hh-tick` | `9px` | `w-(--hh-tick)` | Corner reticle bracket length | none |
| `--hh-rail-w` | `248px` | `w-(--hh-rail-w)` | Left HUD navigation rail width | sidebar 256px |
| `--hh-readout-w` | `320px` | `w-(--hh-readout-w)` | Right intel / readout column width | — |
| `--radius` | `0px` | `rounded-none` | Global base radius (always square or chamfered) | `0.5rem`–`0.75rem` |

### 3.2 Typography Ramp (`text-hh-*`, registered in `@theme inline`)

Three SIL OFL fonts are bundled locally in `styles/helios/fonts/` (`Chakra Petch`, `Archivo Variable`, `Azeret Mono Variable`). Never use `text-xs`, `text-sm`, `text-base`, `text-lg`, or arbitrary `text-[12px]`.

| Utility | Size | Line Height | Font Family | Role |
|---|---|---|---|---|
| `text-hh-micro` | `8.5px` | `1` | `font-hh-mono` | Table column headers, chart axis ticks, group kickers (`// GROUP`), badge micro tags |
| `text-hh-meta` | `9.5px` | `1.35` | `font-hh-mono` | Timestamps, coordinates, node metadata, helper text, chart legends |
| `text-hh-label` | `10.5px` | `1` | `font-hh-mono` | KPI labels, form labels, placeholders, widget titles, status marquee |
| `text-hh-ctl` | `11px` | `1` | `font-hh-mono` | Buttons, tabs, nav links, segment items, numeric table cells |
| `text-hh-body` | `13px` | `1.55` | `font-hh-sans` / `mono` | Body copy, input text, card titles (`font-hh-display`), prose, logs |
| `text-hh-read` | `16px` | `1.15` | `font-hh-display` / `mono` | Dialog/sheet titles, sub-metrics, readout strip values |
| `text-hh-lead` | `17px` | `1.5` | `font-hh-sans` | Hero lead copy and page summary descriptions |
| `text-hh-section` | `22px` | `34px` (`+0.04em`) | `font-hh-display` | Numbered section headings (`[01] TELEMETRY ARCHITECTURE`) |
| `text-hh-h2` | `28px` | `1.05` | `font-hh-display` | Major view headings and sub-hero titles |
| `text-hh-metric` | `36px` | `1` | `font-hh-display` / `mono` | Primary 270×140 KPI numeric readouts (`tabular-nums`) |
| `text-hh-h1` | `44px` | `1` | `font-hh-display` | Console view headers and mobile cover headline |
| `text-hh-display` | `82px` | `0.92` | `font-hh-display` | Desktop HUD landing cover headline |

### 3.3 Color Tokens (Dark Cockpit vs Light Drafting Console)

Never hardcode hex values or `rgb()` inside components — always reference semantic classes (`bg-card`, `text-muted-foreground`, `border-border`, `text-(--hh-brand-text)`, `text-cyan`, `text-success`, `text-destructive`, `var(--chart-1…5)`).

| Role | Token | Dark (`html.dark`) | Light (`html:root`) | Usage |
|---|---|---|---|---|
| Canvas | `--background` / `--hh-canvas` | `#0b0708` | `#edf2f6` | Base backdrop under 24px `.hh-hud-grid` |
| Panel Surface | `--card` | `#120c0e` | `#f9fbfd` | Framed HUD panels, KPIs, tables, inputs |
| Floating Overlay | `--popover` | `#170f12` | `#ffffff` | Dialogs, sheets, menus, tooltips, toasts |
| Recessed Surface | `--hh-surface-2` / `--hh-surface-3` | `#191014` / `#24161c` | `#e3ebf1` / `#d4e0e9` | Table headers, footers, icon chips, unlit LEDs |
| Primary Ink | `--foreground` | `#f2eef0` | `#0f1720` | Headlines, body text, active readouts |
| Secondary Ink | `--muted-foreground` | `#9b8990` | `#4c5d6e` | Channel labels, timestamps, axis ticks |
| Faint Ink | `--hh-faint` | `#78646c` | `#677a8c` | Placeholders, `//` prefixes, disabled markers |
| Frame Border | `--border` / `--hh-sheet-line` | `#3b1923` / `#451d2a` | `#b6c6d4` / `#a9bccd` | Hairlines and 1.5px panel frames |
| Control Border | `--input` | `#542433` | `#8fa5b8` | Inputs, outline buttons, inactive switches |
| Primary Gold | `--primary` / `--hh-brand-text` | `#f5cc1b` / `#fae06b` | `#8c6d00` / `#725800` | Override CTAs, active rails, primary chart channel |
| Primary Wash | `--hh-soft` / `--hh-soft-foreground` | `#29200a` / `#fae06b` | `#f6eed4` / `#5e4800` | `.hh-selected` rows, active highlights |
| Signal Cyan | `--hh-cyan` / `--hh-cyan-soft` | `#22e2ee` / `#0a262b` | `#0284a8` / `#dff4fa` | Secondary telemetry, AI core rail, corner reticles |
| Signal Emerald | `--hh-success` / `--hh-success-soft` | `#24e38c` / `#0a2419` | `#0d8a55` / `#dbf4e8` | Synchronized lock, nominal status, positive deltas |
| Signal Crimson | `--destructive` / `--hh-danger-fill` | `#f43f5e` / `#e11d48` | `#c8233a` / `#c8233a` | Peak threshold breaches, critical logs, abort keys |
| Code Terminal | `--hh-code-bg` / `--hh-code-fg` | `#080506` / `#f2eef0` | `#0e090b` / `#f1eef0` | Obsidian terminal surface in both light and dark modes |
| Wireframe Grid | `--hh-grid-line` | `rgb(192 42 72 / 0.14)` | `rgb(138 162 182 / 0.24)` | 24px technical coordinate backdrop |
| Overlay Shadow | `--hh-overlay-shadow` | `4px 4px 0 0 #000000f2` | `4px 4px 0 0 #0f172030` | Zero-blur hard offset shadow for floating popovers only |

### 3.4 Signature CSS Primitives (`styles/helios/signature.css`)

| Class | Anatomy & Role |
|---|---|
| `.hh-primary` | Double 45° chamfer (TL + BR 6px) primary override button, Chakra Petch bold uppercase, inner border |
| `.hh-raised` | Single 45° chamfer (BR 6px) secondary console key with 1.5px frame and diagonal bevel accent |
| `.hh-cut` / `.hh-cut-2` / `.hh-cut-tl` | 45° polygon clips (TR+BL / TL+BR / TL only); size controlled by `--hh-c` (default 9px). Never put on floating overlays with shadows |
| `.hh-brackets` | Four 9px×1.5px corner reticle ticks (gold top, cyan bottom); composes cleanly with `border-(length:--hh-frame)` |
| `.hh-rail-top` | 3px top accent bar inset 8px from left/right; colour via `[--hh-rail-c:…]` |
| `.hh-led` | Segmented LED bar background (36px lit cells, 6px gaps) paired with `h-(--hh-led-h)` and `[--hh-led-c:…]` |
| `.hh-dot` | 7px square inline status mark (`currentColor`) |
| `.hh-glow` | Subtle 16px text glow in dark mode only for emphasised telemetry marks |
| `.hh-bracket-label` | Wraps text with dimmed `[` and `]` glyphs (`LIVE` → `[ LIVE ]`) |
| `.hh-scan` | 1px horizontal CRT scanline overlay (4px pitch) for radar, map, and standby viewports |
| `.hh-cell` | Telemetry readout cell with 1px left rule and automatic 9.5px uppercase mono first-child label |
| `.hh-chamfer-panel` / `.hh-sheet` / `.hh-gold` | Legacy/featured HUD containers (chamfered panel, unclipped bezel, gold hero tile) |
| `.hh-hud-grid` / `.hh-viewport-frame` | 24px wireframe coordinate grid and 4-corner dashed tactical viewport bezel |
| `.hh-badge-hex` / `.hh-icon-chip` | Double-angled 20px hex status tag and 28×28 framed square icon tile |
| `.hh-field` / `.hh-selected` / `.hh-track` | Focus-locking console input frame, full-frame gold selected row, and segmented channel well |
| `.hh-radar-sweep` / `.hh-ping` / `.hh-shimmer` | Tactical animations (all disabled automatically under `prefers-reduced-motion: reduce`) |

---

## 4 · Design Rules

### Actions & Selection
1. **Button hierarchy**: `default` (`.hh-primary` double-chamfer gold) appears once per screen region. All other actions use `secondary` (`.hh-raised`), `outline` (1.5px frame + `.hh-brackets`), or `ghost` (bottom 1.5px gold underline on hover). Destructive actions use `variant="destructive"` (`.hh-cut-2` crimson) inside a hazard zone and confirm via `Dialog`.
2. **Selection state**: Active navigation rows, list items, table rows, and radio cards lock with a **warm amber wash + full 1.5px primary perimeter border + bold text** (`.hh-selected` or `border-primary bg-soft shadow-[inset_0_0_0_var(--hh-frame)_var(--primary)]`) — never shadcn's `ring-2`, soft grey pills, or vertical left accent bars.
3. **No left vertical accent bars (不用左侧竖条)**: Never place colored or emphasized vertical bars along the left edge of navigation items, cards, alerts, toasts, blockquotes, list rows, timelines, or inputs (no `border-left` / `border-inline-start` accent strips, no `::before` / `::after` left bars, no `inset Xpx 0 0` left shadows, no gradient hard-edge left stripes, and no right-edge or corner-hugging synonym variants). Express selection, status, and hierarchy with Helios HUD's native vocabulary: full 1.5px perimeter frames, `.hh-brackets` corner reticles, `.hh-dot` 7px square beacons, amber/channel surface washes, bold weight, icon/text colour shifts, and `[ BRACKET ]` / `//` prefixes.

### Surfaces, Geometry & Overlays
4. **Zero border radius**: Every element uses `rounded-none`. Avatars, checkboxes, switch tracks/thumbs, dots, and bar chart columns are square or 45° chamfered.
5. **Panel framing**: Containers use `border-(length:--hh-frame)` with `.hh-brackets` or `.hh-rail-top`, a mono header band (`CH-01 // LABEL` left, `[STATUS]` right) separated from content by a 1px hairline (`border-(length:--hh-hair)`). Never use `shadow-sm` on cards.
6. **Overlays never clip shadows**: `Dialog`, `Sheet`, `DropdownMenu`, `ContextMenu`, `Command`, `Select` popups, `HoverCard`, `Tooltip`, and `Toast` use `bg-popover`, `border-(length:--hh-frame)`, `.hh-brackets`, and `shadow-hh-overlay` — never `.hh-cut` clip-path.

### Typography, Status & Data Visualization
7. **Mono `//` labels and tabular numbers**: Every section kicker, group label (`// GROUP`), timestamp, coordinate, table header, and numeric readout uses `font-hh-mono uppercase tracking-[0.06em]` and `tabular-nums`.
8. **Status markers**: Always combine a 7px square `.hh-dot` or full channel-coloured frame with an uppercase mono label or `.hh-bracket-label`. Never communicate status with colour alone.
9. **HUD-framed charts**: Every chart sits inside a 1.5px `.hh-brackets` telemetry frame with a mono top readout strip (channel ID, active metric, unit), 1px dashed gridlines (`strokeDasharray="2 4"`), `text-hh-micro` mono axis ticks, crosshair hover cursor, and square data markers/zero-radius bars.
10. **Input housings**: Console fields are 34px tall (`h-(--hh-ctl)`), 1.5px framed, with 14px horizontal padding, optional 1px-ruled prefix cells (`InputGroup`), uppercase mono placeholders, and a full-perimeter primary gold frame lock on focus (crimson full frame + subtle tint on `aria-invalid`).

---

## 5 · Component Inventory (81 Files · 85 Components)

Import from `@/components/helios/<file>`. Detailed usage and variants live in `docs/<file>.md` (generated from each component header).

| Category | Component | File | Key Exports |
|---|---|---|---|
| Charts | Area chart | `area-chart` | `AreaChart` (HUD readout frame, dashed grid, square active marker) |
| | Bar chart | `bar-chart` | `BarChart` (0px-radius bars, HUD frame, current highlight or stacked) |
| | Line chart | `line-chart` | `LineChart` (multi-series, dashed baseline, crosshair cursor, square markers) |
| | Donut chart | `donut-chart` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` |
| | Composed chart | `composed-chart` | `ComposedChart` (0px bars + lines, optional right axis, HUD frame) |
| | Radar chart | `radar-chart` | `RadarChart` (reticle grid, square vertices, mono axis labels) |
| | Radial chart | `radial-chart` | `RadialChart` (`rings` / `gauge`, tabular readout center) |
| | Sparkline | `sparkline` | `Sparkline` (compact hairline strip with live square endpoint) |
| | Chart tooltip | `chart-tooltip` | `ChartTooltip`, `ChartTooltipKey` (unclipped bracketed readout) |
| | Map | `map` | `Map`, `MapMarker` (viewport frame, scanlines, crosshair pins, coord bar) |
| Data Display | KPI tile | `kpi` | `Kpi` (270×140 Relic tile, 10.5px label, 7px `.hh-dot` beacon, 36px metric), `KpiGroup` |
| | Data table | `data-table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow` (34px), `TableHead`, `TableCell` (`mono`, `numeric`), `TableCaption` |
| | Data grid | `data-grid` | `DataGrid`, `DataGridColumn`, `DataGridSort` (sort, `.hh-selected`, pager) |
| | List view | `list-view` | `ListView`, `ListItem` (34px+ hairline rows, hover wash + `.hh-selected`) |
| | Timeline | `timeline` | `Timeline`, `TimelineItem` (square nodes, hairline bus) |
| | Agenda | `agenda` | `Agenda`, `AgendaEvent`, `AgendaColor` (mono time column, 7px `.hh-dot` beacons) |
| | Kanban | `kanban` | `Kanban`, `KanbanColumn`, `KanbanCard` (`.hh-rail-top` bays, `.hh-brackets` cards) |
| | Item card | `item-card` | `ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction` |
| | Empty state | `empty-state` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyState` |
| | File tree | `file-tree` | `FileTree`, `FileTreeFolder`, `FileTreeFile` (hairline guide rails, `.hh-selected`) |
| | Avatar | `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` (square / `.hh-cut`) |
| | Action bar | `action-bar` | `ActionBar`, `ActionBarSeparator` |
| | Carousel | `carousel` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| | Floating TOC | `floating-toc` | `FloatingToc`, `TocItem` (sticky `// INDEX` rail) |
| | Holo card | `holo-card` | `HoloCard` (tactical tilt telemetry card) |
| | Hover card | `hover-card` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| | Widget | `widget` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` |
| AI & Dispatch | Chat conversation | `chat-conversation` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` |
| | Chat list | `chat-list` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` |
| | Chat message | `chat-message` | `ChatMessage` (hairline log rows, gold/cyan `.hh-dot` callsign + tint), `ChatMessageActions`, `ChatMessageAction` |
| | Chat attachment | `chat-attachment` | `ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes` |
| | Chat loader | `chat-loader` | `ChatLoader` (LED/square beacon pulse) |
| | Chat source | `chat-source` | `ChatSources`, `ChatSource` (`[01]` cyan-indexed citation chips) |
| | Chain of thought | `chain-of-thought` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep` |
| | Tool call | `tool-call` | `ToolCall` (`// TOOL`, bracketed status, obsidian JSON panes) |
| | Prompt input | `prompt-input` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` |
| | Prompt suggestion | `prompt-suggestion` | `PromptSuggestions`, `PromptSuggestion` (38px channel quick-command chips) |
| | Code block | `code-block` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment` |
| | Markdown | `markdown` | `Markdown` (Chakra Petch headings, mono inline chips, obsidian code blocks) |
| | Text shimmer | `text-shimmer` | `TextShimmer`, `Skeleton` |
| Forms | Button | `button` | `Button`, `buttonVariants` (`default`, `secondary`, `ghost`, `outline`, `destructive`, `link`; `xs`/`sm`/`default`/`lg`/`icon*`) |
| | Input | `input` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` |
| | Select | `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` |
| | Native select | `native-select` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` |
| | Inline select | `inline-select` | `InlineSelect`, `InlineSelectTrigger` |
| | Checkbox | `checkbox` | `Checkbox` (square 1.5px gold-fill instrument box) |
| | Checkbox button group | `checkbox-button-group` | `CheckboxButtonGroup`, `CheckboxButton` (`button` / `card`) |
| | Radio cards | `radio-cards` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` |
| | Switch | `switch` | `Switch` (0px illuminated hardware rocker) |
| | Slider | `slider` | `Slider` (LED-scaled linear gain fader, square thumb) |
| | Number stepper | `number-stepper` | `NumberStepper` (34px framed console dial) |
| | Drop zone | `drop-zone` | `DropZone` (`.hh-viewport-frame` payload bay) |
| | Cell | `cell` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` |
| | Rich text editor | `rich-text-editor` | `RichTextEditor` (34px console toolbar + framed canvas) |
| Navigation | Navbar | `navbar` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` |
| | Sidebar | `sidebar` | `SidebarProvider`, `Sidebar` (`--hh-rail-w` 248px), `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel` (`// GROUP`), `SidebarItem` (34px), `SidebarFooter`, `useSidebar` |
| | App layout | `app-layout` | `AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent` |
| | Tabs | `tabs` | `Tabs`, `TabsList` (`default` / `line` / `well`), `TabsTrigger`, `TabsContent`, `tabsListVariants` |
| | Segment | `segment` | `Segment`, `SegmentItem` |
| | Stepper | `stepper` | `Stepper`, `StepperItem` |
| | Pagination | `pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| | Breadcrumb | `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| | Command | `command` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator` |
| | Context menu | `context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuShortcut`, … |
| Feedback | Badge | `badge` | `Badge`, `badgeVariants` (`default`, `success`, `warning`, `destructive`, `ink`, `outline`; `dot`) |
| | Alert | `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` |
| | Toast | `toast` | `Toaster`, `toast`, `ToastCard` |
| | Progress | `progress` | `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue` (`.hh-led`) |
| | Trend chip | `trend-chip` | `TrendChip` |
| | Rating | `rating` | `Rating` (precision instrument pips) |
| | Number value | `number-value` | `NumberValue` (tabular mono + `.hh-cents`) |
| | Pressable feedback | `pressable-feedback` | `PressableFeedback` |
| | Emoji reaction | `emoji-reaction` | `EmojiReactions`, `EmojiReactionButton`, `EmojiReactionAdd` |
| Overlays | Dialog | `dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` |
| | Sheet | `sheet` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` |
| | Dropdown menu | `dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuShortcut`, … |
| | Tooltip | `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |
| | Emoji picker | `emoji-picker` | `EmojiPicker`, `EmojiPickerContent` |
| Layout | Card / Panel | `card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` |
| | Kbd | `kbd` | `Kbd` |
| | Resizable | `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |

---

## 6 · Four Bespoke Tactical HUD Templates

`templates/` ships four complete pages using only `@/components/helios/*`. None of them use the generic shadcn "top bar + sidebar + rounded card wall" pattern; every template adapts cleanly down to 375px with zero horizontal overflow.

| Template | HUD Layout Architecture | Reference For |
|---|---|---|
| `templates/dashboard/page.tsx` | **Telemetry Operations Deck**: 24px top status marquee (`LOCK \| AES-256-GCM \| 4ms`), F1–F5 channel tab strip (`F1 OVERVIEW`, `F2 BUFFERS`, `F3 THREATS`, `F4 AUDIT`, `F5 CORE`) replacing the traditional sidebar, 3-column desktop deck (left vertical 270×140 KPI stack, center bracketed waveform viewport with crosshair coordinate header, right live timestamped event log stream), followed by a full-width LED harmonics rack and a 34px-row forensic ledger table. | Command dashboards, observability, ops decks |
| `templates/assistant/page.tsx` | **Comms Dispatch Terminal**: Top status bar, narrow left channel index (`ChatList`), center hairline-divided comms log (timestamp slot + callsign `OPR` / `AI-7` + message body, zero rounded chat bubbles), right intelligence rail (cited sources, `ToolCall` payload trace, `ChainOfThought` inference trace), and bottom `>` command line console with mode chips and primary transmit trigger. | AI copilots, dispatch terminals, agent consoles |
| `templates/settings/page.tsx` | **MFD Parameter Matrix**: Top status bar, sticky left `[01]`–`[05]` section index, hairline-separated parameter rows (left label & description, right control, live mono current value — zero rounded cards), sticky `N PARAMS MODIFIED` commit strip with Discard / Apply actions, and a hazard-striped danger zone with confirmation `Dialog`. | Hardware calibration, MFD configs, system settings |
| `templates/landing/page.tsx` | **HUD Command Cover**: Top telemetry status strip, 82px Chakra Petch display hero with coordinate micro-text and 17px lead paired with an animated orbital radar/reticle SVG, four 38px spec chips (14px gap), 52px CTA pair (16px gap), 270×140 metric tiles, `[01]` / `[02]` numbered sections with 22px headings, hairline capability matrix (no bento card grid), and bottom status bar. | Technical product covers, developer kits, launch decks |

---

## 7 · Done Means

- `npx tsc --noEmit` passes with zero errors; browser console shows zero runtime warnings or errors.
- No residual shadcn defaults (`rounded-sm/md/lg/xl/2xl/full`, `text-xs/sm/base/lg`, `h-9`, `p-6`, `shadow-sm`) or hardcoded hex/`rgb()` values remain in restyled views.
- Both desktop (1280px) and mobile (375px) viewports in light and dark modes have `scrollWidth <= innerWidth`.
- Animations respect `prefers-reduced-motion: reduce`.

Licence: for use in your own and your clients' products. Do not resell or redistribute the pack itself. Bundled fonts are SIL Open Font License 1.1 (see `styles/helios/fonts/`).
