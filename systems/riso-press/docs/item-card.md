# ItemCard

`import { … } from "@/components/riso/item-card"` · source: `components/riso/item-card.tsx`

Printed catalogue slip (.dr-sheet with 3px top rule, 18px margins, Antonio display title, .dr-folio meta row).
ItemCardGroup arranges slips in an 18px-gutter grid or a hairline-divided ledger list.
<ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Layers /></ItemCardMedia><ItemCardContent><ItemCardTitle>Autumn Zine</ItemCardTitle></ItemCardContent></ItemCard></ItemCardGroup>

Mono folio facts row (versions, stock weight, timestamps).

Top-right in vertical slips, trailing in horizontal rows.

## Exports

`ItemCard`, `ItemCardGroup`, `ItemCardMedia`, `ItemCardContent`, `ItemCardTitle`, `ItemCardDescription`, `ItemCardMeta`, `ItemCardAction`

Props not listed here: read the type annotations in the source file.
