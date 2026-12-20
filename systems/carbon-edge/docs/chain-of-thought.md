# ChainOfThought

`import { … } from "@/components/carbon/chain-of-thought"` · source: `components/carbon/chain-of-thought.tsx`

Collapsible IBM Carbon reasoning trace under a 32px sharp trigger (`h-(--ce-ctl-sm)` with `.ce-focus` 2px inset outline).
Steps render as 1px `--ce-rule` horizontally divided rows with inline 8px sharp square markers (`rounded-none`), zero vertical side bars: done fills IBM Blue (`bg-primary`),
current draws a 2px IBM Blue square outline with shimmering text, and pending draws a 1px `--ce-rule-strong` empty square.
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
