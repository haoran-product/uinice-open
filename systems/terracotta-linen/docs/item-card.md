# ItemCard

`import { … } from "@/components/terracotta/item-card"` · source: `components/terracotta/item-card.tsx`

Flat 10px-radius 0.5px-hairline object card (`.tl-frame`) with zero shadows: 20px vertical padding in grids or
24×16px wide rows divided by 0.5px warm-charcoal rules inside `ItemCardGroup layout="list"`.
  <ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Box /></ItemCardMedia><ItemCardContent>
    <ItemCardTitle>Linen Studio</ItemCardTitle><ItemCardDescription>Editorial tool workspace</ItemCardDescription>
    <ItemCardMeta><span>v2.4.1</span><span>2h ago</span></ItemCardMeta></ItemCardContent>
    <ItemCardAction><Button variant="ghost" size="icon-xs">…</Button></ItemCardAction></ItemCard></ItemCardGroup>

Tabular monospace facts row: versions, sizes and dates.

Top-right in a vertical card, trailing in a horizontal one.

## Exports

`ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction`

Props not listed here: read the type annotations in the source file.
