# ToolCall

`import { … } from "@/components/carbon/tool-call"` · source: `components/carbon/tool-call.tsx`

Collapsible IBM Carbon tool-execution tile crowned with a 2px top status rail (`--ce-brand` when running/done, `destructive` on error)
and a 40px header (`h-(--ce-ctl-md) px-4`) displaying icon, IBM Plex Mono tool name, Carbon Tag status, and disclosure chevron.
Expanded input/output sections render on Carbon Gray 100 (`--ce-code-bg` / `--ce-code-fg`) in monospace.
  <ToolCall name="inspect_settlement_batch" status="done" args={{ batch_id: "STL-20261214-SG09", currency: "SGD" }} result={{ variance_bps: 1.4, entries: 18 }} />

## Exports

`ToolCall`, `type ToolCallStatus`

## Built on

[badge](badge.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
