# Card

`import { … } from "@/components/cyanotype/card"` · source: `components/cyanotype/card.tsx`

Blueprint artboard surface (.hb-board): 8px radius (--hb-r-board), 1px schematic rule, four-corner 7px
registration ticks, subtle 0 2px 6px lift, and 20px measured padding (--hb-pad-node; 14px when size="sm").
Optional `chrome` renders the 24px artboard titlebar (.hb-chrome) with three 5px dots and sheet code.
CardHeader divides with a 0.5px architectural hairline (.hb-rule); CardFooter anchors on a recessed well.

Panel: architectural blueprint sheet section (.hb-board) with 28px drafting grid; `dots` activates
the dual-tier 28px/140px major coordinate grid (.hb-grid-major).

## Exports

`Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`, `Panel`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
