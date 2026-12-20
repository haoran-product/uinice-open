# CodeBlock

`import { … } from "@/components/terracotta/code-block"` · source: `components/terracotta/code-block.tsx`

10px-radius code surface framed by a 0.5px warm-charcoal hairline, pairing warm parchment in light mode and
deep charcoal in dark mode with JetBrains Mono typography, an optional 36px filename bar, and a 6px-radius copy action.
  <CodeBlock filename="refunds.ts" code={source} />
  <CodeBlock><CodeKeyword>const</CodeKeyword> total = <CodeString>"$128,400"</CodeString></CodeBlock>

## Exports

`CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses`, `type CodeTokenKind`

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
