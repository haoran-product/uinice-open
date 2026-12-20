# Radio

`import { … } from "@/components/helios/radio-cards"` · source: `components/helios/radio-cards.tsx`

RadioGroup / RadioGroupItem: 12px diamond selector (square turned 45 degrees, 1.5px frame); checked fills it gold
  around a 2px card-coloured gap, like a lit target marker. Rows stack with the 6px LED gap.
RadioCards / RadioCardItem: 38px channel rows (diamond, label + mono meta line, trailing readout cell split by a 1px rule).
  The chosen row locks a full 1.5px gold perimeter frame and warm amber wash; no tinted ring or left bar.
  <RadioCards defaultValue="lifetime"><RadioCardItem value="lifetime" meta="$129">Lifetime</RadioCardItem>…</RadioCards>

## Exports

`RadioGroup`, `RadioGroupItem`, `RadioCards`, `RadioCardItem`

Props not listed here: read the type annotations in the source file.
