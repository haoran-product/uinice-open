# HoverCard

`import { … } from "@/components/helios/hover-card"` · source: `components/helios/hover-card.tsx`

Telemetry preview probe on Base UI PreviewCard: opens when the pointer rests on the trigger link or the link gets keyboard focus.
Trigger: inline link with a dashed cyan underline that turns solid amber while the probe is open.
Content: 288px popover panel with a 1.5px amber leader line pointing at the trigger, 1.5px frame, four corner brackets, 3px amber top rail, 20px padding, hard offset overlay shadow, no radius.
Text inside defaults to 13px Archivo; put a mono ID line first (e.g. "OP-114 // CUSTOMER") to match the HUD header style.
For previews only; put real actions in a Popover or Dialog.
  <HoverCard><HoverCardTrigger href="/customers/lena">Lena Fischer</HoverCardTrigger>
    <HoverCardContent>…avatar, name, two lines of context…</HoverCardContent></HoverCard>
Open delay is on the trigger: `<HoverCardTrigger delay={300} closeDelay={150} />` (defaults 600 / 300 ms).

## Exports

`HoverCard`, `HoverCardTrigger`, `HoverCardContent`

Props not listed here: read the type annotations in the source file.
