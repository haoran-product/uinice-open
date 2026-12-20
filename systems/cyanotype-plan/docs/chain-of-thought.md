# ChainOfThought

`import { … } from "@/components/cyanotype/chain-of-thought"` · source: `components/cyanotype/chain-of-thought.tsx`

Collapsible blueprint reasoning flow inside a dashed .hb-zone container: circular 10px step beacons
linked by a centered dashed connector rail (10px from left edge, never a card left bar), with 12px mono headers.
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
