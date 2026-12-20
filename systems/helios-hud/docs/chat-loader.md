# ChatLoader

`import { … } from "@/components/helios/chat-loader"` · source: `components/helios/chat-loader.tsx`

Telemetry signal status indicator while AI-7 computes a response.
dots    = three sequential 7px square LED beacons (.hh-dot) pulsing in gold/cyan (never round dots).
shimmer = Radio beacon + shimmering Azeret Mono status readout with optional framed Skeleton lines.
steps   = tabular mono pipeline trace with emerald check / active cyan spinner.
`bubble` wraps it in a 1.5px cyan-framed bracketed telemetry row (.hh-brackets).
Usage: <ChatLoader variant="shimmer" label="SYNCING RING-0…" lines={3} />

## Exports

`ChatLoader`

## Built on

[text-shimmer](text-shimmer.md)

Props not listed here: read the type annotations in the source file.
