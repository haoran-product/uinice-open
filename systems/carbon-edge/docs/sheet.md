# Sheet

`import { … } from "@/components/carbon/sheet"` · source: `components/carbon/sheet.tsx`

Measured IBM Carbon v11 edge-docked slide-over panel (.ce-float): strictly 0px razor-sharp corners on every edge, 1px structural border, 48px square top-right close button, 16px internal margins, and 64px split-column footer.
  <Sheet><SheetTrigger render={<Button variant="secondary" />}>Open order</SheetTrigger>
    <SheetContent side="right"><SheetHeader><SheetTitle>Order #10482</SheetTitle></SheetHeader><SheetBody>…</SheetBody><SheetFooter>…</SheetFooter></SheetContent></Sheet>

Scrolling body region between Carbon Sheet header and footer.

## Exports

`Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
