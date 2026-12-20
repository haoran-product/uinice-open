# NativeSelect

`import { … } from "@/components/helios/native-select"` · source: `components/helios/native-select.tsx`

Native <select> inside a square console housing: 1.5px input frame, 0 radius, Azeret Mono 11px uppercase value.
The chevron sits in its own suffix cell on the right, split off by a 1px hairline.
Focus locks the full perimeter frame to primary gold; aria-invalid swaps the full frame and subtle wash to destructive.
Sizes: default is the 34px control height, sm is the 26px small-control height with a narrower cell.
Usage: <NativeSelect><NativeSelectOption value="sg">SG-01</NativeSelectOption></NativeSelect>

## Exports

`NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup`

## Used in templates

`templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
