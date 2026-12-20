# CodeBlock

`import { … } from "@/components/citron/code-block"` · source: `components/citron/code-block.tsx`

Neo-brutal 2px-bordered code container (`cb-block`) with a 2px-divided paper-alt filename strip
and a 28px bordered square copy button that turns citron yellow when copied.
  <CodeBlock filename="refunds.ts" code={source} />
  <CodeBlock><CodeKeyword>const</CodeKeyword> total = <CodeString>"$128,400"</CodeString></CodeBlock>

## Exports

`CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses`, `type CodeTokenKind`

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
