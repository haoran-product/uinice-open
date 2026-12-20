# Avatar

`import { … } from "@/components/helios/avatar"` · source: `components/helios/avatar.tsx`

Operator ID plate, never round: a TR+BL chamfered square (.hh-cut, 4px cut) on surface-2 with a 1.5px inset frame.
Sizes follow the control ramp: sm 26px, default 34px, lg 38px; initials read as mono uppercase callsigns.
`ink` marks the active operator: gold frame, soft gold fill and a 3px primary rail under the plate.
AvatarGroup lines plates up with a 6px gap instead of overlapping circles; AvatarGroupCount is a dashed "+N" plate.
Usage: <Avatar ink><AvatarImage src="/op.png" alt="" /><AvatarFallback>LF</AvatarFallback></Avatar>

## Exports

`Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`

Props not listed here: read the type annotations in the source file.
