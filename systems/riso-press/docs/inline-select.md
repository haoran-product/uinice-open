# InlineSelect

`import { … } from "@/components/riso/inline-select"` · source: `components/riso/inline-select.tsx`

A select set inside a sentence: the value is printed in the running text with a 2px drum-1 under-rule
(blue on hover) and a small square chevron; it takes the surrounding font size. The list is the Select overlay.
  <p>Show orders from <InlineSelect aria-label="Period" items={periods} defaultValue="30d" /></p>
`items` is an array of { value, label } or a value → label record. `weight="semibold"` for headings.

## Exports

`InlineSelect`, `InlineSelectTrigger`

## Built on

[select](select.md)

Props not listed here: read the type annotations in the source file.
