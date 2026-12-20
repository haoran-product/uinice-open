# Alert

`import { … } from "@/components/cyanotype/alert"` · source: `components/cyanotype/alert.tsx`

Blueprint notice sheet: full 1px perimeter border, 2px top channel rule (never a left vertical bar),
6px flow-node radius, 20px horizontal / 14px vertical padding, and a circular 10px status beacon.
Pass an icon as first child to replace the beacon. AlertAction docks cleanly on the right.
  <Alert variant="warning"><AlertTitle>Revision pending</AlertTitle><AlertDescription>Approve before issue.</AlertDescription></Alert>

## Exports

`Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`, `alertVariants`

## Variants

- `variant`: `default` · `success` · `warning` · `destructive`

## Used in templates

`templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
