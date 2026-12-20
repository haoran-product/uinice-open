# Resizable

`import { … } from "@/components/carbon/resizable"` · source: `components/carbon/resizable.tsx`

Sharp 0px architectural split panes separated by a 1px `--ce-rule` hairline that highlights in IBM Blue (`--ce-brand`)
on hover, keyboard focus, or drag. Optional `withHandle` renders a crisp 0px square Carbon grip tab that flips solid IBM Blue while dragging.
Supports pointer drag plus arrow keys (Shift = 10%) and Home/End min/max jumps.
  <ResizablePanelGroup direction="horizontal" className="h-80 border border-(--ce-rule)">
    <ResizablePanel defaultSize={30} minSize={20}>Inbox</ResizablePanel><ResizableHandle withHandle />
    <ResizablePanel>Message</ResizablePanel></ResizablePanelGroup>

## Exports

`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`

Props not listed here: read the type annotations in the source file.
