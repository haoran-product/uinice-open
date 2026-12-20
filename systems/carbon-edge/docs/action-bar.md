# ActionBar

`import { … } from "@/components/carbon/action-bar"` · source: `components/carbon/action-bar.tsx`

Measured IBM Carbon v11 solid IBM Blue batch-action toolbar (.ce-table-batch): 48px tall, 0px sharp corners, white ink with measured 0 2px 6px rgba(0,0,0,0.3) drop shadow, crisp translucent 1px dividers, and flush Esc clear control.
  <ActionBar open={ids.length > 0} count={ids.length} onClear={() => setIds([])}>
    <Button variant="secondary" size="sm">Export</Button><ActionBarSeparator /><Button variant="ghost" size="sm">Delete</Button>
  </ActionBar>

## Exports

`ActionBar`, `ActionBarSeparator`

## Built on

[button](button.md), [kbd](kbd.md)

Props not listed here: read the type annotations in the source file.
