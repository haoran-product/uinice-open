# ToolCall

`import { … } from "@/components/terracotta/tool-call"` · source: `components/terracotta/tool-call.tsx`

Collapsible tool invocation card built on `.tl-frame` (10px radius, 0.5px warm-charcoal hairline, zero shadow):
38px header with 1.5px icon, monospace tool identifier, 6px-squircle semantic status tag, and warm-linen payload panes.
  <ToolCall name="verify_citation" status="done" args={{ folio: "AL-422", sources: 4 }} result={{ count: 42 }} />

## Exports

`ToolCall`, `type ToolCallStatus`

## Built on

[badge](badge.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
