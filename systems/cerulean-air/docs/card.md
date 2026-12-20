# Card

`import { … } from "@/components/cerulean/card"` · source: `components/cerulean/card.tsx`

Borderless pure white 24px surface floating directly on the sky-mist canvas, calibrated to Cerulean Air: 20px vertical / 22px horizontal padding and 14px vertical rhythm, zero default border or shadow.
tone="atmos" switches to the 28px cerulean-to-teal atmospheric gradient panel (.ca-atmos); tone="bordered" adds a 1px sky border; tone="sunken" renders a 14px sky-mist inset block.
size="sm" tightens padding to 16px/18px and radius to 20px.

Panel: full-width page section surface. Defaults to a transparent open region on the sky-mist canvas so 24px white cards breathe;
pass `className="ca-atmos"` for a 28px cerulean-to-teal hero telemetry frame. `dots` sets data-dots for API parity.

## Exports

`Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`, `Panel`

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
