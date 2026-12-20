# Button

`import { … } from "@/components/citron/button"` · source: `components/citron/button.tsx`

Neo-brutal block button measured from the kit: 40px default height (36px sm, 44px lg, 30px xs), 5px radius,
2px solid black border, and hard 4px 4px shadow that collapses as the button sinks 4px down-right on hover.
default = citron (.cb-action); secondary = white block (.cb-neutral); outline = reverse-pop block (.cb-pop);
destructive = coral block with black ink (.cb-danger); ghost/link stay frameless until interacted.

## Exports

`Button`, `buttonVariants`

## Variants

- `variant`: `default` · `secondary` · `ghost` · `outline` · `destructive` · `link`
- `size`: `default` · `xs` · `sm` · `lg` · `icon` · `icon-xs` · `icon-sm` · `icon-lg`

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
