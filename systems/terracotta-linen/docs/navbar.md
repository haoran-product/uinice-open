# Navbar

`import { … } from "@/components/terracotta/navbar"` · source: `components/terracotta/navbar.tsx`

Full-width 64px top bar matching the fullscreen app header: flat warm linen surface with a 0.5px bottom hairline,
28px rounded-[8px] brand mark, 14px secondary-ink links (semibold foreground + bottom terracotta underline when active),
and hairline action controls. Below md, links collapse into a 12px-radius floating popover (0 2px 8px shadow).

Brand mark + title. Renders an <a> when `href` is set; pass `render={<Link href="/" />}` for Next.js.

Inline link strip, hidden below md (use <NavbarMenu> on small screens).

Nav link: 14px secondary ink, foreground on hover, terracotta underline when active. Inside <NavbarMenu> it renders as a 32px parchment row.

Mobile menu trigger (below md) opening links in a 12px-radius 0.5px-hairline floating popover.

## Exports

`Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarLink`, `NavbarSpacer`, `NavbarActions`, `NavbarMenu`

## Built on

[button](button.md)

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
