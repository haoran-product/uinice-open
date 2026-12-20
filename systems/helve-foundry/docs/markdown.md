# Markdown

`import { … } from "@/components/helve/markdown"` · source: `components/helve/markdown.tsx`

Zero-dependency React renderer for assistant replies formatted in Swiss editorial specimen typography:
15px Inter body copy, tight Archivo bold headings, square-cut IBM Plex Mono inline code, top-and-bottom
hairline-ruled blockquotes (no left accent bar), and 2px carbon-headed tabular data tables.
Never uses innerHTML; links keep only http(s), mailto, and relative URLs.
  <ChatMessage from="assistant"><Markdown>{reply}</Markdown></ChatMessage>

## Exports

`Markdown`

## Built on

[code-block](code-block.md)

Props not listed here: read the type annotations in the source file.
