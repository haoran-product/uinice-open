# Resizable

`import { … } from "@/components/sage/resizable"` · source: `components/sage/resizable.tsx`

Botanical split-pane vessel (`rounded-[14px]`) separated by a 1px `--sb-vein` leaf-vein divider carrying a
soft herbal stem pill and an optional `.sb-squircle-mini` (`rounded-[10px]`, zero border) sage-leaf grip tile
that shifts into `--sb-scoop` on hover and solid primary sage while dragging.
  <ResizablePanelGroup direction="horizontal" className="h-80 rounded-[14px] border border-(--sb-vein)">
    <ResizablePanel defaultSize={30} minSize={20}>Inbox</ResizablePanel><ResizableHandle withHandle />
    <ResizablePanel>Message</ResizablePanel></ResizablePanelGroup>

## Exports

`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`

Props not listed here: read the type annotations in the source file.
