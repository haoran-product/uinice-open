# Badge

`import { … } from "@/components/helios/badge"` · source: `components/helios/badge.tsx`

A 20px telemetry tag in Azeret Mono 9.5px caps. Filled variants are hex-cut (.hh-badge-hex): both ends angled in 5px.
default = slate, success = green, warning = solid gold, destructive = solid crimson, ink = cyan channel.
outline drops the hex cut for a 1px cyan-rimmed wire box with subtle telemetry tint.
`dot` puts a 7px square status dot (.hh-dot) before the label; never a round pill.
Usage: <Badge variant="warning" dot>WARN</Badge>

## Exports

`Badge`, `badgeVariants`

## Variants

- `variant`: `default` · `success` · `warning` · `destructive` · `ink` · `outline`

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/landing/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
