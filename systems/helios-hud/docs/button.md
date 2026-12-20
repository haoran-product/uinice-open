# Button

`import { … } from "@/components/helios/button"` · source: `components/helios/button.tsx`

Tactical command key: 11px bold uppercase label, 20px side padding, square corners, measured Relic heights.
default     = double-chamfered override trigger (.hh-primary, TL + BR 6px cuts); default size grows to 36px.
secondary   = single-chamfered console key (.hh-raised, 1.5px frame + BR cut, fills gold when pressed).
outline     = 1.5px wireframe key with four-corner reticle brackets (.hh-brackets) that locks gold with a soft tint on hover.
ghost       = bare mono trigger; hover draws a 1.5px gold underline instead of a grey fill.
destructive = crimson abort trigger with TR + BL cuts (.hh-cut-2) so it never reads as the primary.
link        = inline mono link with a gold underline.
Sizes: xs 20 · sm 26 · default 34 (36 on default variant) · lg 52 (hero CTA); icon-* are square at the same steps.
Focus draws a dashed inset outline, so the chamfer clip never hides it.
Usage: <Button variant="outline" size="sm">Arm sensor</Button>

## Exports

`Button`, `buttonVariants`

## Variants

- `variant`: `default` · `secondary` · `ghost` · `outline` · `destructive` · `link`
- `size`: `default` · `xs` · `sm` · `lg` · `icon` · `icon-xs` · `icon-sm` · `icon-lg`

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
