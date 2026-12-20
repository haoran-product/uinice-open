# CodeBlock

`import { … } from "@/components/carbon/code-block"` · source: `components/carbon/code-block.tsx`

IBM Carbon Gray 100 (`--ce-code-bg` #161616) sharp 0px code snippet container in both light and dark modes,
crowned with a 2px IBM Blue top rail (`border-t-2 border-t-(--ce-brand)`) and a 40px `--ce-code-head` filename header.
Copy button is a crisp 32px 0px square with `.ce-focus` that shows a green check for 1.4s after copying `code` or rendered text.
  <CodeBlock filename="settlement.ts" code={source} />
  <CodeBlock><CodeKeyword>const</CodeKeyword> batchId = <CodeString>"STL-20261214-SG09"</CodeString></CodeBlock>

## Exports

`CodeBlock`, `CodeToken`, `CodeKeyword`, `CodeString`, `CodeComment`, `codeTokenClasses`, `type CodeTokenKind`

## Used in templates

`templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
