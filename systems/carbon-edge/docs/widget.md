# Widget

`import { … } from "@/components/carbon/widget"` · source: `components/carbon/widget.tsx`

Architectural IBM Carbon dashboard panel (`.ce-tile`, 0px sharp corners, 1px `--ce-rule` hairline, zero drop shadow)
with a 48px (`min-h-(--ce-ctl-lg)`) header bar: 16px/22px semibold title left, controls (Segment, buttons, menu) right,
16px-padded content body, and optional `--ce-layer-02` hairline footer. `bordered` adds a rule below the header for tables/lists.
  <Widget><WidgetHeader><WidgetTitle>Revenue</WidgetTitle><WidgetAction><Segment size="sm" …/><DropdownMenu …/></WidgetAction></WidgetHeader>
    <WidgetContent><AreaChart … /></WidgetContent><WidgetFooter>Updated 2 min ago</WidgetFooter></Widget>

## Exports

`Widget`, `WidgetHeader`, `WidgetTitle`, `WidgetDescription`, `WidgetAction`, `WidgetContent`, `WidgetFooter`

Props not listed here: read the type annotations in the source file.
