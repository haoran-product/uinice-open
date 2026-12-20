# Card

`import { … } from "@/components/helve/card"` · source: `components/helve/card.tsx`

Flat Swiss specimen sheet (.ha-specimen): 4px precision corner, 1px neutral hairline border (--ha-hair),
zero drop shadow, 20px padding (14px when size="sm"). Optional `ruled` elevates the top edge to --ha-ink-line.
CardTitle sets upright Archivo bold (17px, -0.025em); CardDescription sets calm 12px IBM Plex Mono .ha-meta copy.

Panel: architectural flat Swiss specimen container framed by 1px hairline border (4px corner, zero shadow).
`dots` applies the crisp 10px horizontal .ha-ruler metric tick strip along the top edge.

## Exports

`Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`, `Panel`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
