# Resizable

`import { … } from "@/components/terracotta/resizable"` · source: `components/terracotta/resizable.tsx`

Split panes separated by a 0.5px warm-charcoal hairline divider that illuminates in terracotta on focus or drag,
with an optional 6px-radius 0.5px-hairline paper grip pill and full keyboard resizing.
  <ResizablePanelGroup direction="horizontal" className="tl-frame h-80">
    <ResizablePanel defaultSize={30} minSize={20}>Inbox</ResizablePanel><ResizableHandle withHandle />
    <ResizablePanel>Message</ResizablePanel></ResizablePanelGroup>

## Exports

`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`

Props not listed here: read the type annotations in the source file.
