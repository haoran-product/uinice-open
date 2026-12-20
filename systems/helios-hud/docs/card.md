# Card

`import { … } from "@/components/helios/card"` · source: `components/helios/card.tsx`

Telemetry panel: 1.5px instrument frame, gold/cyan corner brackets (.hh-brackets), square corners, no shadow.
Padding follows the Relic measure: 32px (default) or 20px (size="sm", KPI and list tiles).
CardHeader is a header band split from the body by a 1px rule; CardTitle is 13px display uppercase,
CardDescription is a mono meta line, CardAction docks right (status tag, [LIVE], icon key).
CardFooter is a mono readout strip on surface-2 with a 1px top rule.
Usage: <Card size="sm"><CardHeader><CardTitle>CH-01 // Thermal</CardTitle></CardHeader><CardContent>…</CardContent></Card>

Panel: full-bleed console bezel with a 1.5px frame and a 3px gold rail across the top (.hh-rail-top);
dots adds the 24px coordinate grid (.hh-hud-grid) behind the content.

## Exports

`Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`, `Panel`

Props not listed here: read the type annotations in the source file.
