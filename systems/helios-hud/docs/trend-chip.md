# TrendChip

`import { … } from "@/components/helios/trend-chip"` · source: `components/helios/trend-chip.tsx`

Delta readout tag: a 20px (--hh-ctl-xs) square-cornered strip with a status-coloured full hairline frame and subtle wash.
Reads as mono "Δ+ 18%"; the Δ glyph sits in its own cell, split from the value by a 1px rule.
Good moves rim emerald, bad moves rim crimson (`invert` flips which way is good), flat rims cyan.
Number values auto-pick the direction from their sign and print the absolute value with a % unit.
Usage: <TrendChip value={18} /> · <TrendChip value="-1.8 dB" direction="down" invert />

## Exports

`TrendChip`, `type TrendDirection`

Props not listed here: read the type annotations in the source file.
