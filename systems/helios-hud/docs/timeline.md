# Timeline

`import { … } from "@/components/helios/timeline"` · source: `components/helios/timeline.tsx`

An event bus read top to bottom: a 1px dashed hair rail on the left, one 7px square node per event.
Title = Chakra Petch 13px caps; meta = Azeret Mono 9.5px caps (timestamp, operator, node id).
`active` lights the node in gold, rings it with a 1.5px gold frame and turns the title gold.
Usage: <Timeline><TimelineItem title="Uplink restored" meta="04:12:09Z // NODE-04" active /></Timeline>

## Exports

`Timeline`, `TimelineItem`

Props not listed here: read the type annotations in the source file.
