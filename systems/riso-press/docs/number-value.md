# Number Value

`import { … } from "@/components/riso/number-value"` · source: `components/riso/number-value.tsx`

A press figure: tabular digits (Intl.NumberFormat), with the currency sign, % and unit set as a raised mono half-size
mark beside the figure, like a printed price tag; while counting up the figure carries the 2px blue misregistration ghost.
`format`: number · currency · percent (0.124 → 12.4%) · compact · unit. `mono` sets it in Spline Sans Mono (-0.02em).
  <NumberValue className="dr-display text-[56px]" value={128400} format="currency" animate />

Parts set as the raised half-size mark next to the figure.

## Exports

`NumberValue`

Props not listed here: read the type annotations in the source file.
