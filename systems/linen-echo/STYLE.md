# Linen Echo

> Pure-linen acoustic and curatorial workbench design system · **Crisp `#FFFFFF` canvas, `#FAFAFA` 256px sidebar rail, `#0F0F10` near-black studio ink, translucent black hairlines (`0.075` / `0.10`), 3-layer and 6-layer `6%` optical ring shadows, `26px` floating capsule composers, `40px` rounded-square quick-action tiles, `4px`-track solid-dot sliders, `42px` ink-underlined tabs, and `40px` chevron-trailing selector rows**.
>
> Component folder: `linen` (`@/components/linen/<name>`) · Prefix: `--le-*` / `.le-*` · 81 component files · 4 museum audio-guide templates · Light + Dark.

---

## 1. Visual Philosophy & Positioning

Linen Echo is built for calm, precision-driven creative and audio production desks where written copy, spoken pacing, and subtle acoustic controls share the stage without visual noise. Like unbleached woven linen stretched tightly over a light table, the interface stays almost completely monochrome: pure white surfaces (`#FFFFFF`), a softly stepped `#FAFAFA` navigation rail, near-black primary ink (`#0F0F10`), and translucent black borders that adapt naturally over subtle tonal shifts.

Color enters the workspace only in two disciplined places:
1. **Media and atmospheric covers** — pure-CSS gradient artwork thumbnails, narrator avatar discs, and exhibition spotlights (`--le-cover-amber`, `--le-cover-slate`, `--le-cover-sage`, `--le-cover-rose`, `--le-cover-ink`).
2. **Functional micro-signals** — restrained `#007AFF` focus rings and explicit text links, plus soft-tinted semantic alerts and trend deltas (`--le-ok`, `--le-warn`, `--le-bad`).

### How Linen Echo differentiates within the monochrome neutral family

Existing neutral packs occupy distinct territories: dense flat-bordered developer consoles (`8px` gray frames), zero-radius museum white-cube layouts, warm grain-textured paper decks, frosted liquid-glass panes, and pure-black dark-first bitfields. Linen Echo establishes a separate structural grammar built on four verifiable traits:
- **Multi-tier concentric rounding** (`6px` keycaps → `8px` sidebar items and quick chips → `10px` buttons and selector rows → `12px` search fields and `40px` icon tiles → `14px` menus → `16px` workbench cards → `18px` command palettes → `24px` showcase banners → `26px` prompt capsules → `9999px` circular orbs, switches, and sliders).
- **Optical ring micro-elevation instead of blurred drop shadows**: containers rest on `0 0 0 1px rgba(0, 0, 0, 0.06)` ringed by tight `-0.5px` / `-1.5px` spread layers, expanding smoothly to a calibrated 6-layer shadow stack on dialogs, popovers, and command palettes.
- **Acoustic workbench defaults on core controls**: `<Tabs>` defaults to `42px` ink-underlined text tabs rather than gray pill trays; `<Slider>` defaults to a `4px` full-pill track with a borderless `12px` solid `#2E2E2E` circle thumb; `<SelectTrigger>` defaults to a `40px` chevron-trailing settings row; `<PromptInput>` defaults to a `52px` `26px`-radius floating capsule with a `36px` circular send orb.
- **Crisp 75ms / 100ms / 150ms studio response**: interactive controls respond immediately on `cubic-bezier(0.4, 0, 0.2, 1)` without sluggish bounce or ornamental blur.

---

## 2. Installation & Setup

### Step 1 · Copy styles and fonts

Place `styles/linen/tokens.css`, `styles/linen/signature.css`, and `styles/linen/fonts/` into your application (for example `src/styles/linen/`). All three bundled font families carry SIL Open Font License 1.1 (`*-OFL.txt` next to each `.woff2`):

