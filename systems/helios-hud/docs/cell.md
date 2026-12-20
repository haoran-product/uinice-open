# Cell

`import { … } from "@/components/helios/cell"` · source: `components/helios/cell.tsx`

MFD calibration parameter rows inside a 1.5px bracketed matrix (.hh-brackets) divided by 1px hairlines.
CellGroup prefixes its title with `//`; each row highlights with a surface-2 wash on hover and pairs
a framed .hh-icon-chip, mono uppercase label + description, and right-aligned control or tabular readout.
Usage: <CellGroup title="BUS PROTECTION"><CellSwitch label="STRICT CRC32" defaultChecked /></CellGroup>

## Exports

`CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker`

## Built on

[select](select.md), [slider](slider.md), [switch](switch.md)

Props not listed here: read the type annotations in the source file.
