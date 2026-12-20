# Sage Botanica

Genre: 自然植物

UINice Open Design System (MIT) · **Botanical leaf-cut & tonal sage architecture**. 81 component source files (Tailwind v4, Base UI primitives, shadcn/ui-compatible APIs) and 4 full-page application templates.

All component geometry and spacing are derived from the measured *Plant E-Commerce & Online Store App UI Kit* (Sage Botanica) specimen rather than shadcn/ui defaults: flat tonal sage layering (`#edf3ea` misty paper, `#dce8d6` sage wash, `#c3dcb7` parabolic scoop bay, `#f9fbf8` fog-white cards), asymmetric `41px` bottom-left leaf-cut hero corners, `45×45px` (`15px`-radius) squircle icon tiles, `46px` / `54px` controls, `21px` solid botanical status pills, flush-left `32×2px` active tab stem indicators, and zero drop shadows on cards, buttons, and inputs.

Component directory `<dir>`: **`sage`** → import from `@/components/sage/<name>`.
Stylesheets: `styles/sage/tokens.css` and `styles/sage/signature.css`.

## Five foundational rules

1. **Flat tonal layers, zero card shadows.** Cards, rows, buttons, and inputs never carry drop shadows. Separate elevation by stepping through `--background` (`#edf3ea`), `--card` (`#f9fbf8`), `--sb-leaf` (`#dce8d6`), and `--sb-scoop` (`#c3dcb7`). Reserve shadows strictly for floating overlays (`.sb-canopy` / `shadow-sb-canopy`) and the mobile bottom dock (`.sb-dock` / `shadow-sb-dock`).
2. **Signature asymmetric leaf geometry.** Hero panels, spotlight KPI tiles (`.sb-canopy-tile`), alerts, popovers, and dialogs carry the swept bottom-left leaf cut (`rounded-[14px] rounded-bl-[41px]` or `rounded-bl-[28px]`). Action slots embedded on the right edge of cards use the parabolic `.sb-scoop` bay (`rounded-l-[82px] rounded-r-[15px]`).
3. **Measured Sage Botanica control rhythm.** Default inputs and buttons stand `46px` tall (`54px` for wide hero CTAs, `38px` compact, `30px` mini), icon tiles use `45×45px` (`rounded-[15px]`) or `30×30px` (`rounded-[10px]`), and focus indicators use crisp `1.5px` outlines (`outline-offset: 2px`) rather than blurred focus rings.
4. **Botanical indicator grammar (no left vertical accent bars).** Active horizontal tabs and navbar links underline with a flush-left `32×2px` sage bottom stem bar; active sidebar and list items shift to `--sb-leaf` wash with a `1px` `--sb-scoop` full-perimeter ring and semibold `--sb-brand-text` ink (never left vertical bars); pagination and carousel indicators elongate the active dot into a `15×5px` capsule.
5. **Semantic tokens everywhere.** Never hard-code raw hex colours inside components. Reference `tokens.css` variables (`bg-background`, `bg-card`, `bg-(--sb-leaf)`, `bg-(--sb-scoop)`, `border-(--sb-stem)`, `border-(--sb-vein)`, `text-(--sb-brand-text)`, `text-(--sb-mist)`, `var(--chart-1…5)`) so misty light mode and deep forest dark mode stay balanced.

See `STYLE.md` for the full measured dimensions table, token architecture, and 81-component index.

## Signature classes

`.sb-botanical-canvas` `.sb-leaf-cut` `.sb-leaf-panel` `.sb-card-leaf` `.sb-scoop` `.sb-clay-banner` `.sb-canopy-tile` `.sb-cta` `.sb-leaf-btn` `.sb-squircle` `.sb-squircle-mini` `.sb-field` `.sb-pill` `.sb-stem-tabs` `.sb-active-leaf` `.sb-dock` `.sb-canopy` `.sb-display` `.sb-banner-title` `.sb-price` `.sb-cents` `.sb-kicker` `.sb-spec-label` `.sb-dot-bar` `.sb-press` `.sb-ping` `.sb-shimmer` `.sb-shimmer-text` (defined in `styles/sage/signature.css`).
