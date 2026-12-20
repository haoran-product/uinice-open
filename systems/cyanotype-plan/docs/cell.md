# Cell

`import { … } from "@/components/cyanotype/cell"` · source: `components/cyanotype/cell.tsx`

Blueprint specification rows inside an 8px .hb-board container split by 0.5px architectural hairlines:
optional 24px .hb-chrome title bar, 34px blueprint icon wells, 54px minimum row height, 20px side inset,
overhanging-knob CellSwitch, bordered CellSelect, dual-thickness CellSlider, and swatch CellColorPicker.
  <CellGroup title="Notifications">
    <CellSwitch label="Weekly report" description="Every Monday at 09:00" defaultChecked />
    <CellSelect label="Language" items={{ en: "English", de: "Deutsch" }} defaultValue="en" />
  </CellGroup>

## Exports

`CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker`

## Built on

[select](select.md), [slider](slider.md), [switch](switch.md)

Props not listed here: read the type annotations in the source file.
