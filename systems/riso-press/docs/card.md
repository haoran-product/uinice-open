# Card

`import { … } from "@/components/riso/card"` · source: `components/riso/card.tsx`

A printed sheet: paper stock, 3px ink head rule, square cut, no shadow; 32px sheet margin (18px on phones, 18/14 when size="sm").
Title is set in Antonio display (40px, optional 2px blue ghost), description is a mono folio, footer is a colophon line.
<Card ribbon><CardHeader><CardDescription>No. 04</CardDescription><CardTitle ghost>Match day</CardTitle></CardHeader><CardContent>…</CardContent></Card>

Panel: a bare sheet section (3px head rule, no margin of its own). `dots` lays a 6px halftone screen over the stock.

## Exports

`Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`, `Panel`

Props not listed here: read the type annotations in the source file.
