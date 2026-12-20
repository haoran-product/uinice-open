# Empty State

`import { … } from "@/components/riso/empty-state"` · source: `components/riso/empty-state.tsx`

Blank proof sheet: 3px ink top rule (.dr-sheet), optional 6px halftone screen (`dots`), 32px padding,
square 46px ink stamp icon with 2px blue plate, 28px Antonio display headline, and 10px .dr-folio note.
<EmptyState dots icon={<Printer />} title="No proofs yet" description="Queue a print run to pull the first sheet." action={<Button>New run</Button>} />

## Exports

`Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyMedia`, `EmptyState`, `emptyMediaVariants`

Props not listed here: read the type annotations in the source file.