- `SchibstedGrotesk-Variable-latin.woff2` (`Schibsted Grotesk`, weights 400–700)
- `Inter-Variable-latin.woff2` (`Inter`, weights 100–900)
- `FragmentMono-Regular-latin.woff2` (`Fragment Mono`, weight 400)

Import both stylesheets in your root CSS entry after Tailwind CSS v4:

```css
@import "tailwindcss";
@import "./styles/linen/tokens.css";
@import "./styles/linen/signature.css";
```

### Step 2 · Copy components

Copy `components/linen/*.tsx` into `src/components/linen/` and ensure `@/lib/utils` exports `cn(...inputs)`. Required runtime packages:

```bash
npm install @base-ui/react class-variance-authority lucide-react
```

### Step 3 · Theme switching

Light mode is active by default on `html:root`. Dark mode activates whenever `.dark` or `[data-theme="dark"]` is set on `<html>` (or any wrapper container), inverting the canvas cleanly to `#0F0F10`, the sidebar rail to `#171717`, and translucent black hairlines to crisp white alpha seams (`rgba(255, 255, 255, 0.075)` / `0.12`).

---

## 3. Measured, Not shadcn (Core Dimensions & Tokens)

Every dimension, border opacity, shadow layer, font size, and transition duration in Linen Echo is calibrated directly from live-rendered workspace measurements rather than generic framework defaults.

| Dimension / Token | Linen Echo Measured Value | Token / Utility Class | Avoided Default |
|---|---|---|---|
| Primary Canvas | `#FFFFFF` (Dark `#0F0F10`) | `--background` / `bg-background` | Tinted gray canvas |
| Sidebar Rail | `#FAFAFA` (Dark `#171717`), width `256px` | `--le-rail` / `.le-rail` / `w-[256px]` | Generic `w-64 bg-muted` |
| Top Header Bar | Height `52px`, `1px` `rgba(0,0,0,0.075)` bottom rule | `--le-topbar-h` / `.le-topbar` | `h-14 border-b` |
| Primary Ink | `#0F0F10` (Dark `#FFFFFF`) | `--foreground` / `--le-ink` | `#09090b` |
| Secondary / Tertiary Text | `rgba(0,0,0,0.53)` / `rgba(0,0,0,0.44)` | `--le-muted` / `--le-faint` | Flat opaque gray |
| Hover & Active Wash | `rgba(0,0,0,0.043)` (Dark `rgba(255,255,255,0.055)`) | `--le-wash` / `bg-(--le-wash)` | Opaque `bg-accent` |
| Hairline Divider / Control Edge | `1px rgba(0,0,0,0.075)` / `1px rgba(0,0,0,0.10)` | `--le-hair` / `--le-edge` | `border-border` |
| Focus & Explicit Link Blue | `#007AFF` (Dark `#3B9AFF`) | `--le-focus-blue` / `.le-focus` | Thick `ring-3` |
| Optical Ring Card Shadow | `0 0 0 1px rgba(0,0,0,0.06)`, `0 1px 1px -0.5px`, `0 3px 3px -1.5px` | `--le-shadow-ring` / `.le-ring-card` | `shadow-xs` / `shadow-sm` |
| Floating Overlay Shadow | 6-layer `rgba(0,0,0,0.06→0.04)` stack up to `24px -12px` | `--le-shadow-float` / `.le-float-6` | `shadow-md` / `shadow-lg` |
| Display Hero / Page Heading | `28px/36px 400 -0.21px` · `24px/30px 400 -0.15px` | `.le-display-hero` / `.le-display-page` | `text-2xl font-bold` |
| Primary UI / Utility Copy | `14px/20px 500` · `13px/20px 500` · `13px/18px 400` | `text-[14px]` / `text-[13px]` | `text-sm` |
| Caption & Keycap Copy | `12px/16px 400/500 +0.03px` · `11px` mono | `.le-kicker` / `font-le-mono` | `text-xs` |
| Primary / Utility Button | `h-[36px] rounded-[10px] px-[12px]` · `h-[32px] rounded-[10px] px-[10px]` | `Button` default / `outline` `sm` | `h-9 px-4 rounded-md` |
| Circular Action Orb | `36px × 36px`, `rounded-full`, `#0F0F10` fill | `.le-orb-btn` / `size="icon"` | Square icon button |
| Quick-Entry Icon Tile | `40px × 40px`, `rounded-[12px]`, white + ring shadow | `.le-tile-40` | Generic icon box |
| Standard Field / Search Trigger | `h-[40px] rounded-[12px]` · `h-[32px] w-[256px] rounded-[12px]` | `Input` / `.le-search-pill` | `h-9 rounded-md` |
| Floating Capsule Composer | `min-h-[52px] rounded-[26px]` + 3-layer ring | `.le-capsule` / `PromptInput` | Flat bottom textarea |
| Inspector Chevron Selector | `min-h-[40px] rounded-[10px] px-[12px]` + trailing `›` | `.le-chevron-row` / `SelectTrigger` | `h-9` dropdown |
| Default Text Tabs | `h-[42px]`, `1.5px` near-black bottom underline | `.le-tab-ink` / `Tabs` default | Gray pill tablist |
| Compact Segmented Toggle | `32px` outer wash track (`9px`), `28px` white pill (`7px`) | `.le-seg-track` / `.le-seg-pill` | `p-[3px] rounded-lg` |
| Acoustic Slider | `4px` full-pill `10%` rail + `12px` solid `#2E2E2E` dot | `.le-slider-track` / `.le-slider-dot` | `h-1.5` + bordered `size-4` |
| Toggle Switch | `36px × 20px` full-pill track, `16px × 16px` white thumb | `Switch` | `w-8 h-[1.15rem]` |
| Motion Timing | `75ms` controls · `100ms` icons · `150ms` panels | `--le-dur-fast` / `--le-ease` | `duration-150 transition-all` |

