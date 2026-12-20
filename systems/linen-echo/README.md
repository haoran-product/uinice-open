# Linen Echo

Genre: 素白声学工作台 (Crisp linen-white voice & curation workbench)

UINice Open Design System (MIT) · **Pure white canvas (#FFFFFF) paired with a soft linen-gray sidebar rail (#FAFAFA), near-black studio ink (#0F0F10), translucent black hairline seams (7.5% / 10%), 3-layer and 6-layer 6% optical ring shadows, 26px floating capsule composers, 40px rounded-square launch tiles, 4px-track solid-dot sliders, 42px ink-underlined tabs, and 40px chevron selector rows**. 81 component files (Tailwind v4, Base UI, shadcn/ui-compatible), 4 interactive museum audio-guide templates, light and dark themes.

Component folder `<dir>`: **`linen`** → import from `@/components/linen/<name>`.
Styles: `styles/linen/tokens.css` and `styles/linen/signature.css`.
Fonts (SIL OFL 1.1): `Schibsted Grotesk` (neo-grotesque editorial display), `Inter` (UI & copy), `Fragment Mono` (timecodes, counters, and tabular figures).

## Five rules you never break

1. **Every signature lives in the default state of core components.** `<Button>` defaults to a 36px near-black `#0F0F10` `10px`-radius action (with 32px `10px`-radius bordered white utility controls and 36px circular orbs), `<Card>` defaults to a `16px` surface framed by the 3-layer 6% optical ring shadow (`.le-ring-card`) plus `24px` showcase banners (`.le-banner-card`), `<Tabs>` defaults to `42px` text tabs with a `1.5px` near-black active bottom rule (`.le-tab-ink`), `<Slider>` defaults to a `4px` full-pill rail with a solid `12px` charcoal dot thumb (`#2E2E2E`, zero border/shadow), `<SelectTrigger>` defaults to a `40px` `10px`-radius chevron-trailing selector row (`.le-chevron-row`), `<PromptInput>` defaults to a `52px` `26px`-radius floating capsule (`.le-capsule`) with a `36px` circular send orb, and `<Sidebar>` defaults to a `256px` `#FAFAFA` rail with `32px` `8px`-radius wash-active rows.
2. **Keep the interface almost entirely monochrome.** Reserve `#FFFFFF` for the primary canvas and cards, `#FAFAFA` for the sidebar rail and secondary wells, `#0F0F10` for primary ink and primary actions, `rgba(0, 0, 0, 0.53)` for secondary labels, and `rgba(0, 0, 0, 0.043)` for subtle hover/active washes. Use `#007AFF` sparingly for keyboard focus rings and explicit text links; let color enter through atmospheric CSS cover gradients, artwork previews, and restrained semantic badges.
3. **Preserve concentric corner radii and 6% optical ring elevation.** Follow the measured radius scale (`6px` kbd/badges → `8px` sidebar items & chips → `10px` buttons & selector rows → `12px` search fields & 40px quick tiles → `14px` dropdowns → `16px` workbench cards → `18px` command dialogs → `24px` showcase banners → `26px` prompt capsules → `9999px` orbs/switches/sliders) and pair them with `0 0 0 1px rgba(0,0,0,0.06)` optical micro-rings rather than heavy drop shadows.
4. **Zero left vertical accent bars and zero 2px colored bottom progress bars.** Never decorate sidebar items, alerts, blockquotes, lists, or cards with `border-left`, `border-inline-start`, vertical `::before`/`::after` strips, or left inset shadows. Express selection through `4.3%` black wash fills, font weight, full-perimeter borders, or crisp `1.5px` monochrome tab underlines.
5. **Zero colored status dots.** Communicate live, approved, drafting, or processing states through text-led `20px` badges, `.le-shimmer-text` ink sweeps, and acoustic equalizer bars (`.le-eq-bar`) — never green/yellow/red/gray circles. Chart legends and map markers use `8px` `2px`-radius micro-squares (`.le-swatch-sq`).

The full specification, live-measured dimensions table, dark-mode mapping, and 81-component index live in `STYLE.md`.

## Signature classes

`.le-display` `.le-display-hero` `.le-display-page` `.le-display-sub` `.le-figure` `.le-kicker` `.le-rail` `.le-nav-item` `.le-topbar` `.le-search-pill` `.le-outline-btn` `.le-ring-card` `.le-banner-card` `.le-capsule` `.le-orb-btn` `.le-tile-40` `.le-chevron-row` `.le-tab-ink` `.le-seg-track` `.le-seg-pill` `.le-float-6` `.le-float-glass` `.le-slider-track` `.le-slider-dot` `.le-chip-row` `.le-swatch-sq` `.le-press` `.le-focus` `.le-shimmer-text` `.le-eq-bar` (all in `signature.css`).

## Fonts & License

All CSS rules, tokens, SVG charts, components, museum audio-guide copy, gradients, and templates in Linen Echo are authored independently under the MIT License. Bundled fonts: Schibsted Grotesk (SIL OFL 1.1), Inter (SIL OFL 1.1), and Fragment Mono (SIL OFL 1.1).
