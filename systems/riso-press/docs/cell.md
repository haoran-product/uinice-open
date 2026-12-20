# Cell

`import { … } from "@/components/riso/cell"` · source: `components/riso/cell.tsx`

Ruled specification rows on a .dr-sheet (3px top ink rule, 1px 40% hairlines, 46px min row height).
Pairs 11px mono labels with Switch, Select, Slider, or spot-ink swatches (4px swatch corners + .dr-line-field hex input).
<CellGroup title="Press checks"><CellSwitch label="Auto knockout" defaultChecked /><CellSelect label="Stock" items={{ a: "170gsm" }} /></CellGroup>

Plain ruled row with a trailing slot for badges, buttons, or tabular figures.

Ruled toggle row wrapping the entire row as the Switch label.

Ruled row with a right-aligned form-line Select trigger.

Full-width Slider row with tabular mono readout.

Spot-ink swatch selector (4px swatch corners per spec) with a .dr-line-field hex input.

## Exports

`CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker`

## Built on

[select](select.md), [slider](slider.md), [switch](switch.md)

Props not listed here: read the type annotations in the source file.
