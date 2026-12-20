# ActionBar

`import { … } from "@/components/terracotta/action-bar"` · source: `components/terracotta/action-bar.tsx`

Floating 12px-radius bulk action tray with a 0.5px warm-charcoal hairline and measured float shadow.
Shows a 6px-squircle terracotta count chip, action slot separated by 0.5px vertical hairlines, and an Esc-bound clear trigger.
  <ActionBar open={ids.length > 0} count={ids.length} onClear={() => setIds([])}>
    <Button variant="secondary" size="sm">Export</Button><ActionBarSeparator /><Button variant="ghost" size="sm">Delete</Button>
  </ActionBar>

## Exports

`ActionBar`, `ActionBarSeparator`

## Built on

[button](button.md), [kbd](kbd.md)

Props not listed here: read the type annotations in the source file.
