# ToolCall

`import { … } from "@/components/riso/tool-call"` · source: `components/riso/tool-call.tsx`

Collapsible pressroom log slip: 2px ink frame with a 3px top drum-ink status rule (primary running, spark done, destructive error),
11px mono command name, Badge status pill, and galley code payload sections.
<ToolCall name="calibrate_drums" status="done" args={{ lpi: 65 }} result={{ drift: "0.3mm" }} />

## Exports

`ToolCall`, `type ToolCallStatus`

## Built on

[badge](badge.md)

Props not listed here: read the type annotations in the source file.
