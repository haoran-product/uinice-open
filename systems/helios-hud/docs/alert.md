# Alert

`import { … } from "@/components/helios/alert"` · source: `components/helios/alert.tsx`

A telemetry notice on a 1.5px channel-coloured frame with corner brackets (.hh-brackets) and a subtle status wash.
Variant = channel colour of the full frame, the 7px square beacon and the `//` before the title: default cyan, success green,
warning gold, destructive crimson. Title is Azeret Mono 10.5px caps; body is 13px Archivo in muted ink.
A leading svg replaces the square beacon. AlertAction sits at the right edge behind a 1px hair rule.
Usage: <Alert variant="warning"><AlertTitle>Coolant low</AlertTitle><AlertDescription>Loop B at 18%.</AlertDescription></Alert>

## Exports

`Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`, `alertVariants`

## Variants

- `variant`: `default` · `success` · `warning` · `destructive`

## Used in templates

`templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
