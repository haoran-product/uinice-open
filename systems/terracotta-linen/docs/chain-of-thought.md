# ChainOfThought

`import { … } from "@/components/terracotta/chain-of-thought"` · source: `components/terracotta/chain-of-thought.tsx`

Collapsible reasoning trace with a 28px hairline-free toggle header and a 0.5px warm-charcoal vertical rail.
Completed steps show solid terracotta nodes, the active step shows a terracotta ring with shimmering text, and pending steps sit muted.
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
