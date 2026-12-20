# Rating

`import { … } from "@/components/helios/rating"` · source: `components/helios/rating.tsx`

Precision signal-bar meter (zero rounded stars): sharp 0px framed telemetry cells that illuminate in tactical gold
up to the chosen level, paired with a bracketed tabular `[ N / MAX ]` Azeret Mono readout.
Interactive mode is a full keyboard-accessible RadioGroup; readOnly renders a static role="img" meter.
Usage: <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />

## Exports

`Rating`

Props not listed here: read the type annotations in the source file.
