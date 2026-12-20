# Helios HUD

Genre: 战术遥测仪表

UINice Open Design System (MIT) · **cybernetic brutalist tactical HUD & telemetry console**. 81 files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 tactical templates.

Built on Relic Interface System geometry: zero border radius (`--radius: 0px`), 1.5px instrument frames, 45° chamfer cuts, four-corner reticle brackets, segmented LED meters, and dual-mode optics (warm obsidian void with crimson 24px wireframe grid in dark mode; cool drafting paper with slate blueprint grid in light mode). Primary actions lock in tactical gold with telemetry cyan, emerald, and crimson signal channels.

Component folder `<dir>`: **`helios`** → import from `@/components/helios/<name>`.
Styles: `styles/helios/tokens.css` and `styles/helios/signature.css`.

## Five rules you never break

1. **Zero border radius everywhere.** Never use `rounded-sm/md/lg/xl/2xl/full` — even avatars, status dots, switches, and bar charts are square (`rounded-none`) or 45° chamfered (`.hh-cut` / `.hh-cut-2`).
2. **Relic tokens only, never shadcn defaults or hard-coded colours.** Use `--hh-*` sizing/spacing tokens (`h-(--hh-ctl)`, `p-(--hh-pad-tile)`, `border-(length:--hh-frame)`), the `text-hh-*` type ramp (`text-hh-micro` through `text-hh-display`), and semantic colour tokens (`bg-card`, `text-(--hh-brand-text)`, `var(--chart-1…5)`). Never write hex codes or `rgb()` inside components.
3. **One double-chamfered primary override per screen region.** The single decisive action uses `<Button>` (`variant="default"`, `.hh-primary`). Everything else uses `secondary` (`.hh-raised`), `outline` (`.hh-brackets`), or `ghost` (bottom underline).
4. **No soft shadows on cards and no left vertical accent bars.** Panels separate via 1.5px frames (`border-(length:--hh-frame)`), `.hh-brackets`, `.hh-rail-top`, and 1px hairline rules (`border-(length:--hh-hair)`). Only floating layers (dialogs, sheets, menus, popovers, toasts) carry `shadow-hh-overlay` and never use `clip-path`. Never use left-edge accent bars for selection or status — lock with full 1.5px frames, warm amber washes, `.hh-brackets`, and `.hh-dot` beacons instead.
5. **Status and numbers are always machine-legible.** Status colour always pairs a 7px square dot (`.hh-dot`) or full channel-coloured frame with an uppercase Azeret Mono word or `[ BRACKET ]` tag. All labels, IDs, timestamps, and numeric readouts use tabular `font-hh-mono` with `//` channel delimiters.

The full rule list (geometry tokens, colour channels, actions, surfaces, type, charts, templates) is `STYLE.md`.

## Signature looks

`.hh-primary` `.hh-raised` `.hh-cut` `.hh-cut-2` `.hh-cut-tl` `.hh-brackets` `.hh-rail-top` `.hh-led` `.hh-dot` `.hh-glow` `.hh-bracket-label` `.hh-scan` `.hh-cell` `.hh-chamfer-panel` `.hh-sheet` `.hh-gold` `.hh-hud-grid` `.hh-viewport-frame` `.hh-badge-hex` `.hh-icon-chip` `.hh-field` `.hh-selected` `.hh-track` `.hh-radar-sweep` (in `signature.css`).
