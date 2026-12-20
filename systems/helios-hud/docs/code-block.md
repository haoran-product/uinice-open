# CodeBlock

`import { … } from "@/components/helios/code-block"` · source: `components/helios/code-block.tsx`

Obsidian telemetry terminal buffer (--hh-code-bg) inside a 1.5px bracketed frame (.hh-brackets + .hh-rail-top).
Features a 34px mono header bar (`// FILENAME` + bracketed language tag + framed COPY actuator) and Azeret Mono code readout.
Usage: <CodeBlock filename="guard.toml" language="TOML" code="crc32_strict = true" />

## Exports

`CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses`, `type CodeTokenKind`

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
