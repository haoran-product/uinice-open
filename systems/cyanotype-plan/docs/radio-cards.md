# Radio

`import { … } from "@/components/cyanotype/radio-cards"` · source: `components/cyanotype/radio-cards.tsx`

RadioGroupItem: 16px circular blueprint radio (1px --hb-rule border; checked = crisp 5px primary ring around card center).
RadioCardItem: 6px-radius .hb-node flow selector row with IBM Plex Mono trailing meta; active locks with full-perimeter
1px primary border and soft cyan wash (.hb-selected — never a left accent bar).
  <RadioCards defaultValue="lifetime"><RadioCardItem value="lifetime" meta="$129">Lifetime</RadioCardItem>…</RadioCards>

## Exports

`RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem`

## Used in templates

`templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
