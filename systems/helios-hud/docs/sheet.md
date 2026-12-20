# Sheet

`import { … } from "@/components/helios/sheet"` · source: `components/helios/sheet.tsx`

Edge-docked tactical inspection drawer on --popover with a 3px primary top rail (.hh-rail-top), 1.5px full frame,
four-corner brackets (.hh-brackets), and hard offset shadow (shadow-hh-overlay).
Header and footer sit on surface-2 separated by 1px hairlines; body scrolls at 20px Relic tile padding.
Usage: <Sheet><SheetTrigger render={<Button />}>Inspect</SheetTrigger><SheetContent>…</SheetContent></Sheet>

## Exports

`Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
