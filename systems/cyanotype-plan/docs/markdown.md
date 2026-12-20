# Markdown

`import { … } from "@/components/cyanotype/markdown"` · source: `components/cyanotype/markdown.tsx`

Zero-dependency React renderer for assistant replies and technical notes (never uses innerHTML).
Headings render in Space Grotesk; inline code uses 4px blueprint chips; blockquotes render inside
full-perimeter dashed .hb-zone callouts (never a left vertical accent bar); tables use 0.5px architectural rules
and uppercase IBM Plex Mono headers.
  <ChatMessage from="assistant"><Markdown>{reply}</Markdown></ChatMessage>

## Exports

`Markdown`

## Built on

[code-block](code-block.md)

Props not listed here: read the type annotations in the source file.
