# Navbar

`import { … } from "@/components/helios/navbar"` · source: `components/helios/navbar.tsx`

Tactical HUD status bar and channel tab strip: 1.5px bottom instrument frame, double-chamfered brand emblem,
34px (--hh-ctl) Azeret Mono uppercase channel links with a 3px gold active bottom rail and [ BRACKET ] markers,
and an unclipped bracketed popover drawer below md.
Usage: <Navbar sticky><NavbarBrand href="/">HELIOS</NavbarBrand><NavbarLinks><NavbarLink active>Ops</NavbarLink></NavbarLinks><NavbarSpacer /><NavbarActions>…</NavbarActions></Navbar>

## Exports

`Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu`

## Built on

[button](button.md)

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
