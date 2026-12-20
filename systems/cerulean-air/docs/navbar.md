# Navbar

`import { … } from "@/components/cerulean/navbar"` · source: `components/cerulean/navbar.tsx`

Cerulean Air 56px open sky-canvas header: 32px cerulean-to-teal gradient mark + 22px Outfit regular wordmark on the left,
a 52px floating white pill-rail (.ca-nav-rail) in the center whose active item flips solid ocean-ink (.ca-ink, 40px tall, 16px side padding),
and 44px circular chrome orbs + 40px gradient avatar on the right. Below md, links collapse into a 24px .ca-float popover.

32px atmospheric gradient mark + 22px Outfit Regular brand title. Renders <a> when href/render is set.

Centered 52px white floating capsule rail (.ca-nav-rail), hidden below md.

40px full-pill nav link inside the capsule rail; active flips to solid ocean-ink (bg-foreground text-background).

Mobile menu trigger (44px orb below md) opening a 24px .ca-float popover panel.

## Exports

`Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu`

## Built on

[button](button.md)

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
