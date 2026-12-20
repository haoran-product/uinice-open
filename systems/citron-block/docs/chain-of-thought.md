# ChainOfThought

`import { … } from "@/components/citron/chain-of-thought"` · source: `components/citron/chain-of-thought.tsx`

Neo-brutal reasoning trail folded under a bordered mono-kicker toggle button. Steps sit in a
2px-framed ledger separated by 2px horizontal black rules with inline 10px square black-bordered
markers: done = solid citron yellow block, current = periwinkle block on a citron-tint row +
shimmering label, pending = card white square.
  <ChainOfThought defaultOpen>
    <ChainOfThoughtHeader streaming />
    <ChainOfThoughtContent>
      <ChainOfThoughtStep status="done" label="Read refund records" description="42 rows" />
      <ChainOfThoughtStep status="current" label="Write the summary" />
    </ChainOfThoughtContent>
  </ChainOfThought>

## Exports

`ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep`, `type ChainOfThoughtStepStatus`

## Built on

[text-shimmer](text-shimmer.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
