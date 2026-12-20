# Tabs

`import { … } from "@/components/helios/tabs"` · source: `components/helios/tabs.tsx`

Channel switcher with mono uppercase 11px tabs, square corners and a 16px gap between strip and panel.
default / line: 34px tabs on a 1.5px base rule; a 3px primary rail slides under the active tab, which reads "[ TAB ]".
well: a framed 1.5px channel track of 26px cells split by 1px rules; the active cell fills solid gold (Relic 1M / 5M / 15M rail).
Vertical orientation moves the rule and rail to the right edge and left-aligns the labels.
Usage: <Tabs defaultValue="feed"><TabsList><TabsTrigger value="feed">Feed</TabsTrigger></TabsList><TabsContent value="feed">…</TabsContent></Tabs>

## Exports

`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`

Props not listed here: read the type annotations in the source file.
