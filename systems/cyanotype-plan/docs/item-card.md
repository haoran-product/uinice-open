# ItemCard

`import { … } from "@/components/cyanotype/item-card"` · source: `components/cyanotype/item-card.tsx`

Blueprint specification item card: 8px .hb-board artboards in grid layout (20px pad, 4-corner ticks) or
0.5px-ruled rows inside one .hb-board list. Icon tiles match the 36px .hb-indicator gauge; metadata sits
below a 0.5px hairline in IBM Plex Mono.
  <ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Box /></ItemCardMedia><ItemCardContent>
    <ItemCardTitle>Kōzō Drawing Set</ItemCardTitle><ItemCardDescription>Structural sheet workbench</ItemCardDescription>
    <ItemCardMeta><span>v2.4.1</span><span>2h ago</span></ItemCardMeta></ItemCardContent>
    <ItemCardAction><Button variant="ghost" size="icon-xs">…</Button></ItemCardAction></ItemCard></ItemCardGroup>

Small facts in a row below a subtle hairline: versions, sizes and dates in tabular mono.

Top-right in a vertical card, trailing in a horizontal one.

## Exports

`ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction`

Props not listed here: read the type annotations in the source file.