---

## 4. Typography & Open-Source Font Architecture

Linen Echo pairs three SIL OFL 1.1 typefaces tuned for quiet editorial legibility and exact tabular alignment:

1. **Display — `Schibsted Grotesk`** (`--le-display`): Selected as the open-source neo-grotesque display voice for headlines (`28px/36px 400 -0.21px`, `24px/30px 400 -0.15px`, `18px/26px 500 -0.045px`). Unlike heavy geometric display faces, `Schibsted Grotesk` holds calm modernist proportions, open apertures, and composed horizontal rhythm at Regular `400` weight — allowing page titles and KPI figures to feel authoritative without shouting.
2. **UI & Prose — `Inter`** (`--le-sans`): Drives all navigation rows (`14px/20px 500`), utility buttons (`13px/20px 500`), secondary descriptions (`13px/18px 400`), and fine captions (`12px/16px +0.03px`).
3. **Timecodes & Counters — `Fragment Mono`** (`--le-mono`): A crisp neo-grotesque monospace built for audio durations (`01:18 / 02:45`), loudness metrics (`-16 LUFS`), stop numbers (`104`), keycaps (`⌘K`), and chart axes. Always combine numeric figures with `.le-figure` (`font-variant-numeric: tabular-nums`) so playback clocks and counters never jitter.

---

## 5. Color System & Dark Mode Mapping

### Light Mode (Primary Studio Daylight)

