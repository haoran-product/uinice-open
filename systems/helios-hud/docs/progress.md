# Progress

`import { … } from "@/components/helios/progress"` · source: `components/helios/progress.tsx`

LED-segmented telemetry meter: an 8px-high row of 36px cells with 6px gaps (.hh-led). Unlit cells show in the track colour, lit cells in amber.
There is no frame and no rounded bar; the cells themselves are the scale. Indeterminate lights the first two-fifths at half intensity.
Header row: uppercase Azeret Mono label on the left after a 7px square dot, tabular readout on the right; both sit above the cells.
Recolour the lit cells with className on ProgressIndicator, e.g. "[--hh-led-c:var(--destructive)]".
Usage: <Progress value={78} label="MEM BUFFER" valueLabel="12.4 / 16 GB" />

## Exports

`Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
