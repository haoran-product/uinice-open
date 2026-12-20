# Button

`import { … } from "@/components/riso/button"` · source: `components/riso/button.tsx`

A printed action slug: square-cut, 2px ink frame, 11px mono +18% caps. default = drum-1 ink with the
drum-2 plate 2px off register (.dr-ink); secondary = paper plate (.dr-plate); ghost/link print with no frame.
Heights 23 / 30 / 38 / 46, padding 10 / 12 / 18 / 20 px.
<Button>Print run</Button>  <Button variant="secondary" size="sm">Proof</Button>

## Exports

`Button`, `buttonVariants`

## Variants

- `variant`: `default` · `secondary` · `ghost` · `outline` · `destructive` · `link`
- `size`: `default` · `xs` · `sm` · `lg` · `icon` · `icon-xs` · `icon-sm` · `icon-lg`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
