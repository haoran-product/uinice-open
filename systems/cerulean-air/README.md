# Cerulean Air

Genre: 晴空天青

UINice Open Design System (MIT) · **airy sky-cloud SaaS & AI workspace**, crafted for luminous sky-mist SaaS and AI workspaces. 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 full-page templates.

Every measure follows Cerulean Air's calibrated sky-mist geometry rather than shadcn defaults: luminous `#e9f4fc` sky-mist canvas, borderless pure white `24px` cards (`px-[22px] py-[20px]`), `28px` atmospheric cerulean-to-teal hero panels (`.ca-atmos`), a `52px` floating pill navigation rail (`.ca-nav-rail`) with solid ocean-ink active pills (`.ca-ink`), `42px` full-pill buttons, `44px` circular header orbs (`.ca-orb`) paired with `32px` `10px`-rounded card action squircles (`.ca-tile-btn`), `14px` sunken inner rows (`.ca-sunken-row`), and upright **Outfit Light / ExtraLight** display heads (`44px`) and numerals (`36 / 56 / 88px`).

Component folder `<dir>`: **`cerulean`** → import from `@/components/cerulean/<name>`.
Styles: `styles/cerulean/tokens.css` and `styles/cerulean/signature.css`.

## Five rules you never break

1. **Pure white `24px` cards float borderless on the sky-mist canvas.** Never wrap default cards in gray borders or `shadow-sm`. Use `rounded-[24px] bg-card px-[22px] py-[20px]` directly on `bg-background` (`#e9f4fc` light / `#06111c` dark). Reserve `.ca-atmos` (`28px` cerulean-to-teal gradient) for one hero telemetry or AI answer panel per screen, and `shadow-ca-float` exclusively for floating overlays.
2. **Full-pill controls and two distinct icon-button shapes.** Every button, nav pill, date filter, and single-line input is `rounded-full` (`42px` default button, `40px` nav pill & input, `34px` compact button). Top chrome icon buttons are `44px` circular orbs (`.ca-orb`); card-corner icon buttons are `32px` `10px`-rounded squircles (`.ca-tile-btn`).
3. **Two-tier selection grammar.** Top-level navigation (`.ca-nav-rail`, `Segment`, `Tabs` well, floating `.ca-dock`) flips the current item to a solid ocean-ink capsule (`.ca-ink`, `bg-foreground text-background`). Secondary sidebar items, chat lists, and table rows use `14px`-rounded sky-tint blocks (`.ca-active-row`, `bg-(--ca-tint) text-(--ca-tint-ink)`).
4. **Light-weight Outfit scale contrast, never semibold shadcn headings.** Page titles are `44px Outfit Light` (`.ca-h1`), KPI values are `36px Outfit Light` (`.ca-num-md`), hero readouts are `56px / 88px Outfit Light / ExtraLight` (`.ca-num-lg`, `.ca-num-xl`), body is `14px DM Sans Regular`, and table/file identifiers are `11px / 13px DM Mono`. Icons use lightweight `1.35px` strokes.
5. **No hard-coded hex colours.** Pull every colour from `tokens.css` (`bg-background`, `bg-card`, `bg-(--ca-sunken)`, `bg-(--ca-tint)`, `text-(--ca-tint-ink)`, `bg-primary`, `var(--ca-up)`, `var(--ca-down)`, `var(--ca-warn)`, `var(--chart-1…5)`), so both light sky-mist and dark deep-ocean modes stay balanced.

The full rule list and measured-vs-shadcn table live in `STYLE.md`.

## Signature looks

`.ca-primary` `.ca-ink` `.ca-capsule` `.ca-orb` `.ca-tile-btn` `.ca-card` `.ca-atmos` `.ca-atmos-banner` `.ca-atmos-dot` `.ca-sunken-row` `.ca-active-row` `.ca-nav-rail` `.ca-dock` `.ca-float` `.ca-index-dot` `.ca-pill-tag` `.ca-callout-pill` `.ca-display` `.ca-h1` `.ca-num-xl` `.ca-num-lg` `.ca-num-md` `.ca-num-sm` `.ca-micro` `.ca-confidence-track` `.ca-press` `.ca-ping` `.ca-shimmer` `.ca-shimmer-text` (all in `signature.css`).
