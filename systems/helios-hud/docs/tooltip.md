# Tooltip

`import { … } from "@/components/helios/tooltip"` · source: `components/helios/tooltip.tsx`

Square readout tag: --popover ground, 1.5px primary-rimmed frame, four-corner brackets and a hard offset overlay shadow (no clip-path, so the shadow survives).
Text is Azeret Mono 10.5px uppercase with 0.06em tracking.
Height floors at the 26px small-control size; padding is the 14px chip inset. Opens instantly (delay 0) and fades on exit.
Usage: <Tooltip><TooltipTrigger>…</TooltipTrigger><TooltipContent>NODE-04 // ONLINE</TooltipContent></Tooltip>

## Exports

`Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`

Props not listed here: read the type annotations in the source file.
