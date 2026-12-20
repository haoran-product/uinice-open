# Button

`import { … } from "@/components/cyanotype/button"` · source: `components/cyanotype/button.tsx`

Blueprint drafting control: 4px measured corner radius (--hb-r-ctl), 1.5px icon stroke, crisp 1.5px primary
focus outline (no blurred ring). Heights follow Cyanotype Plan flat drafting scale: xs 26px · sm 30px · default 38px · lg 44px;
icon-* sizes match (icon 36px Indicator circle/square rhythm).
default = .hb-action (luminous cyan #38bdf8 dark / deep engineering blue #0b4a8c light);
secondary = .hb-tool (1px blueprint rule border, fills primary when pressed);
outline = 1px dashed schematic frame (.hb-dash); ghost = quiet hover well; destructive = solid danger frame.

## Exports

`Button`, `buttonVariants`

## Variants

- `variant`: `default` · `secondary` · `ghost` · `outline` · `destructive` · `link`
- `size`: `default` · `xs` · `sm` · `lg` · `icon` · `icon-xs` · `icon-sm` · `icon-lg`

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
