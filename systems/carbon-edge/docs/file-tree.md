# File Tree

`import { … } from "@/components/carbon/file-tree"` · source: `components/carbon/file-tree.tsx`

Measured IBM Carbon v11 Tree View: 32px rows (14px/18px +0.16px, 16px per depth indent), 0px sharp corners, layer-hover highlight, and Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink (.ce-tree-active) on the selected node.
Full ARIA tree keyboard navigation (ArrowUp/Down/Left/Right, Home/End, Enter/Space).
Usage:
<FileTree defaultValue="app/page.tsx">
  <FileTreeFolder name="app" defaultOpen><FileTreeFile name="page.tsx" /></FileTreeFolder>
</FileTree>

## Exports

`FileTree`, `FileTreeFolder`, `FileTreeFile`

Props not listed here: read the type annotations in the source file.
