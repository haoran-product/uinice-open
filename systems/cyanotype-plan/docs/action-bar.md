# ActionBar

`import { … } from "@/components/cyanotype/action-bar"` · source: `components/cyanotype/action-bar.tsx`

Floating blueprint selection console (.hb-overlay + 2px primary top channel bar): circular primary count disc,
uppercase .hb-coord label, 0.5px hairlines, recessed action slot, and Esc key-chip clear trigger.
`contained` pins it to the nearest relative parent instead of the viewport.
  <ActionBar open={ids.length > 0} count={ids.length} onClear={() => setIds([])}>
    <Button variant="secondary" size="sm">Export</Button><ActionBarSeparator /><Button variant="ghost" size="sm">Delete</Button>
  </ActionBar>

## Exports

`ActionBar`, `ActionBarSeparator`

## Built on

[button](button.md), [kbd](kbd.md)

Props not listed here: read the type annotations in the source file.
