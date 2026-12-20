# Markdown

`import { … } from "@/components/carbon/markdown"` · source: `components/carbon/markdown.tsx`

Zero-dependency React Markdown renderer formatted to IBM Carbon productive typography:
14px/20px IBM Plex Sans body (`tracking-[0.16px]`), `20px`/`16px`/`14px` semibold headings, IBM Blue links (`--ce-brand-text`),
0px inline code chips (`--ce-layer-01` + `--ce-rule`), 0px top-ruled IBM Blue blockquotes (`border-t-2`), Carbon Gray 100 fenced `CodeBlock`,
and flat 0px Carbon tables (`--ce-table-head-bg` header bar, tabular right-aligned numbers). Builds pure React elements (never innerHTML).
  <ChatMessage from="assistant"><Markdown>{reply}</Markdown></ChatMessage>

## Exports

`Markdown`

## Built on

[code-block](code-block.md)

Props not listed here: read the type annotations in the source file.
