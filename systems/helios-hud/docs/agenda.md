# Agenda

`import { … } from "@/components/helios/agenda"` · source: `components/helios/agenda.tsx`

Mission schedule ledger: each day sits in a 1.5px bracketed container (.hh-brackets) with a `// DATE` header band,
a tabular Azeret Mono timestamp column separated by a 1px vertical hairline, 7px colored square status dots (.hh-dot),
and a primary gold "now" beacon line with a 7px square marker.
Usage: <Agenda events={[{ id: "1", title: "Calibration", start: new Date(…), end: new Date(…), color: 1, meta: "RING-0" }]} />

## Exports

`Agenda`

Props not listed here: read the type annotations in the source file.
