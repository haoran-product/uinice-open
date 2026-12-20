# ToolCall

`import { … } from "@/components/cyanotype/tool-call"` · source: `components/cyanotype/tool-call.tsx`

Blueprint 8px .hb-board execution node: 1.5px stroke icon socket, IBM Plex Mono .hb-key-chip tool identifier,
status capsule badge, and collapsible 0.5px-ruled .hb-grid I/O drawer with uppercase .hb-coord headers.
  <ToolCall name="query_orders" status="done" args={{ status: "refunded", days: 7 }} result={{ count: 42 }} />

## Exports

`ToolCall`, `type ToolCallStatus`

## Built on

[badge](badge.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