- **Surfaces**: Canvas `#FFFFFF`, Sidebar Rail `#FAFAFA`, Soft Surface Tint `#F6F6F7`, Code Well `#F5F5F6`, Translucent Glass Overlay `rgba(255, 255, 255, 0.90)`.
- **Text Hierarchy**: Primary Ink `#0F0F10` (contrast > 19:1 on white), Soft Ink `rgba(0, 0, 0, 0.804)`, Secondary Muted `rgba(0, 0, 0, 0.53)` (readable AA on white), Tertiary Faint `rgba(0, 0, 0, 0.44)`.
- **Borders & Washes**: Hairline Seam `rgba(0, 0, 0, 0.075)`, Control Edge `rgba(0, 0, 0, 0.10)`, Hover/Active Edge `rgba(0, 0, 0, 0.16)`, Hover/Selection Wash `rgba(0, 0, 0, 0.043)`, Pressed Wash `rgba(0, 0, 0, 0.075)`.
- **Interactive Accents**: Primary Fill `#0F0F10` with `#FFFFFF` label, Slider Dot `#2E2E2E`, Tab Underline `rgba(0, 0, 0, 0.804)`, Restrained Focus Blue `#007AFF` with `rgba(0, 122, 255, 0.22)` halo.
- **Semantic Registers**: Success `#15803D` (`9%` tint), Info `#007AFF` (`9%` tint), Warning `#A16207` (`10%` tint), Destructive `#D93F32` (`9%` tint).

### Dark Mode (Low-Light Booth)

- **Surfaces**: Canvas `#0F0F10`, Sidebar Rail `#171717`, Card `#171719`, Popover `#1B1B1E`, Glass Overlay `rgba(27, 27, 30, 0.92)`.
- **Text Hierarchy**: Primary Ink `#FFFFFF`, Secondary Muted `rgba(255, 255, 255, 0.56)`, Tertiary Faint `rgba(255, 255, 255, 0.42)`.
- **Borders & Washes**: Hairline Seam `rgba(255, 255, 255, 0.075)`, Control Edge `rgba(255, 255, 255, 0.12)`, Hover/Selection Wash `rgba(255, 255, 255, 0.055)`.
- **Interactive Accents**: Primary Fill `#F8FAFC` with `#0F0F10` ink, Slider Dot `#E5E5E7`, Focus Blue `#3B9AFF`.

---

## 6. Shape Grammar & Strict Anti-Slop Rules

1. **Concentric Nesting Math**: Subtract padding from outer radii so nested elements stay optically parallel — `16px` card (`p-[6px]` list container) → `10px` inner rows; `18px` command palette (`p-[6px]`) → `12px` command items; `14px` dropdown menu (`p-[6px]`) → `10px` menu rows; `24px` showcase banner (`p-[12px]`) → `12px` inset media panels; `9px` segmented track (`p-[2px]`) → `7px` active pill.
2. **Zero Left Vertical Accent Bars**: Never apply `border-left`, `border-inline-start`, vertical `::before`/`::after` edge strips, or asymmetric left `inset` shadows to sidebar navigation items, cards, alerts, blockquotes, list items, or TOC links. Active navigation rows use `bg-(--le-wash)` + ink foreground; active cards use a crisp full-perimeter border; blockquotes use a `12px` `#FAFAFA` bordered panel.
3. **Zero 2px Colored Bottom Bars**: Never add `2px` colored underline strips on cards, progress widgets, or task tiles. Progress bars use full-pill `4px` monochrome rails (`.le-slider-track`); the only underline indicator is the measured `1.5px` monochrome ink tab border (`.le-tab-ink`).
4. **Zero Colored Status Dots**: Never render green, yellow, red, or gray circular dots next to status labels, user names, or live banners (with or without pulse animation). Use `20px` text-led `Badge` pills, `.le-shimmer-text` ink sweeps, acoustic equalizer bars (`.le-eq-bar`), or `8px` `rounded-[2px]` square swatches (`.le-swatch-sq`) for chart legends and map pins.
5. **Four Interactive States Everywhere**: Every interactive control implements calibrated default, hover (`75ms` wash or border lift), active (`.le-press` `scale(0.985)`), focus-visible (`.le-focus` crisp `#007AFF` halo), and disabled (`opacity-40 pointer-events-none`) states, respecting `prefers-reduced-motion`.

---

## 7. Signature Reusable Primitives (`signature.css`)

