# Pressable Feedback

`import { … } from "@/components/helios/pressable-feedback"` · source: `components/helios/pressable-feedback.tsx`

Mechanical HUD actuator wrapper: sharp 0px tactical press detent (75ms --hh-quick),
full 1.5px gold perimeter frame lock while held, dashed tactical focus frame, and an angular gold-rimmed telemetry pulse
expanding from the pointer (or center on Enter/Space). Disabled cleanly under prefers-reduced-motion.
Usage: <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>

## Exports

`PressableFeedback`

Props not listed here: read the type annotations in the source file.
