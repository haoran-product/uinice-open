# Widget

`import { … } from "@/components/helios/widget"` · source: `components/helios/widget.tsx`

Telemetry module: square 1.5px frame, four-corner brackets, 3px primary top rail, no radius and no soft shadow.
Header is a 34px mono label row (title left, action slot right) split from the body by a 1px hairline.
Title reads like a channel tag: Azeret Mono 10.5px uppercase with a `//` lead; description is a 9.5px mono meta line.
Body pads at the 20px tile inset; footer is a mono readout strip on --surface-2 with a 1px top line.
bordered on WidgetHeader upgrades the divider to the 1.5px frame weight.
Usage: <Widget><WidgetHeader><WidgetTitle>Throughput</WidgetTitle><WidgetAction>…</WidgetAction></WidgetHeader><WidgetContent>…</WidgetContent></Widget>

## Exports

`Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter`

Props not listed here: read the type annotations in the source file.
