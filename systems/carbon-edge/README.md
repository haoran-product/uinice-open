# Carbon Edge

Genre: 锐蓝钢尺

UINice Open Design System (MIT) · **Swiss-industrial IBM Carbon v11 precision**. 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 templates.

Every dimension is built on a strict steel-rule industrial grid specification rather than shadcn/ui defaults: strictly `0px` square geometry on panels/controls/inputs/tags (only Toggles, Radios, and Avatars are circular), bottom-bordered filled layer fields (`.ce-field`), 48px Carbon Gray 100 UI Shell top header (`.ce-shell-header`), 256px flush left panel with Blue 10 tinted active blocks and 1px perimeter frames (`.ce-nav-active`), 40px/48px controls, Carbon Gray 80 solid secondary buttons (`.ce-secondary`), 64px split-bar modal footers (`.ce-modal-footer`), monochrome IBM Blue to Graphite charts, text-only semantic tags (zero status dots), and IBM Plex Sans (Light / Regular / SemiBold) paired with IBM Plex Mono.

Component folder `<dir>`: **`carbon`** → import from `@/components/carbon/<name>`.
Styles: `styles/carbon/tokens.css` and `styles/carbon/signature.css`.

## Five rules you never break

1. **Zero border radius on architecture and status tags, circular only on Toggles, Radios, and Avatars.** Every tile, button, field, tag, table, tab, switcher, modal, menu, checkbox, and progress bar is `rounded-none` (`0px`). Communicate statuses with calm neutral borders and high-contrast text (zero status dots).
2. **Bottom-bordered layer fields and crisp 2px inset focus.** Never draw 4-sided rounded inputs or blurred `ring-3` focus halos. Inputs, textareas, and selects use `.ce-field` (`bg-(--ce-field)` + `1px` bottom `#8d8d8d` rule) and `.ce-focus` (`2px solid var(--ce-focus)` inset outline).
3. **Carbon button hierarchy: one IBM Blue primary, solid Gray 80 secondary, 1px blue tertiary.** Default `<Button>` is `.ce-primary` (`#0f62fe`), `secondary` is `.ce-secondary` (Carbon Gray 80 `#393939` charcoal with white ink — never a white bordered box), `outline` is `.ce-tertiary` (`1px #0f62fe` border), and `destructive` is `.ce-danger` (`#da1e28`).
4. **Stepped neutral layers and IBM Blue focus instead of floating cards, tinted hero fills, or left accent bars.** Never wrap pages in floating padded SaaS cards, drop shadows, solid tinted KPI blocks, or coloured left vertical bars. Use the 48px `.ce-shell-header` + 256px flush `.ce-shell-nav` (32px rows, `.ce-nav-active` Blue 10 fill + 1px perimeter frame), flat neutral `.ce-tile` surfaces, monochrome IBM Blue to Graphite charts, and reserve `shadow-ce-float` (`0 2px 6px rgba(0,0,0,0.30)`) strictly for floating overlays.
5. **Measured IBM Carbon type scale and zero hard-coded hex colours.** Use Regular (400) for body/controls (`14px/18px tracking-[0.16px]`), SemiBold (600) for compact headings/table headers/active nav, Light (300) for expressive hero display (`42px`/`54px`), and `12px/16px tracking-[0.32px]` for labels and IBM Plex Mono metadata (`.ce-label`, `.ce-meta`). Pull all colours from `tokens.css`.

The full rule list and measured-vs-shadcn table live in `STYLE.md`.

## Signature looks

`.ce-primary` `.ce-secondary` `.ce-tertiary` `.ce-danger` `.ce-ghost` `.ce-focus` `.ce-field` `.ce-check-box` `.ce-switcher` `.ce-switcher-item` `.ce-tile` `.ce-tile-raised` `.ce-tile-accent` `.ce-tile-click` `.ce-shell-header` `.ce-shell-link` `.ce-shell-nav` `.ce-nav-active` `.ce-tree-active` `.ce-tab-line` `.ce-tab-contained` `.ce-table-head` `.ce-table-batch` `.ce-tag` `.ce-notice` `.ce-notice-hc` `.ce-float` `.ce-modal-footer` `.ce-step-rail` `.ce-display` `.ce-heading` `.ce-label` `.ce-meta` `.ce-num` `.ce-cents` `.ce-motion` `.ce-ping` `.ce-shimmer` `.ce-shimmer-text` (all in `signature.css`).
