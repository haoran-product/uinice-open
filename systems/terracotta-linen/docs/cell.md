# Cell

`import { … } from "@/components/terracotta/cell"` · source: `components/terracotta/cell.tsx`

Grouped settings rows inside a 10px-radius 0.5px-hairline .tl-frame container (zero shadow), split by 0.5px
horizontal ink hairlines and generous 20px horizontal / 14px vertical padding for list views.
Includes CellSwitch, CellSelect, CellSlider (3px track), and CellColorPicker (32px mono hex input).

Label + description block shared by every row.

A plain row. `children` is the trailing slot (a Badge, a Button, a tabular value…).

Row with a Switch. Clicking anywhere on the row toggles it.

Row with a hairline trailing select trigger opening the 12px Select popover.

Row with a full-width 3px-track Slider and right-aligned tabular mono value.

Row with colour swatches (a radio group) and a 32px hairline hex field.

## Exports

`CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker`

## Built on

[select](select.md), [slider](slider.md), [switch](switch.md)

Props not listed here: read the type annotations in the source file.
