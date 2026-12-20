# CodeBlock

`import { … } from "@/components/sage/code-block"` · source: `components/sage/code-block.tsx`

Leaf-cut code vessel (`rounded-[14px] rounded-bl-[24px]`) on `--sb-code-bg` with a 1px `--sb-vein` border and zero shadow.
Header pairs `JetBrains Mono` filename + uppercase spec language with a 30×30 (`rounded-[10px]`) botanical mini-squircle copy tile.
  <CodeBlock filename="refunds.ts" code={source} />
  <CodeBlock><CodeKeyword>const</CodeKeyword> total = <CodeString>"$128,400"</CodeString></CodeBlock>

## Exports

`CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses`, `type CodeTokenKind`

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
