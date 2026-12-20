# Pressable Feedback

`import { … } from "@/components/carbon/pressable-feedback"` · source: `components/carbon/pressable-feedback.tsx`

Crisp IBM Carbon tactile feedback wrapper: productive-motion (`110ms`) subtle mechanical detent (`scale` defaults to `0.99`)
and a fast neutral ink flash (`--ce-layer-active`) expanding from the press point (or center for Enter/Space).
Respects `prefers-reduced-motion` (zero scale, zero wash). Pass `render` to wrap any element without extra DOM nodes.
  <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
  <PressableFeedback render={<Button variant="secondary" />}>Export</PressableFeedback>

## Exports

`PressableFeedback`

Props not listed here: read the type annotations in the source file.