| Class | Purpose | Measured Spec |
|---|---|---|
| `.le-rail` | Sidebar rail surface | `#FAFAFA` fill, `1px` `7.5%` right hairline |
| `.le-nav-item` | Sidebar nav row | `32px` height, `8px` radius, `4.3%` wash active state |
| `.le-topbar` | Sticky studio header | `52px` height, `1px` `7.5%` bottom hairline |
| `.le-search-pill` | Cmd+K header search trigger | `32px` height, `12px` radius, `10%` border, inline keycaps |
| `.le-outline-btn` | Compact top-bar utility button | `32px` height, `10px` radius, `10%` border, `75ms` transition |
| `.le-ring-card` | Default workbench card | `16px` radius, 3-layer `6%` optical ring shadow |
| `.le-banner-card` | Showcase / hero banner card | `24px` radius, micro-ring elevation |
| `.le-capsule` | Floating prompt / playback bar | `52px` min-height, `26px` radius, 3-layer ring, blue focus glow |
| `.le-orb-btn` | Primary send / play circle | `36px × 36px` full circle, `#0F0F10` fill |
| `.le-tile-40` | Quick-action launch icon square | `40px × 40px`, `12px` radius, white fill + optical ring |
| `.le-chevron-row` | Inspector selector row | `40px` min-height, `10px` radius, `10%` border, trailing `›` |
| `.le-tab-ink` | Default inspector text tab | `42px` height, `1.5px` near-black active bottom rule |
| `.le-seg-track` / `.le-seg-pill` | Compact segmented switcher | `9px` wash slot with `28px` `7px`-radius elevated white pill |
| `.le-float-6` / `.le-float-glass` | Floating overlays & toasts | `14–18px` radius, 6-layer shadow stack (`90%` glass variant) |
| `.le-slider-track` / `.le-slider-dot` | Acoustic range slider | `4px` full-pill `10%` rail + `12px` solid `#2E2E2E` circle |
| `.le-chip-row` | Quick refinement chip | `32px` height, `8px` radius, `10%` border |
| `.le-swatch-sq` | Legend / schedule square mark | `8px × 8px`, `2px` radius (replaces status dots) |
| `.le-shimmer-text` / `.le-eq-bar` | Active synthesis indicators | Quiet ink gradient sweep & vertical acoustic bars |

---

## 8. Complete 81-Component Catalog

All 81 components reside in `components/linen/<name>.tsx` and preserve full shadcn/ui + Base UI prop and `data-slot` compatibility.

