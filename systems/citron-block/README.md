# Citron Block

Genre: 新粗野 · 块面

UINice Open Design System (MIT) · **Neo-brutalist Citron Blocks**. 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 full page templates.

Every measure comes from Citron Block's neo-brutalist geometry specification rather than shadcn defaults: cream paper ground (`#fbf4dc`) and olive ink dark ground (`#3a3829`), crisp `2px solid #000000` borders, hard `4px 4px 0 0 #000000` offset shadows with zero blur, a single `5px` corner radius (`0px` on square-cut tables, checkboxes, and edge drawers), `40px` controls (`sm 36px`, `lg 44px`), `48px` citron table headers, `50px` table rows, and bold **DM Sans** paired with uppercase **DM Mono** kickers.

Component folder `<dir>`: **`citron`** → import from `@/components/citron/<name>`.
Styles: `styles/citron/tokens.css` and `styles/citron/signature.css`.

## Five rules you never break

1. **2px solid black edges, 4px hard offset shadows, zero blur.** Every block, control, and overlay is framed in `2px solid #000000` in both light and dark modes. Depth is always a sharp offset (`4px 4px 0 0` default `.cb-block`, `-4px -4px` reverse `.cb-pop`, `6px 6px` modals `.cb-modal`, `2px 2px` tight accents). Never use blurred shadows (`shadow-sm/md/lg`), grey hairlines, glass blur, or film grain.
2. **One radius (`5px`), square where structural.** Cards, buttons, inputs, tabs, badges, tooltips, and dialogs share `rounded-(--cb-radius)` (`5px`). Checkboxes, tables, edge sheets/drawers, and marquees are square (`0px`). Only avatars, switches, slider thumbs, and status dots are `rounded-full`.
3. **One citron action per screen (`#facc00` + `#000000` ink).** `<Button>` (`default` = `.cb-action`) is flat citron yellow with black ink, black 2px border, and 4px shadow that sinks `4px, 4px` into its shadow on hover. Never put white text on citron. Secondary buttons are white `.cb-neutral` blocks; destructive buttons are coral red (`--cb-err-fill`) with black ink.
4. **Honour the spec-calibrated scale and bold weights.** Controls are `40px` (`--cb-h`), small `36px` (`--cb-h-sm`), large `44px` (`--cb-h-lg`); cards have `24px` padding (`--cb-pad`); tables have `48px` citron headers and `50px` rows. Body is DM Sans Medium (`500`); every heading, control, label, and table cell that acts or leads is Bold (`700`) or ExtraBold (`800`). Small eyebrows and metadata use `.cb-kicker` (DM Mono Bold uppercase).
5. **No hard-coded hex colours.** Pull all paper, ink, citron, periwinkle, and status colours from `tokens.css` (`bg-background`, `bg-paper`, `bg-paper-alt`, `bg-card`, `text-ink`, `text-ink-dim`, `bg-primary`, `bg-citron-tint`, `var(--chart-1…5)`), so cream light and olive-ink dark both hold full contrast.

The full rule list and measured-vs-shadcn table live in `STYLE.md`.

## Signature looks

`.cb-block` `.cb-slab` `.cb-frame` `.cb-overlay` `.cb-modal` `.cb-marquee` `.cb-divider` `.cb-action` `.cb-neutral` `.cb-danger` `.cb-pop` `.cb-sink` `.cb-field` `.cb-active` `.cb-inverted` `.cb-badge` `.cb-kicker` `.cb-mono-tag` `.cb-display` `.cb-figure` `.cb-cents` `.cb-press` `.cb-ping` `.cb-shimmer` `.cb-shimmer-text` (all in `signature.css`).
