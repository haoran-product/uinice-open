# Sheet

`import { … } from "@/components/cyanotype/sheet"` · source: `components/cyanotype/sheet.tsx`

Blueprint sliding inspection artboard (.hb-board + .hb-overlay): 8px inner corner radius (--hb-r-board),
2px primary top channel bar (never a left vertical bar), recessed header/footer with 0.5px dividers,
and bold Space Grotesk title (.hb-display).
  <Sheet><SheetTrigger render={<Button variant="secondary" />}>Open order</SheetTrigger>
    <SheetContent side="right"><SheetHeader><SheetTitle>Sheet A-204 · Rev 04</SheetTitle></SheetHeader><SheetBody>…</SheetBody><SheetFooter>…</SheetFooter></SheetContent></Sheet>

Scrolling middle part between header and footer.

## Exports

`Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
