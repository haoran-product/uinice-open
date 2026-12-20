# Agenda

`import { … } from "@/components/cyanotype/agenda"` · source: `components/cyanotype/agenda.tsx`

Blueprint schedule sheet: 0.5px ruled day headers (.hb-rule) with 23px Today key chips, tabular mono time column,
6px-radius flow-node rows (.hb-node) spaced 10px apart, colour channel dots, and a dashed cyan "now" datum line.
Pass `from` + `days` to render every day in a range; empty days display inside a dashed .hb-zone strip.
  <Agenda events={[{ id: "1", title: "Design review", start: new Date(…), end: new Date(…), color: 1, meta: "Room 2" }]} />

## Exports

`Agenda`

Props not listed here: read the type annotations in the source file.
