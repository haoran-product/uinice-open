# Resizable

`import { … } from "@/components/helios/resizable"` · source: `components/helios/resizable.tsx`

Split-pane telemetry viewport inside a 1.5px bracketed frame (.hh-brackets, .hh-rail-top) with a 24px
`// SPLIT VIEW` live ratio readout bar and a 1.5px splitter rail that locks to primary gold on hover, focus,
and drag. `withHandle` mounts a framed console grip notch (.hh-raised) with live split percentage while dragging.
Usage: <ResizablePanelGroup direction="horizontal" className="h-[320px]"><ResizablePanel defaultSize={35}>…</ResizablePanel><ResizableHandle withHandle /><ResizablePanel>…</ResizablePanel></ResizablePanelGroup>

## Exports

`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`

Props not listed here: read the type annotations in the source file.
