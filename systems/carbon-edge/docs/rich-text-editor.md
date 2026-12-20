# RichTextEditor

`import { … } from "@/components/carbon/rich-text-editor"` · source: `components/carbon/rich-text-editor.tsx`

Sharp 0px IBM Carbon bottom-bordered `.ce-field` rich-text surface (`border border-(--ce-rule) border-b-(--ce-field-line)`)
with a 40px `--ce-layer-02` formatting toolbar (`32px` 0px square buttons whose active `aria-pressed` state adds a 2px IBM Blue bottom bar
and `--ce-layer-selected` fill). Focus draws a 2px solid `--ce-focus` inset outline; over `maxLength` turns the frame and `.ce-meta` counter Carbon Red.
Built on contentEditable + execCommand with plain-text paste and inline `.ce-field` link bar (`⌘K`).
  <RichTextEditor aria-label="Product description" defaultValue="<p>Hello</p>" onChange={setHtml} placeholder="Write…" maxLength={500} />

## Exports

`RichTextEditor`

Props not listed here: read the type annotations in the source file.
