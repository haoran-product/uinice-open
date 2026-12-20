# Helve Foundry

Genre: 瑞士铸字样本

UINice Open Design System (MIT) · **Modern Flat Swiss Type Foundry Specimen** (v3). 81 component files (85 React components, Tailwind v4, Base UI, shadcn/ui-compatible), 4 contemporary Swiss independent type foundry templates.

Built for contemporary Swiss typographic precision: crisp archival white canvas (`#f8f8f6`), pure white specimen sheets (`#ffffff`) framed by refined `1px` neutral hairlines (`#e0e0d8` / `#c2c2b8`), stark carbon ink (`#0d0d0d`), and a single restrained cadmium cobalt-yellow focal anchor (`#e5b800` light / `#f5c816` dark) with AAA carbon ink. Flat `2px` micro-cut controls, `4px` architectural sheets, a crystal-clear five-tier flat button hierarchy, monochrome data charts with `tabular-nums`, upright **Archivo** display headings, **Inter** UI prose, and **IBM Plex Mono** specimen indices.

Component folder `<dir>`: **`helve`** → import from `@/components/helve/<name>`.
Styles: `styles/helve/tokens.css` and `styles/helve/signature.css`.

## Five rules you never break

1. **Modern flat surfaces, `1px` hairlines, zero card shadows.** Controls use `2px` micro-corners (`--ha-ctl-r`), cards and overlays use `4px` corners (`--ha-card-r`). Never apply hard offset shadows, drop shadows on cards/buttons/inputs, heavy `2px–3px` borders, `frosted glass blur`, or background gradients. Only true floating overlays use restrained `--ha-float`.
2. **Enforce the five-tier flat button hierarchy.** `default` (`.ha-btn-primary`, solid carbon + white) for primary commitment; `accent` (`.ha-btn-cadmium`, solid cadmium + AAA black, max 1 per screen) for the sole focal CTA; `secondary` (`.ha-btn-secondary`, flat neutral stone fill + `1px` hairline) for companion actions; `outline` (`.ha-btn-outline`, transparent + crisp `1px` neutral line) for utilities; `ghost` (`.ha-btn-ghost`) for quiet inline tools; `destructive` (`.ha-btn-destructive`, flat crimson) for danger confirmations.
3. **Pure-card KPIs & monochrome Swiss charts.** Every KPI tile stays on `--card` with `1px` hairlines and `tabular-nums` (never gaudy filled stat blocks). Charts use the monochrome carbon-to-stone palette (`--chart-1…5`) with a single cadmium highlight — never rainbow palettes.
4. **Zero AI slop decorations.** Never add left vertical accent bars, `2px` bottom colored stripes, colored status dots (`Badge` and `Alert` communicate status purely through clean text color and icons), fake window dot trios, or all-caps tracked bracket pills.
5. **Honour the typographic roles & `1.5px` icon stroke.** Display heads use upright bold **Archivo** (`.ha-display` / `.ha-split-head`, `-0.03em`). UI copy runs in `14px` **Inter**. Specimen indices, table columns, and aligned figures use **IBM Plex Mono** (`.ha-meta`, `.ha-tnum`). Icons use `1.5px` strokes.

The full specification and five-tier button table live in `STYLE.md`.

## Signature looks

`.ha-btn-primary` `.ha-btn-cadmium` `.ha-btn-secondary` `.ha-btn-outline` `.ha-btn-ghost` `.ha-btn-destructive` `.ha-specimen` `.ha-card-sheet` `.ha-rule-field` `.ha-window-bar` `.ha-specimen-head` `.ha-foundry-rule` `.ha-overlay` `.ha-index` `.ha-index-focal` `.ha-split-head` `.ha-index-bar` `.ha-active-row` `.ha-pill` `.ha-orb` `.ha-ruler` `.ha-grid-cells` `.ha-meta` `.ha-display` `.ha-metric-value` `.ha-tnum` `.ha-cents` `.ha-press` (all in `signature.css`).
