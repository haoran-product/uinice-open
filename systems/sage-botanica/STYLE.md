# Sage Botanica · Design System Specification

Sage Botanica is a complete UINice Open Design System (MIT) (81 React/TypeScript component files, 4 full-page templates, Tailwind CSS v4 + Base UI primitives) engineered around **botanical leaf-cut geometry and flat tonal sage layering**. Every dimension, corner radius, spacing step, stroke weight, and typographic role is measured directly from the *Plant E-Commerce & Online Store App UI Kit* (Sage Botanica, design specification) specimen while preserving Sage Botanica's signature low-saturation sage palette (`#4e7e54` light / `#6da675` dark) and three-font stack (**Outfit**, **Plus Jakarta Sans**, **JetBrains Mono**).

All components retain standard shadcn/ui export names, prop signatures, variant names, and `data-slot` attributes so existing codebases and AI assistants can adopt Sage Botanica without rewriting component APIs.

---

## 1. Visual Identity & Architectural Principles

Sage Botanica rejects the generic rounded-card SaaS template (1px borders around everything, `h-9` inputs, `rounded-md` corners, subtle `shadow-xs` cards, blurred `ring-3` focus halos). Instead, it organizes interfaces like a sunlit botanical studio catalog:

1. **Flat Tonal Layering Over Shadows.** Depth comes from quiet tonal steps in desaturated sage green rather than grey drop shadows:
   - Ground paper: `--background` (`#edf3ea` light / `#111813` dark), decorated subtly at page corners by `.sb-botanical-canvas` translucent ring watermarks.
   - Primary card / input paper: `--card` (`#f9fbf8` light / `#18221b` dark), separated by a crisp `1px` `--sb-vein` (`#cfe0c8` / `#28392c`) hairline when sitting on `--background`.
   - Botanical wash tier: `--sb-leaf` (`#dce8d6` light / `#1e2d22` dark) for tonal cards, active rows, tab wells, chart tracks, and secondary controls — zero border, zero shadow.
   - Parabolic scoop bay: `--sb-scoop` (`#c3dcb7` light / `#2a402f` dark) nested inside `--sb-leaf` containers to house right-edge prices, action buttons, or resting chart columns.
   - Warm clay accent: `--sb-clay` (`#f4decb` light / `#35271e` dark) reserved for promotional strips (`.sb-clay-banner`) and warm alert washes.
   - Deep canopy spotlight: `--sb-canopy-bg` (`#3b6742` light / `#243b29` dark) for hero KPI tiles (`.sb-canopy-tile`) carrying crisp white figures.
2. **Asymmetric Leaf-Cut Geometry.** Rather than uniform corners everywhere, Sage Botanica pairs a crisp `14px` outer radius with swept botanical curves:
   - **41px Bottom-Left Leaf Cut (`.sb-leaf-cut`)**: `border-radius: 14px 14px 14px 41px`, derived from Sage Botanica's botanical spec's `375×413` hero backdrop (`r=[0, 0, 0, 41]`). Used on hero banners, spotlight KPI tiles (`.sb-canopy-tile`), `Dialog`, and `Command`. Smaller surfaces (`Alert`, `Toast`, `Widget`, `CodeBlock`, `PromptInput`, `ChatTooltip`) scale the cut proportionally to `24px`–`28px`.
   - **82px Right-Edge Parabolic Scoop (`.sb-scoop`)**: `border-radius: 82px 15px 15px 82px`, derived from Sage Botanica's botanical spec's `73×100` embedded action bays (`r=[83, 15, 15, 82]`). Appears inside `ItemCard`, `RadioCards`, `ListView`, and `Kpi` spotlight tiles.
   - **Squircle Icon Tiles (`.sb-squircle` / `.sb-squircle-mini`)**: `45×45px` with `15px` radius (`30×30px` with `10px` radius for compact chrome) replace circular or `rounded-md` icon buttons, and `Avatar` mirrors the same squircle silhouette (`rounded-[15px]` / `rounded-[10px]`).
   - **28px Top-Rounded Dock (`.sb-dock`)**: Mobile navigation docks and bottom `Sheet` drawers sweep upward with `28px` top corners and Sage Botanica's `0 -8px 9px` upward whisper shadow.
