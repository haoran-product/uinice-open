# RichTextEditor

`import { … } from "@/components/sage/rich-text-editor"` · source: `components/sage/rich-text-editor.tsx`

Leaf-cut rich editor (`rounded-[14px] rounded-bl-[24px]`, 1px `--sb-stem` border, zero shadow) with a sage-dew
toolbar of 30×30 (`rounded-[10px]`) mini-squircle buttons that invert to solid primary when pressed.
Built on contentEditable + document.execCommand, returning HTML; paste keeps plain text only.
  <RichTextEditor aria-label="Product description" defaultValue="<p>Hello</p>" onChange={setHtml} placeholder="Write…" maxLength={500} />

## Exports

`RichTextEditor`

Props not listed here: read the type annotations in the source file.
