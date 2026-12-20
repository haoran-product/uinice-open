# Dialog

`import { … } from "@/components/helios/dialog"` · source: `components/helios/dialog.tsx`

Unclipped tactical modal bezel on --popover with a 1.5px frame, four-corner brackets (.hh-brackets),
3px gold top rail (.hh-rail-top), and hard offset shadow (shadow-hh-overlay).
Header separates via a 1px hairline; Chakra Petch uppercase title + mono // description; footer docks on surface-2.
Usage: <Dialog><DialogTrigger render={<Button />}>Open</DialogTrigger><DialogContent>…</DialogContent></Dialog>

## Exports

`Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`

## Built on

[button](button.md)

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
