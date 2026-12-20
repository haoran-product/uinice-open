# Navbar

`import { … } from "@/components/sage/navbar"` · source: `components/sage/navbar.tsx`

Botanical top navigation measured from Sage Botanica: 38px 12px-squircle brand tile + uppercase 18px Outfit wordmark,
stem-underlined navigation links (active carries a flush-left 32×2px herbal sage bar), spacer, and squircle/CTA actions.
Mobile menu opens a leaf-cut .sb-canopy popover with 38px sage-wash rows.

Brand squircle + 18px bold Outfit wordmark. Renders an <a> when `href` is set; pass `render={<Link href="/" />}` for Next.js.

Inline botanical stem-tab link row, hidden below md (use <NavbarMenu> on narrow screens).

A nav link. Quiet mist by default; active renders semibold sage with Sage Botanica's 32×2px flush-left bottom stem bar.

Mobile menu: a 38px botanical squircle trigger below md that opens links inside an .sb-canopy popover.

## Exports

`Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu`

## Built on

[button](button.md)

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
