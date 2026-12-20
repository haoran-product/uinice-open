# Terracotta Linen

Genre: 暖陶亚麻编辑风

UINice Open Design System (MIT) · **Measured warm-linen app-panel & hairline craft**. 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 editorial workspace templates.

Every measure follows a calibrated warm-linen app-panel specification (`Border/Width/Regular = 0.5`, `TextInput 32/40px`, `Button 32/36/44px`, `App header 52/64px`, `Tag 6px`, `Checkbox 20px`, `ToggleSwitch 36×20`, `Sidebar 256px`, `3px` track, `1.5` icon stroke) paired with Terracotta Linen's warm ivory paper, three-tier charcoal ink, matte terracotta clay `#c6613f`, Source Sans 3, and JetBrains Mono.

Component folder `<dir>`: **`terracotta`** → import from `@/components/terracotta/<name>`.
Styles: `styles/terracotta/tokens.css` and `styles/terracotta/signature.css`.

## Five rules you never break

1. **0.5px translucent charcoal hairlines, zero card shadows.** Every container, card, input, table, and sidebar edge uses `border-[0.5px]` in translucent charcoal (`--tl-hair` 15% / `--tl-hair-mid` 30% / `--tl-hair-strong` 40%, dark `#dedcd1` at the same opacity). Only three surfaces ever carry shadow: the chat composer (`shadow-tl-composer`), floating menus/tooltips (`shadow-tl-float`), and modals (`shadow-tl-modal`).
2. **One matte terracotta clay action per screen.** `<Button>` (`default` = `.tl-clay`, matte `#c6613f` light / `#d97757` dark with AA warm charcoal ink `#141413`, zero gradient, zero drop shadow) carries the single primary action. Supporting actions use `secondary` (`.tl-hair-btn`), `ink` (`.tl-ink-btn`), `ghost`, or `outline`.
3. **App containers & fullscreen sheets, not floating SaaS cards.** Inline cards use `.tl-frame` (`10px` radius, `52px` bottom-ruled `CardHeader`, `24px` `CardContent`, `41px` `CardFooter`). Fullscreen app workspaces pair a flush `256px` warm-linen `Sidebar` (`0.5px` right hairline) with a `12px` linen margin wrapping a `16px`-radius `.tl-page-sheet`.
4. **Measured radii, double-ring focus, and 1.5px icon strokes.** Tags and badges are `6px` squircles (never pill capsules); default buttons and inputs are `8px`; inline frames are `10px`; popovers and user chat bubbles are `12px`; fullscreen sheets, dialogs, and composers are `16px`. Keyboard focus uses `.tl-focus` (2px paper-offset outline), and all icons use `1.5` stroke weight.
5. **No hard-coded hex colours and zero AI slop.** Pull all paper, charcoal ink, terracotta clay, monochrome chart scale, and semantic tones from `tokens.css` (`bg-(--tl-linen)`, `bg-(--tl-parchment)`, `bg-card`, `text-foreground`, `text-(--tl-ink-2)`, `text-(--tl-ink-3)`, `var(--chart-1…5)`). Never add colored status dots, solid-colored KPI cards, gradients, backdrop glass blur, or left accent bars.

The full rule list and measured-vs-shadcn table live in `STYLE.md`.

## Signature looks

`.tl-clay` `.tl-hair-btn` `.tl-ink-btn` `.tl-frame` `.tl-page-sheet` `.tl-bar` `.tl-rule` `.tl-tag` `.tl-composer` `.tl-nav-active` `.tl-folio-well` `.tl-folio-chip` `.tl-folio-row` `.tl-folio-meter` `.tl-editorial-caption` `.tl-focus` `.tl-meta` `.tl-display` `.tl-cents` `.tl-press` `.tl-pulse-ink` `.tl-shimmer` `.tl-shimmer-text` (all in `signature.css`).
