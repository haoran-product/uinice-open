# ActionBar

`import { … } from "@/components/helios/action-bar"` · source: `components/helios/action-bar.tsx`

Floating bulk command strip: 1.5px popover frame, four-corner brackets and a 3px primary top rail, hard offset shadow.
Left readout cell shows the count as a square primary block plus a mono uppercase `// SELECTED` label.
Actions sit in a 34px row with 16px gaps; dividers are 1px hairlines; Esc or the abort key clears the selection.
contained pins it to the nearest positioned parent instead of the viewport.
Usage: <ActionBar open count={3} onClear={clear}><Button size="sm">Archive</Button></ActionBar>

## Exports

`ActionBar`, `ActionBarSeparator`

## Built on

[button](button.md), [kbd](kbd.md)

Props not listed here: read the type annotations in the source file.
