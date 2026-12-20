# Cell

`import { … } from "@/components/carbon/cell"` · source: `components/carbon/cell.tsx`

Measured IBM Carbon v11 Contained List settings group: 0px sharp .ce-tile container bordered by 1px rules, 56px minimum row height with 16px side padding, 48x24 Carbon Toggle, bottom-bordered .ce-field colour input, and sharp 0px colour swatches.
  <CellGroup title="Notifications">
    <CellSwitch label="Weekly report" description="Every Monday at 09:00" defaultChecked />
    <CellSelect label="Language" items={{ en: "English", de: "Deutsch" }} defaultValue="en" />
    <CellSlider label="Volume" defaultValue={60} />
    <CellColorPicker label="Brand colour" colors={brandColours} defaultValue={brandColours[0]} />
  </CellGroup>

## Exports

`CellGroup`, `Cell`, `CellSwitch`, `CellSelect`, `CellSlider`, `CellColorPicker`

## Built on

[select](select.md), [slider](slider.md), [switch](switch.md)

Props not listed here: read the type annotations in the source file.
