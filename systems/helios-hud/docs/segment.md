# Segment

`import { … } from "@/components/helios/segment"` · source: `components/helios/segment.tsx`

Telemetry channel selector (1M / 5M / 15M): cells butt together inside one 1.5px frame, split by 1px hair rules, no gaps.
Cells are 26px high (size="sm": 20px), uppercase Azeret Mono 11px; hover draws a 1.5px amber underline instead of a grey block.
The pressed cell inverts to solid primary fill with a 3px top rule and a square status dot. Arrow keys move between cells.
  <Segment defaultValue={["5m"]}><SegmentItem value="1m">1M</SegmentItem><SegmentItem value="5m">5M</SegmentItem></Segment>

## Exports

`Segment`, `SegmentItem`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
