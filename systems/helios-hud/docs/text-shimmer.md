# TextShimmer / Skeleton

`import { … } from "@/components/helios/text-shimmer"` · source: `components/helios/text-shimmer.tsx`

TextShimmer: a live telemetry readout — a blinking 7px square status dot, then the text swept muted → cyan → amber in Azeret Mono.
Use it for transient machine status ("Thinking…", "Generating report…"); the dot and sweep both stop under prefers-reduced-motion.
Skeleton: a shimmer placeholder bar inside a uniform 1px hair frame; set the height and width with className.
  <TextShimmer>Thinking…</TextShimmer>  <Skeleton className="h-3 w-4/5" />

## Exports

`TextShimmer`, `Skeleton`

Props not listed here: read the type annotations in the source file.
