# Navbar

`import { … } from "@/components/carbon/navbar"` · source: `components/carbon/navbar.tsx`

Measured 48px IBM Carbon v11 UI Shell Header (.ce-shell-header) in Carbon Gray 100 (#161616) with 1px Gray 80 bottom divider, full-height 48px navigation links (.ce-shell-link) carrying a 3px bottom IBM Blue active bar, and flush 0px mobile panel.
  <Navbar sticky><NavbarBrand href="/" logo={<Grid2x2 />}>Meridian Clearing</NavbarBrand>
    <NavbarLinks><NavbarLink href="/docs">Docs</NavbarLink>…</NavbarLinks><NavbarSpacer />
    <NavbarActions><Button variant="secondary" size="sm">Start free</Button></NavbarActions>
    <NavbarMenu><NavbarLink href="/docs">Docs</NavbarLink>…</NavbarMenu></Navbar>

UI Shell brand prefix + product name, flush inside the 48px dark header bar.

Full-height 48px inline header link strip with a 1px vertical divider from the brand slot.

48px UI Shell header link with 3px bottom IBM Blue active indicator; switches to 32px Blue 10 tinted row inside NavbarMenu.

Mobile menu trigger (48px square shell action) opening a sharp 0px Carbon floating menu below md.

## Exports

`Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu`

## Built on

[button](button.md)

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