3. **Zero Shadow Discipline.** Cards, buttons, inputs, rows, and tabs carry `shadow-none`. Only two classes of elements cast shadows:
   - Floating overlays (`Dialog`, `DropdownMenu`, `ContextMenu`, `SelectContent`, `HoverCard`, `Toast`, `ChartTooltip`, `ChatConversationScrollButton`) use `--sb-canopy-shadow` (`shadow-sb-canopy`).
   - Fixed bottom navigation docks (`.sb-dock`) use `--sb-dock-shadow` (`shadow-sb-dock`).
4. **Crisp Stem Outlines & Focus.** Inputs use a `1px` `--sb-stem` (`#7b947f` / `#455d4a`) outline (matching Sage Botanica Screen 1's `1px` search bar stroke). Keyboard focus uses `outline: 1.5px solid var(--ring); outline-offset: 2px` — never blurred `ring-3` halos.
5. **Botanical Selection Indicators.** Active states avoid floating white boxes or generic grey pills:
   - Horizontal `Tabs` and `Navbar` links sit flush-left over a `32×2px` rounded sage stem bar (`w-[32px] h-[2px] bg-primary`).
   - Vertical `Sidebar`, `ChatList`, `Command`, `FloatingToc`, `FileTree`, and `ListView` items fill with `--sb-leaf`, gain a crisp `1px` `--sb-scoop` full-perimeter ring, and shift label/icon to semibold `--sb-brand-text` / `--primary` (`.sb-active-leaf`).
   - `Pagination` and `Carousel` indicators elongate the active dot into a `15×5px` capsule beside `5×5px` resting dots.
   - Mobile `.sb-dock` items mark the current page with a centered `7×3px` dark ink dash.
6. **No Left Vertical Accent Bars (不用左侧竖条).** Never draw colored or emphasized vertical bars along the left edge of sidebar items, cards, alerts, blockquotes, list rows, agenda items, or table rows — whether via `border-left`, `border-inline-start`, `::before`/`::after` strips, `inset` left shadows, or hard-edge gradients (nor mirror-edge variants on the right). Express selection, status, and hierarchy strictly through Sage Botanica's tonal sage/clay washes, `1px` full-perimeter borders, semibold `--sb-brand-text` ink, primary icon tints, `10×10px` rounded-square swatches, `24px`–`41px` bottom-left leaf-cut corners, and horizontal `32×2px` bottom stem marks.

---

## 2. Measured Specimen Dimensions vs. shadcn/ui Defaults

Every value below comes directly from inspecting the Sage Botanica `.fig` binary (`Design` canvas Screens 1 & 2). Items absent from the two-screen mobile kit (desktop sidebar, tables, switches, sliders, dark mode, code blocks, motion curve) extend the exact same botanical proportions systematically.

| Property | Sage Botanica (Measured) | Sage Botanica Specimen Origin | Replaced shadcn/ui Default |
|---|---|---|---|
| Hero / Dialog leaf cut | `rounded-[14px] rounded-bl-[41px]` (`.sb-leaf-cut`) | Screen 2 hero backdrop `375×413`, `r=[0, 0, 0, 41]` | `rounded-xl` symmetric corners |
| Standard card & field radius | `rounded-[14px]` (`--sb-r-card`) | Screen 1 search `337×46 r=14`, cards `337×100 r=14` | `rounded-lg` / `rounded-md` |
| Right-edge scoop bay | `rounded-l-[82px] rounded-r-[15px]` (`.sb-scoop`) | Screen 1 `73×100 r=[83, 15, 15, 82]` in `#c3dcb7` | None / flat right column |
| Icon squircle tiles | `45×45px r=15` (`.sb-squircle`); `30×30px r=10` (`.sb-squircle-mini`) | Screen 2 header tiles `45×45 r=15`; Screen 1 mini tiles `30×30 r=10` | `size-9 rounded-md` / `size-8` |
| Button heights & radii | Default `46px r=10`; `lg` `54px r=8`; `sm` `38px r=10`; `xs` `30px r=8` | Screen 2 primary bar `331×54 r=8`; Screen 1 `46px` & `30px` controls | `h-9 rounded-md` / `h-8` / `h-10` |
| Status & rating pills | `h-[21px] rounded-[12px] px-[8px]` (`.sb-pill`), solid fills + white ink | Screen 2 rating badge `56×21 r=12` solid green + `12px` white text | `rounded-full` soft wash pills |
| Bottom dock / Sheet edge | `rounded-t-[28px]` (`.sb-dock`), height `68px` | Screen 1 dock `377×89 r=28` with `0 -8px 9px 7%` shadow | `rounded-none` flat border bar |
| Borders & hairlines | Zero border on tonal cards/buttons; `1px` `--sb-stem` on inputs; `1px` `--sb-vein` dividers | Screen 1 search bar `1px` stroke; zero strokes on cards & tiles | `border border-border` everywhere |
| Elevation / shadows | `shadow-none` on cards, buttons, inputs; `shadow-sb-canopy` on overlays; `shadow-sb-dock` on dock | Screen 1 dock `blur=9 y=-8 7%`; cards have zero drop-shadow effects | `shadow-xs` / `shadow-sm` / `shadow-md` |
| Spacing & padding | Gutter `19px` (desktop `28px`); input `px-[16px]`; CTA `px-[18px]`; card `p-[19px]`; gap `16px` / `10px` | Screen 1 margin `19px`, search icon inset `16px`, card gap `16px` | `px-3` / `p-6` / `gap-1.5` |
| Type scale | Display `35/42px`, Banner `26/31px`, Big fig `20px`, Price `17px`, Section `16px`, Body/Tab `14px`, Spec val `13px`, Kicker/Prose `12/22px`, Micro-spec `9px` | Screen 1 & 2 text layers (`35/42`, `26/31`, `20`, `18`, `17`, `16`, `14`, `13`, `12/22`, `9`) | `text-sm` / `text-xs` / `text-base` |
| Font weights | `font-medium` (500) & `font-semibold` (600) primary; `font-normal` (400) body/inputs | ~85% Medium/SemiBold across specimen; Regular for input/body copy | Heavy `font-bold` defaults |
| Icon stroke weights | `stroke-[1.5]` default actions/UI; `stroke-[1.25]` quiet chrome; `stroke-[2]` brand marks | Specimen vectors measured at `1.5px` (primary), `1.0px`, and `2.0px` | Default `stroke-2` `size-4` |
| Active tab & nav marks | `32×2px` flush-left bottom stem bar (tabs); `--sb-leaf` wash + `1px` `--sb-scoop` ring (sidebar/lists); `15×5px` dot pill; `7×3px` dock dash | Screen 1 `32×2px` bar under `Indoor`; `15×5px` carousel dot; `7×3px` dock dash | Full-width underline / left accent bar / grey pill |
| Extended desktop rules | Sidebar `244px`, table rows `48px`, switch `44×24px` (`18px r=8` thumb), `cubic-bezier(0.22, 1, 0.36, 1)` | Extended consistently from specimen proportions | shadcn defaults |

---

## 3. Colour Palette & Token Architecture

Import both `styles/sage/tokens.css` and `styles/sage/signature.css` in your root stylesheet. Every colour token adapts cleanly between light (`html:root`) and dark (`html.dark`) themes.

### Core Surfaces & Ink

| Token | Light Value | Dark Value | Role |
|---|---|---|---|
| `--background` | `#edf3ea` | `#111813` | Misty sage canvas paper / deep forest ground |
| `--card` | `#f9fbf8` | `#18221b` | Fog-white card, input, and popover surface |
| `--foreground` | `#1c2b22` | `#eef4ec` | Primary forest-slate ink |
| `--sb-mist` | `#627868` | `#869c8b` | Secondary metadata, kickers, axis labels, muted icons |
| `--sb-leaf` | `#dce8d6` | `#1e2d22` | Tonal sage wash for cards, active rows, secondary buttons, chart tracks |
| `--sb-scoop` | `#c3dcb7` | `#2a402f` | Deeper sage bay for `.sb-scoop` action slots and resting bar columns |
| `--sb-dew` | `#e5efe1` | `#162119` | Subtle hover tint, editor toolbars, code backgrounds |
| `--sb-clay` | `#f4decb` | `#35271e` | Warm terracotta-peach wash for promo banners and clay alerts |
| `--sb-stem` | `#7b947f` | `#455d4a` | `1px` input, select, checkbox, and composer outlines |
| `--sb-vein` | `#cfe0c8` | `#28392c` | `1px` card hairlines, table dividers, and dashed chart gridlines |

### Brand, Canopy & Semantic Accents

| Token | Light Value | Dark Value | Role |
|---|---|---|---|
| `--primary` / `--sb-brand` | `#4e7e54` | `#6da675` | Primary sage CTA fill, active stem bars, checked controls, `--chart-1` |
| `--sb-brand-hover` | `#3f6a45` | `#7fb887` | Primary hover state |
| `--sb-brand-text` | `#355e3b` | `#8cc494` | High-contrast sage text for active tabs, links, and spec values |
| `--sb-canopy-bg` | `#3b6742` | `#243b29` | Spotlight `.sb-canopy-tile` deep sage background |
| `--sb-canopy-scoop` | `#4e7e54` | `#315038` | Embedded parabolic scoop accent inside `.sb-canopy-tile` |
| `--sb-success` | `#2f754c` | `#5cc486` | Positive trends, paid badges, verified indicators |
| `--sb-warning` / `--sb-warning-pill` | `#8c6a1f` / `#c4955a` | `#e6be67` / `#b58940` | Pending states, amber notices |
| `--destructive` / `--sb-danger-fill` | `#b54238` | `#e0766c` / `#c74f44` | Destructive actions, errors, refunded states |
| `--chart-1` … `--chart-5` | `#4e7e54`, `#8ab382`, `#3b6b64`, `#c58262`, `#b54238` | `#6da675`, `#a8cfa4`, `#5aa399`, `#d99a7b`, `#e0766c` | Five-series botanical chart scale (sage, sprout, eucalyptus, terracotta, clay-red) |

---

## 4. Typography & Motion

### Type Families
- **Display & Figures (`--sb-display`, `font-sb-display`)**: *Outfit Variable* — geometric, calm, upright. Used for page titles (`26px`–`56px`, `-0.02em`), section heads (`16px`–`17px`), KPI figures, prices (`.sb-price`), chart center numbers, and uppercase axis ticks (`tabular-nums`).
- **Interface & Prose (`--sb-sans`, `font-sb-sans`)**: *Plus Jakarta Sans Variable* — clear at `14px/22px` for body text, inputs, menus, and buttons, and at `12px`/`9px` (`font-semibold uppercase tracking-[0.05em–0.06em]`) for `.sb-kicker` and `.sb-spec-label` metadata.
- **Code & Identifiers (`--sb-mono`, `font-sb-mono`)**: *JetBrains Mono Variable* — reserved for `CodeBlock`, inline code pills, `Kbd` keys, `ToolCall` JSON payloads, and monospace table IDs.

### Motion Curve
- Standard easing: `--sb-ease: cubic-bezier(0.22, 1, 0.36, 1)` (`180ms` quick transitions, `280ms` panel/sheet reveals).
- Tactile press: `.sb-press` scales interactive buttons and tiles gently to `0.98` while pressed.
- Reduced motion: `@media (prefers-reduced-motion: reduce)` halts shimmer, ping, and press scaling cleanly across all components.

---

## 5. Installation & Setup

1. Copy `styles/sage/tokens.css`, `styles/sage/signature.css`, and `styles/sage/fonts/*.woff2` into your app's stylesheet folder (for example `src/styles/sage/`).
2. Import both stylesheets after Tailwind v4 in your root CSS entry:
   ```css
   @import "tailwindcss";
   @import "./styles/sage/tokens.css";
   @import "./styles/sage/signature.css";
   ```
3. Copy the needed components from `components/sage/*.tsx` into `src/components/sage/` alongside a standard `cn` helper (`clsx` + `tailwind-merge`) at `@/lib/utils`.
4. Ensure `@base-ui/react` and `lucide-react` are installed (`npm install @base-ui/react lucide-react clsx tailwind-merge`).
5. Wrap root pages in `.sb-botanical-canvas` so the misty sage paper ground and subtle corner botanical ring watermarks anchor the viewport. Toggle dark mode by adding or removing the `dark` class on `<html>`.

---

## 6. Component Grammar & Complete 81-File Index

Every component below has been authored specifically for Sage Botanica's Sage Botanica shape grammar and documented individually in `docs/<name>.md`.

### Core Primitives & Status (10)
| File | Exports | Shape & Botanical Spec |
|---|---|---|
| `button.tsx` | `Button`, `buttonVariants` | `46px` default (`10px` r), `54px` `lg` (`8px` r), `38px` `sm`, `30px` `xs`, `45px`/`30px` squircle icons, zero shadow |
| `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Panel` | `14px` flat card (`tone="card"` fog white, `tone="leaf"` sage wash, `tone="cut"` `41px` leaf cut, `tone="clay"` warm wash) |
| `navbar.tsx` | `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu` | `64px` top bar, `30px` squircle brand tile, flush-left `32×2px` active stem mark |
| `input.tsx` | `Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp` | `46px` `14px`-radius `1px` `--sb-stem` field; `24px` leaf-cut textarea; `12px` uppercase `Label` |
| `badge.tsx` | `Badge`, `badgeVariants` | `21px` `12px`-radius botanical pills (`.sb-pill`): `default` sage wash, `ink` solid primary, solid semantic fills, `outline` stem |
| `alert.tsx` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` | `28px` leaf-cut wash (`--sb-leaf` / `--sb-clay`) with `1px` full-perimeter semantic border & dot/icon tint |
| `avatar.tsx` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup` | Botanical squircle frames (`rounded-[15px]` default, `10px` sm, `8px` xs) on `--sb-leaf` |
| `kpi.tsx` | `Kpi`, `KpiGroup` | Sage-wash metric card or `tone="gold"` deep-sage `.sb-canopy-tile` (`41px` leaf cut + `.sb-scoop`) |
| `segment.tsx` | `Segment`, `SegmentItem` | `14px` `--sb-leaf` trough; active item fills solid primary sage (`10px` r) |
| `tabs.tsx` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Sage Botanica flush-left `32×2px` stem tabs (`line`) and `--sb-dew` pill well (`well`) |

### Forms & Selection Controls (10)
| File | Exports | Shape & Botanical Spec |
|---|---|---|
| `switch.tsx` | `Switch` | `44×24px` pill track (`--sb-scoop` → `--primary`) with `18×18px` (`8px` r) squircle thumb |
| `checkbox.tsx` | `Checkbox`, `CheckboxField` | `20×20px` `7px`-radius `--sb-stem` box filling solid primary sage |
| `slider.tsx` | `Slider` | `8px` `--sb-leaf` track, solid sage range, `20×20px` (`8px` r) squircle thumb |
| `progress.tsx` | `Progress` | `8px` `--sb-leaf` track with Outfit tabular percentage readout |
| `select.tsx` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` | `46px` stem trigger + `shadow-sb-canopy` menu with `38px` sage-wash options |
| `native-select.tsx` | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` | Native `<select>` in `46px` `14px`-radius stem chrome |
| `inline-select.tsx` | `InlineSelect`, `InlineSelectItem` | Inline text selector with sage stem underline and canopy popover |
| `radio-cards.tsx` | `RadioCards`, `RadioCardItem` | Independent `14px` cards with right-edge `.sb-scoop` parabolic price/meta bays |
| `checkbox-button-group.tsx` | `CheckboxButtonGroup`, `CheckboxButtonItem` | `38px` button chips or `14px` cards flipping to `--sb-leaf` + primary check |
| `number-stepper.tsx` | `NumberStepper` | `46px` stem vessel with `30px` mini-squircle `-`/`+` tiles and Outfit counter |

### Overlays & Feedback (10)
| File | Exports | Shape & Botanical Spec |
|---|---|---|
| `dialog.tsx` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | `41px` leaf-cut `.sb-canopy` modal with `30px` mini-squircle close tile |
| `sheet.tsx` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetFooter`, `SheetClose` | `28px` rounded-edge drawer (`rounded-t-[28px]` bottom, `rounded-l/r-[28px]` sides) |
| `dropdown-menu.tsx` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuGroup`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` | `14px` canopy popup with `38px` `10px`-radius items and `--sb-leaf` highlight |
| `context-menu.tsx` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuGroup`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` | Matches `DropdownMenu` canopy grammar on right-click |
| `hover-card.tsx` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` | `24px` leaf-cut `.sb-canopy` preview card |
| `tooltip.tsx` | `Tooltip`, `TooltipProvider`, `TooltipTrigger`, `TooltipContent` | `12px`-radius high-contrast forest ink capsule (`12px` medium) |
| `toast.tsx` | `Toaster`, `toast` | `24px` leaf-cut canopy toast with `30px` mini-squircle semantic icon |
| `command.tsx` | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandSeparator`, `CommandShortcut` | `41px` leaf-cut palette with `46px` search header and `38px` sage-wash rows |
| `emoji-picker.tsx` | `EmojiPicker`, `EmojiPickerTrigger`, `EmojiPickerContent` | Canopy picker with botanical category stem tabs and `30px` mini-squircle cells |
| `kbd.tsx` | `Kbd`, `KbdGroup` | `22px` `7px`-radius `--sb-leaf` keycap in `JetBrains Mono` |

### Navigation & Data Display (20)
| File | Exports | Shape & Botanical Spec |
|---|---|---|
| `sidebar.tsx` | `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarTrigger`, `useSidebar` | Flat `244px` fog-white rail; `.sb-active-leaf` tonal sage wash + `1px` `--sb-scoop` perimeter ring on active links |
| `app-layout.tsx` | `AppLayout`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutBody` | Open `.sb-botanical-canvas` workspace shell with `244px` sidebar column |
| `breadcrumb.tsx` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` | Quiet mist links resolving into sage-bold current page |
| `pagination.tsx` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` | `38px` squircle prev/next controls + `15×5px` elongated active indicator |
| `stepper.tsx` | `Stepper`, `StepperItem`, `StepperTrigger`, `StepperIndicator`, `StepperTitle`, `StepperDescription`, `StepperSeparator` | `30px` squircle indicators connected by `--sb-vein` stems |
| `data-table.tsx` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption` | `48px` rows, `1px` `--sb-vein` bottom lines, `10px` uppercase column headers |
| `data-grid.tsx` | `DataGrid` | Sortable, filterable, selectable `48px` ledger inside a flat `14px` card |
| `list-view.tsx` | `ListView`, `ListViewItem` | Independent `14px` cards spaced `10px` apart (zero `divide-y`), optional `.sb-scoop` bay |
| `cell.tsx` | `Cell`, `CellGroup`, `CellIcon`, `CellContent`, `CellTitle`, `CellDescription`, `CellValue` | `14px` botanical row item with `45px` squircle icon and Outfit right value |
| `item-card.tsx` | `ItemCard`, `ItemCardMedia`, `ItemCardBody`, `ItemCardTitle`, `ItemCardMeta`, `ItemCardAction` | Sage Botanica catalog card: `--sb-leaf` wash with right-edge `.sb-scoop` action bay |
| `action-bar.tsx` | `ActionBar`, `ActionBarSelection`, `ActionBarActions`, `ActionBarClose` | Floating `.sb-canopy` selection bar with `21px` count pill and `30px` squircle close |
| `agenda.tsx` | `Agenda`, `AgendaDay`, `AgendaItem` | Botanical schedule list with `10×10px` rounded-square color swatches and Outfit timestamps |
| `carousel.tsx` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots` | `45px` squircle arrows + Sage Botanica `15×5px` active capsule dot strip |
| `empty-state.tsx` | `EmptyState`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions` | Leaf-cut `--sb-leaf` canvas with `45px` squircle icon and CTA slot |
| `file-tree.tsx` | `FileTree`, `FileTreeFolder`, `FileTreeFile` | Indented `--sb-vein` guide stems with `.sb-active-leaf` tonal wash selection |
| `floating-toc.tsx` | `FloatingToc` | Sticky outline list with `--sb-leaf` wash + `1px` `--sb-scoop` ring for active heading |
| `holo-card.tsx` | `HoloCard` | Interactive botanical leaf-cut foil card with subtle sage specular sheen |
| `kanban.tsx` | `Kanban`, `KanbanColumn`, `KanbanHeader`, `KanbanCards`, `KanbanCard` | `--sb-leaf` lane columns holding flat `14px` fog-white cards |
| `map.tsx` | `Map` | Dot-matrix world map in `--sb-scoop` land dots and pulsing primary pins |
| `timeline.tsx` | `Timeline`, `TimelineItem` | Vertical `--sb-vein` stem with squircle status nodes |

### AI, Content & Feedback (20)
| File | Exports | Shape & Botanical Spec |
|---|---|---|
| `prompt-input.tsx` | `PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit` | `24px` leaf-cut `--sb-stem` composer with `38px` squircle submit button |
| `chat-message.tsx` | `ChatMessage`, `ChatMessageAction` | `--sb-leaf` user bubbles; fog-white leaf-cut assistant cards; `30px` mini-squircle actions |
| `chat-conversation.tsx` | `ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation` | Auto-sticking thread with top dew fade and canopy jump-to-latest squircle |
| `chat-list.tsx` | `ChatList`, `ChatListGroup`, `ChatListItem` | `14px` thread rows using `--sb-leaf` wash + `1px` `--sb-scoop` perimeter ring on active |
| `chat-attachment.tsx` | `ChatAttachment`, `ChatAttachments` | `12px`-radius `--sb-leaf` file chips with `30px` squircle preview & remove |
| `chat-loader.tsx` | `ChatLoader` | Three pulsing sage dots (`5px`–`6px`) aligned to botanical indicator rhythm |
| `chat-source.tsx` | `ChatSource`, `ChatSources` | Inline `21px` sage citation pills expanding into a canopy source list |
| `prompt-suggestion.tsx` | `PromptSuggestions`, `PromptSuggestion` | `38px` `12px`-radius `--sb-leaf` prompt chips |
| `tool-call.tsx` | `ToolCall` | Flat `14px` disclosure card with `21px` status pill and `JetBrains Mono` args/result |
| `chain-of-thought.tsx` | `ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep` | Collapsible sage reasoning panel with vertical `--sb-vein` step stems |
| `code-block.tsx` | `CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses` | `24px` leaf-cut code container with `30px` mini-squircle copy tile |
| `markdown.tsx` | `Markdown` | Botanical prose renderer: Outfit headings, sage inline code, `24px` leaf-cut sage-wash quotes, `--sb-vein` tables |
| `text-shimmer.tsx` | `TextShimmer`, `Skeleton` | Sage-mist text sweep and `14px` `--sb-leaf` skeleton blocks |
| `drop-zone.tsx` | `DropZone` | `28px` leaf-cut dashed `--sb-stem` upload box with `45px` squircle icon |
| `rich-text-editor.tsx` | `RichTextEditor` | `24px` leaf-cut stem editor with `--sb-dew` toolbar of `30px` mini-squircles |
| `rating.tsx` | `Rating` | Primary sage stars over `--sb-scoop` resting stars; `21px` pill read-only or `30px` squircle radios |
| `trend-chip.tsx` | `TrendChip` | `21px` `12px`-radius solid botanical delta pill (`.sb-pill`) |
| `number-value.tsx` | `NumberValue` | `Intl.NumberFormat` Outfit tabular numerals with reduced-motion-safe count-up |
| `pressable-feedback.tsx` | `PressableFeedback` | `0.98` botanical scale press with translucent sage-dew ripple |
| `emoji-reaction.tsx` | `EmojiReactions`, `EmojiReactionButton`, `EmojiReactionAdd` | `30px` `12px`-radius reaction chips + `30px` mini-squircle add button |

### Layout & Data Visualisation (11)
| File | Exports | Shape & Botanical Spec |
|---|---|---|
| `resizable.tsx` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` | `1px` `--sb-vein` divider with `8px`-radius `--sb-leaf` grip pill |
| `widget.tsx` | `Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter` | `28px` leaf-cut dashboard card with `52px` Outfit header and `--sb-leaf` footer |
| `bar-chart.tsx` | `BarChart` | `10px` rounded-top bars (`--sb-scoop` resting, `--chart-1` active), dashed `--sb-vein` grid |
| `area-chart.tsx` | `AreaChart` | Single-series `--chart-1` sage curve over vertical dew gradient |
| `line-chart.tsx` | `LineChart`, `chartDomain` | Dashed `--sb-vein` grid, `10px` uppercase Outfit ticks, `--sb-stem` crosshair, leaf-cut tooltip |
| `donut-chart.tsx` | `DonutChart`, `ChartLegend`, `donutSegments`, `chartColor` | `--sb-leaf` track ring, Outfit `17px` center figure, `9px` rounded-square legend swatches |
| `composed-chart.tsx` | `ComposedChart` | Dual-axis `10px` rounded-top bars + lines with `--sb-leaf` column highlight |
| `radar-chart.tsx` | `RadarChart` | `--sb-leaf` outer rosette wash, dashed `--sb-vein` inner rings, Outfit axis labels |
| `radial-chart.tsx` | `RadialChart` | Concentric `--sb-leaf` progress rings or half-circle canopy gauge (`26px` Outfit center) |
| `sparkline.tsx` | `Sparkline` | `38px` trend curve over `--sb-vein` baseline with dew gradient and terminal marker |
| `chart-tooltip.tsx` | `ChartTooltip`, `ChartTooltipKey` | `24px` leaf-cut `.sb-canopy` value card with `9px` spec title and Outfit tabular totals |

---

## 7. Templates Overview

All four templates live under `templates/` and render directly onto `.sb-botanical-canvas` without redundant grey outer frames:

1. **Dashboard (`templates/dashboard/page.tsx`)** — Botanical merchant back-office featuring a flat `244px` sidebar, `46px` `⌘K` search field, two deep-sage `.sb-canopy-tile` KPIs alongside two sage-wash KPIs, a range-switching `AreaChart`, a sage-wash `DonutChart`, a filterable orders ledger with `21px` status pills and CSV export, a leaf-cut `New order` dialog, and a `28px` `.sb-dock` bar on mobile.
2. **Assistant (`templates/assistant/page.tsx`)** — Conversational shop analyst pairing the flat `244px` thread sidebar with leaf-cut assistant cards, sage-wash user bubbles, `ToolCall` / `ChainOfThought` disclosures, empty-state `PromptSuggestions` inside a `.sb-leaf-cut` welcome panel, and a leaf-cut `PromptInput` composer.
3. **Settings (`templates/settings/page.tsx`)** — Workspace configuration form using `14px` flat cards, `46px` stem-lined inputs with inline validation, `RadioCards` displaying `.sb-scoop` right-edge price bays, dew-tinted `Switch` rows, a warm-clay destructive `Alert`, and a `41px` leaf-cut confirmation `Dialog` paired with `Toaster` feedback.
4. **Landing (`templates/landing/page.tsx`)** — Marketing showcase anchored by a stem-tab `Navbar`, an asymmetric `41px` `.sb-leaf-cut` hero panel with Outfit display type, a three-column Sage Botanica spec triad (`9px` uppercase labels + `13px` sage figures), `54px` primary CTA bar, warm `.sb-clay-banner` strip, and a 6-column live component bento.