| # | File | Primary Exports | Linen Echo Default Shape |
|---|---|---|---|
| 1 | `action-bar.tsx` | `ActionBar`, `ActionBarSeparator` | `16px` 6-layer floating selection dock with mono count chip |
| 2 | `agenda.tsx` | `Agenda` | `16px` optical-ring schedule with square swatch event rows |
| 3 | `alert.tsx` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` | `14px` full-perimeter notice card (zero left bar) |
| 4 | `app-layout.tsx` | `AppLayout`, `AppLayoutSidebar`, `AppLayoutHeader`, `AppLayoutMain`, `AppLayoutContent` | `256px` `#FAFAFA` rail + `52px` hairline header + white canvas |
| 5 | `area-chart.tsx` | `AreaChart` | Monochrome/blue area plot with `7%` tint fill |
| 6 | `avatar.tsx` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` | Circular or `10px` tile portrait with `1px` hairline ring |
| 7 | `badge.tsx` | `Badge`, `badgeVariants` | `20px` full-pill / `6px` outline text-led tag (zero dots) |
| 8 | `bar-chart.tsx` | `BarChart` | `6px`-rounded bars over `7.5%` hairline ticks |
| 9 | `breadcrumb.tsx` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage` | `13px` medium gallery trail with `6px` wash hover |
| 10 | `button.tsx` | `Button`, `ActionButton`, `ButtonGroup`, `ButtonGroupItem` | `36px` `#0F0F10` `10px`-radius primary; `32px` outline; `36px` orb |
| 11 | `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `Panel` | `16px` `.le-ring-card` default; `24px` `.le-banner-card` |
| 12 | `carousel.tsx` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots` | `24px` showcase banner rail with `5px` bar indicators |
| 13 | `cell.tsx` | `CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker` | `16px` optical-ring settings stack with hairline dividers |
| 14 | `chain-of-thought.tsx` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep`, `Accordion`, `AccordionItem` | `14px` collapsible trace & disclosure list with square step icons |
| 15 | `chart-tooltip.tsx` | `ChartTooltip`, `ChartTooltipKey` | `12px` 6-layer tooltip with `8px` square swatches & mono values |
| 16 | `chat-attachment.tsx` | `ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes` | `10px` chip / `14px` card media attachment with `4px` progress |
| 17 | `chat-conversation.tsx` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton` | Pure-white scrollable dialogue stream with floating return pill |
| 18 | `chat-list.tsx` | `ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate` | `36px` search + `36px` `8px`-radius wash-active session rows |
| 19 | `chat-loader.tsx` | `ChatLoader` | Vertical `.le-eq-bar` acoustic wave, shimmer text, numbered steps |
| 20 | `chat-message.tsx` | `ChatMessage`, `ChatMessageActions`, `ChatMessageAction` | `#FAFAFA` `18px` user turn paired with `16px` ring assistant card |
| 21 | `chat-source.tsx` | `ChatSource`, `ChatSources` | `28px` `8px`-radius citation chips + `14px` 6-layer preview popup |
| 22 | `checkbox-button-group.tsx` | `CheckboxButtonGroup`, `CheckboxButton` | `32px` `.le-chip-row` strip & `12px` bordered choice cards |
| 23 | `checkbox.tsx` | `Checkbox` | `18px` `6px`-radius bordered square with `#0F0F10` checked fill |
| 24 | `code-block.tsx` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment` | `14px` optical-ring `#F5F5F6` code frame with `26px` copy button |
| 25 | `command.tsx` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandItem`, `CommandShortcut` | `18px` 6-layer Cmd+K dialog with `54px` input & `44px` `12px` rows |
| 26 | `composed-chart.tsx` | `ComposedChart` | `5px` rounded bars under crisp `1.75px` trajectory lines |
| 27 | `context-menu.tsx` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem` | `14px` 6-layer context menu with `34px` `10px`-radius rows |
| 28 | `data-grid.tsx` | `DataGrid` | Sortable/selectable studio ledger with `28px` mono pagination |
| 29 | `data-table.tsx` | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` | `16px` optical-ring table with `#FAFAFA` `38px` header |
| 30 | `dialog.tsx` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle` | `18px` 6-layer modal with Schibsted Grotesk `20px` title |
| 31 | `donut-chart.tsx` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` | Pure-SVG ring chart with `8px` square legend markers |
| 32 | `drop-zone.tsx` | `DropZone` | `16px` dashed `#FAFAFA` drop zone with centered `.le-tile-40` |
| 33 | `dropdown-menu.tsx` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem` | `14px` 6-layer dropdown menu with `75ms` wash highlight |
| 34 | `emoji-picker.tsx` | `EmojiPicker`, `EmojiPickerContent` | `16px` 6-layer glyph popover with `34px` search field |
| 35 | `emoji-reaction.tsx` | `EmojiReactionButton`, `EmojiReactions`, `EmojiReactionAdd` | `28px` `8px`-radius bordered review reaction chips |
| 36 | `empty-state.tsx` | `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyState` | `20px` dashed `#FAFAFA` placeholder with `44px` icon tile |
| 37 | `file-tree.tsx` | `FileTree`, `FileTreeFolder`, `FileTreeFile` | `30px` `8px`-radius indented tree rows (zero left guide bar) |
| 38 | `floating-toc.tsx` | `FloatingToc` | `30px` `8px`-radius wash-active section nav (zero left bar) |
| 39 | `holo-card.tsx` | `HoloCard` | `24px` banner card with restrained monochrome linen sheen |
| 40 | `hover-card.tsx` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` | `16px` translucent glass preview popup (`.le-float-glass`) |
| 41 | `inline-select.tsx` | `InlineSelect`, `InlineSelectTrigger` | `32px` `8px`-radius bordered inline filter dropdown |
| 42 | `input.tsx` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp`, `LayeredSearch` | `40px` `12px`-radius field; `16px` textarea; `52px` capsule search |
| 43 | `item-card.tsx` | `ItemCardGroup`, `ItemCard`, `ItemCardMedia`, `ItemCardTitle`, `ItemCardDescription` | `16px` ring card featuring `.le-tile-40` for icon mode |
| 44 | `kanban.tsx` | `Kanban`, `KanbanColumn`, `KanbanCard` | `#FAFAFA` `16px` columns holding `12px` ring script cards |
| 45 | `kbd.tsx` | `Kbd` | `20px` `6px`-radius `#FAFAFA` Fragment Mono keycap |
| 46 | `kpi.tsx` | `Kpi`, `KpiGroup` | `16px` ring metric card with `28px/36px` Schibsted Grotesk figure |
| 47 | `line-chart.tsx` | `LineChart`, `chartDomain` | `1.75px` lines over `7.5%` hairlines with floating tooltip |
| 48 | `list-view.tsx` | `ListView`, `ListItem` | `16px` ring list container with `44px` `10px`-radius wash rows |
| 49 | `map.tsx` | `Map` | `16px` ring dot-matrix listener map with square pins |
| 50 | `markdown.tsx` | `Markdown` | Inter + Schibsted Grotesk prose with `12px` bordered quote boxes |
| 51 | `native-select.tsx` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` | `40px` `10px`-radius native dropdown with crisp chevron |
| 52 | `navbar.tsx` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarActions`, `NavbarMenu` | `52px` hairline top bar with `32px` links & floating sheet |
| 53 | `number-stepper.tsx` | `NumberStepper` | `36px` `10px`-radius bordered stepper with Fragment Mono readout |
| 54 | `number-value.tsx` | `NumberValue` | Tabular formatter switching Fragment Mono & Schibsted Grotesk scales |
| 55 | `pagination.tsx` | `Pagination`, `PaginationContent`, `PaginationLink`, `PaginationPrevious`, `PaginationNext` | `32px` `10px`-radius bordered buttons with `#0F0F10` active page |
| 56 | `pressable-feedback.tsx` | `PressableFeedback`, `PageSweep`, `usePageSweep` | `75ms` `scale(0.985)` press feedback & subtle `2px` sweep bar |
| 57 | `progress.tsx` | `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue` | `4px` full-pill `10%` track with `#0F0F10` fill |
| 58 | `prompt-input.tsx` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` | `52px` `26px`-radius floating capsule + `36px` circular send orb |
| 59 | `prompt-suggestion.tsx` | `PromptSuggestions`, `PromptSuggestion` | `32px` `8px`-radius chips & `16px` cards with `.le-tile-40` |
| 60 | `radar-chart.tsx` | `RadarChart` | Hairline spider web with `9%` fill & square vertices |
| 61 | `radial-chart.tsx` | `RadialChart` | Concentric studio rings & `270°` dial with Schibsted Grotesk value |
| 62 | `radio-cards.tsx` | `RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem` | `18px` circular radio & `12px` full-perimeter choice cards |
| 63 | `rating.tsx` | `Rating` | Monochrome `#0F0F10` star group with `75ms` hover preview |
| 64 | `resizable.tsx` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` | `16px` `#FAFAFA` split container with `12px` panes & capsule grip |
| 65 | `rich-text-editor.tsx` | `RichTextEditor` | `16px` ring script editor with `40px` toolbar & mono counter |
| 66 | `segment.tsx` | `Segment`, `SegmentItem` | `32px` `9px`-radius wash track with `28px` `7px` white active pills |
| 67 | `select.tsx` | `Select`, `SelectTrigger`, `SelectContent`, `SelectItem`, `SelectValue` | `40px` `.le-chevron-row` trigger + `14px` 6-layer popup + auto labels |
| 68 | `sheet.tsx` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter` | `420px` side inspector drawer with `16px` inner corner radius |
| 69 | `sidebar.tsx` | `Sidebar`, `SidebarProvider`, `SidebarHeader`, `SidebarContent`, `SidebarItem`, `SidebarFooter` | `256px` `#FAFAFA` rail with `32px` `8px`-radius wash-active rows |
| 70 | `slider.tsx` | `Slider`, `SlideToConfirm` | `4px` full-pill `10%` rail + `12px` solid `#2E2E2E` dot thumb |
| 71 | `sparkline.tsx` | `Sparkline` | Crisp `1.5px` inline SVG trajectory with `8%` wash fill |
| 72 | `stepper.tsx` | `Stepper`, `StepperItem` | `24px` `7px`-radius Fragment Mono stage badges |
| 73 | `switch.tsx` | `Switch` | `36×20px` full-pill track with `16×16px` elevated white thumb |
| 74 | `tabs.tsx` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants` | `42px` `.le-tab-ink` default (`1.5px` near-black underline) + segmented |
| 75 | `text-shimmer.tsx` | `TextShimmer`, `Skeleton` | Quiet ink gradient sweep & `10px` wash skeleton blocks |
| 76 | `timeline.tsx` | `Timeline`, `TimelineItem` | `24px` `7px`-radius square nodes over centered `1px` hairline |
| 77 | `toast.tsx` | `Toaster`, `Toast`, `ToastCard`, `toast` | `16px` `.le-float-glass` translucent notification stack |
| 78 | `tool-call.tsx` | `ToolCall` | `14px` collapsible tool inspector with text status pill & mono payload |
| 79 | `tooltip.tsx` | `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider` | `8px` `#0F0F10` ink tooltip with `12px` `+0.03px` white copy |
| 80 | `trend-chip.tsx` | `TrendChip` | `20px` full-pill tabular arrow delta chip (zero dots) |
| 81 | `widget.tsx` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetContent`, `WidgetFooter` | `16px` `.le-ring-card` module with Schibsted Grotesk header |

---

## 9. Templates Overview

All four templates live under `templates/` and demonstrate a complete fictional **museum audio-guide studio** ("Marrow Audio Desk"):

- `templates/dashboard/page.tsx` — Three-column narration script desk: `256px` `#FAFAFA` gallery stop rail, `52px` Cmd+K header, central script editor with `40px` quick-tool tiles, `32px` curation prompt chips, floating capsule playback bar, and `360px` right Voice & Pacing / Revisions inspector.
- `templates/assistant/page.tsx` — AI Curatorial Planner dialogue: `256px` route directory rail, `Schibsted Grotesk` `28px/36px` greeting, `40px` starter tiles, collapsible `ChainOfThought` & `ToolCall` inspection, archive citations, and `52px` `26px`-radius floating `PromptInput` capsule.
- `templates/settings/page.tsx` — Institutional & Guide Settings: `42px` ink-underlined tabs, `16px` optical-ring `CellGroup` cards, chevron dropdowns, `36×20` switches, loudness slider, swatch picker, `RadioCards` distribution tiers, curator permissions table, and `SlideToConfirm` handset sync.
- `templates/landing/page.tsx` — Marketing page for Marrow Audio Desk: `52px` `Navbar`, editorial hero with live capsule preview, `40px` capability strip, interactive mini pacing workbench, `24px` exhibition carousel with pure-CSS atmospheric gradients, institutional KPIs, and transparent licensing cards.
