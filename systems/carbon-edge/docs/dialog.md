# Dialog

`import { … } from "@/components/carbon/dialog"` · source: `components/carbon/dialog.tsx`

Measured IBM Carbon v11 Modal (.ce-float): 0px sharp corners, 640px default width (sm 480px, lg 768px), layer-01 body with 16px padding, 48px top-right close key, and Carbon's signature 64px full-bleed split-column action bar (.ce-modal-footer).
  <Dialog><DialogTrigger render={<Button />}>Refund</DialogTrigger><DialogContent size="sm">
    <DialogHeader><DialogTitle>Refund #10480?</DialogTitle><DialogDescription>…</DialogDescription></DialogHeader>
    <DialogFooter><DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>…</DialogFooter></DialogContent></Dialog>

## Exports

`Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`

## Built on

[button](button.md)

## Used in templates

`templates/dashboard/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
