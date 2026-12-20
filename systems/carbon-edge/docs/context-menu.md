# ContextMenu

`import { … } from "@/components/carbon/context-menu"` · source: `components/carbon/context-menu.tsx`

Right-click IBM Carbon v11 floating menu (.ce-float): 0px sharp corners, measured 0 2px 6px rgba(0,0,0,0.3) drop shadow, flush 40px rows with 16px side padding, 1px hairline dividers, and solid Carbon Red destructive hover.
  <ContextMenu><ContextMenuTrigger className="…">Right-click a row</ContextMenuTrigger>
    <ContextMenuContent><ContextMenuItem><CopyIcon />Copy ID<ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem>
    <ContextMenuSeparator /><ContextMenuItem variant="destructive">Delete</ContextMenuItem></ContextMenuContent></ContextMenu>

Keyboard hint at the row's end, drawn as Carbon mono Kbd.

## Exports

`ContextMenu`, `ContextMenuPortal`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent`

## Built on

[kbd](kbd.md)

Props not listed here: read the type annotations in the source file.
