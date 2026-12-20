# Riso Press

Genre: 孔版油印

UINice Open Design System (MIT) · **3-drum Risograph print craft**. 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 print-editorial templates.

Every measure comes from Riso Press's 3-drum Risograph print specification rather than shadcn defaults: uncoated 170gsm cream cotton stock, square-cut `0px` corners, 2px ink frames, 3px section head rules, 2px/3px federal blue misregistration plates with zero blur, and towering upright condensed Antonio display type.

Component folder `<dir>`: **`riso`** → import from `@/components/riso/<name>`.
Styles: `styles/riso/tokens.css` and `styles/riso/signature.css`.

## Five rules you never break

1. **Square cut, zero blur.** Every rectangle is `rounded-none` (`0px`). Only tags/pills (`.dr-tag`), dots, avatars, and step discs (`.dr-step`) are `rounded-full`; colour swatches alone use `rounded-[4px]`. Never use `shadow-sm/md/lg` or `backdrop-blur` — depth is a hard `2px`/`3px` drum-2 blue misregistration plate (`.dr-ink`, `.dr-overlay`).
2. **One primary ink block per screen.** Use `<Button>` (`default` = `.dr-ink`, drum-1 carmine with 2px ink frame and 2px blue plate) for the single primary action. Everything else is `secondary` (`.dr-plate`), `ghost`, or `outline`.
3. **Set pages like print, not SaaS card grids.** Separate regions with `3px` head rules (`border-t-[3px]`) and `1px` 40% ink column hairlines (`.dr-columns`), on `max-w-[1180px] px-(--dr-page-margin) pt-[32px]` with a bleeding `.dr-ribbon` and bottom `.dr-colophon`.
4. **Honour the measured type roles.** Display heads and hero figures use upright uppercase **Antonio** (`.dr-display`, `.dr-poster`, never italic). Kickers, labels, table heads, axis ticks, and folios use **Spline Sans Mono** uppercase (`8/9/10/11px`, tracking `+12%` to `+20%`). Body copy is `14px/1.5` **Work Sans**.
5. **No hard-coded hex colours.** Pull all ink and stock colours from `tokens.css` (`bg-background`, `bg-card`, `text-foreground`, `bg-primary`, `var(--dr-ink-blue)`, `var(--dr-ink-yellow)`, `var(--dr-spark)`, `var(--chart-1…5)`), so light cream stock and dark black-stock proofing both work.

The full rule list and measured-vs-shadcn table live in `STYLE.md`.

## Signature looks

`.dr-ribbon` `.dr-ribbon-bleed` `.dr-kicker` `.dr-label` `.dr-folio` `.dr-ghost` `.dr-display` `.dr-poster` `.dr-lead-rule` `.dr-broken-rule` `.dr-colophon` `.dr-dot` `.dr-tally` `.dr-sunburst` `.dr-sheet` `.dr-columns` `.dr-stat-band` `.dr-sticker` `.dr-chip` `.dr-tag` `.dr-step` `.dr-ink` `.dr-plate` `.dr-line-field` `.dr-overlay` `.dr-halftone` `.dr-halftone-ink` `.dr-grain` `.dr-num` `.dr-press` `.dr-ping` `.dr-shimmer` `.dr-shimmer-text` (all in `signature.css`).
