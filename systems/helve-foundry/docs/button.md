# Button

`import { … } from "@/components/helve/button"` · source: `components/helve/button.tsx`

Modern flat Swiss precision action control (2px micro-radius, zero drop shadows, 1.5px stroke icons)
with an unmistakable five-tier hierarchy:
1. default (Primary): high-contrast solid carbon ink (.ha-btn-primary) with crisp white ink;
   accent (Focal Brand): solid cadmium cobalt-yellow (.ha-btn-cadmium) with AAA carbon ink (max 1 per viewport);
2. secondary: subtle neutral stone fill + 1px hairline perimeter (.ha-btn-secondary), clearly lighter than Primary;
3. outline: transparent/paper ground + crisp 1px neutral Swiss border (.ha-btn-outline);
4. ghost: borderless typographic control (.ha-btn-ghost), revealing a quiet stone tint on hover;
5. destructive: flat modern alert crimson (.ha-btn-destructive) with white text.
Sizes: xs 28px, sm 34px, default 40px, lg 46px; icon squares 28/34/36/46px.

## Exports

`Button`, `buttonVariants`

## Variants

- `variant`: `default` · `accent` · `secondary` · `outline` · `ghost` · `destructive` · `link`
- `size`: `default` · `xs` · `sm` · `lg` · `icon` · `icon-xs` · `icon-sm` · `icon-lg`

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
