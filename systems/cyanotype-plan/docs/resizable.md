# Resizable

`import { … } from "@/components/cyanotype/resizable"` · source: `components/cyanotype/resizable.tsx`

Blueprint split drafting panes divided by a dashed engineering seam (--hb-dash) that locks solid primary
on focus or drag. Optional `withHandle` mounts a 4px-radius .hb-tool grip node on the divider.
  <ResizablePanelGroup direction="horizontal" className="hb-board h-80">
    <ResizablePanel defaultSize={30} minSize={20}>Inbox</ResizablePanel><ResizableHandle withHandle />
    <ResizablePanel>Message</ResizablePanel></ResizablePanelGroup>

## Exports

`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`

Props not listed here: read the type annotations in the source file.
