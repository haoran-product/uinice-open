# Navbar

`import { … } from "@/components/cyanotype/navbar"` · source: `components/cyanotype/navbar.tsx`

Cyanotype Plan top navigation bar: 64px height (--hb-h-nav, 74px on wide viewports), 25px horizontal inset
(--hb-pad-nav), 0.5px architectural hairline rule (.hb-rule), 36px circular brand indicator disc (.hb-indicator)
with Space Grotesk title, and an .hb-overlay mobile menu drawer below md.
  <Navbar sticky><NavbarBrand href="/" logo={<Grid2x2 />}>Kōzō Plan</NavbarBrand>
    <NavbarLinks><NavbarLink href="/docs">Docs</NavbarLink>…</NavbarLinks><NavbarSpacer />
    <NavbarActions><Button variant="secondary" size="sm">Start free</Button></NavbarActions>
    <NavbarMenu><NavbarLink href="/docs">Docs</NavbarLink>…</NavbarMenu></Navbar>

Circular 36px blueprint indicator logo + Space Grotesk product name.

Inline link row, hidden below md (use <NavbarMenu> there).

A nav link. Active links lock with full-perimeter .hb-selected styling (never a left bar).

Mobile menu: a menu button (below md only) that opens the links in an .hb-overlay panel.

## Exports

`Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu`

## Built on

[button](button.md)

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
