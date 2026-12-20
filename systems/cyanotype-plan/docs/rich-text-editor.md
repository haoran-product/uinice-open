# RichTextEditor

`import { … } from "@/components/cyanotype/rich-text-editor"` · source: `components/cyanotype/rich-text-editor.tsx`

Blueprint specification editor (.hb-board + .hb-field focus lock) with a 24px .hb-chrome top bar,
recessed formatting toolbar (30px drafting tools, full-perimeter .hb-selected active states, 0.5px dividers),
and an IBM Plex Mono character counter. Blockquotes render as full-perimeter dashed .hb-zone callouts
(never a left vertical accent bar).
  <RichTextEditor aria-label="Product description" defaultValue="<p>Hello</p>" onChange={setHtml} placeholder="Write…" maxLength={500} />

## Exports

`RichTextEditor`

Props not listed here: read the type annotations in the source file.
