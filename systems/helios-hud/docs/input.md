# Input

`import { … } from "@/components/helios/input"` · source: `components/helios/input.tsx`

Console entry slot: 34px tall (--hh-ctl), 1.5px instrument frame, 14px side pad, square corners, card fill.
Typed values read in Azeret Mono 13px; placeholders are uppercase mono 10.5px with 0.06em tracking, like a dim readout.
Focus locks the full perimeter frame to primary gold; aria-invalid swaps the full frame and subtle wash to crimson.
Textarea shares the frame and grows from 88px; InputGroup adds a 1px-ruled prefix cell (mono tag or icon) on the left.
Label is a mono uppercase channel tag; FieldHelp is a mono readout line under the field that turns crimson with `error`.
Usage: <Label htmlFor="node">Node ID</Label><Input id="node" placeholder="NODE-04" />

## Exports

`Input`, `Textarea`, `InputGroup`, `Label`, `FieldHelp`

## Used in templates

`templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
