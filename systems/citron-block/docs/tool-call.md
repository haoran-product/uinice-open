# ToolCall

`import { … } from "@/components/citron/tool-call"` · source: `components/citron/tool-call.tsx`

Neo-brutal 2px-bordered collapsible tool-execution block (`cb-block`) with a 40px bold trigger
bar, mono tool identifier, status badge, and paper-alt payload sections separated by 2px black rules.
  <ToolCall name="query_orders" status="done" args={{ status: "refunded", days: 7 }} result={{ count: 42 }} />

## Exports

`ToolCall`, `type ToolCallStatus`

## Built on

[badge](badge.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
