# ToolCall

`import { … } from "@/components/helios/tool-call"` · source: `components/helios/tool-call.tsx`

Telemetry subroutine execution trace: 1.5px status-framed bracketed container (.hh-brackets),
34px (--hh-ctl) mono trigger bar (`// TOOL_NAME` + hex status badge), and obsidian (--hh-code-bg) JSON payload/output sections.
Usage: <ToolCall name="verify_crc32_stream" status="done" args={{ bus: "RING-0" }} result={{ integrity: 99.94 }} />

## Exports

`ToolCall`, `type ToolCallStatus`

## Built on

[badge](badge.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
