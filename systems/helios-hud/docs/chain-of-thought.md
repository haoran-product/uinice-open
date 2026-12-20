# ChainOfThought

`import { … } from "@/components/helios/chain-of-thought"` · source: `components/helios/chain-of-thought.tsx`

Inference trace log: a 34px bracketed mono trigger row (1.5px frame, .hh-brackets, `[ OPEN ]` / `[ SHUT ]` state tag) over a numbered step list.
Steps sit in a 1px hairline-divided console tray; each node leads with a 7px square dot and a zero-padded mono index (`#01`).
done = primary dot, current = cyan pinging dot with shimmering label, pending = hollow muted dot and muted text.
streaming on the header shimmers the label while the model is still thinking. Panel height animates open and shut.
Usage: <ChainOfThought><ChainOfThoughtHeader /><ChainOfThoughtContent><ChainOfThoughtStep label="Parse query" /></ChainOfThoughtContent></ChainOfThought>

## Exports

`ChainOfThought`, `ChainOfThoughtHeader`, `ChainOfThoughtContent`, `ChainOfThoughtStep`, `type ChainOfThoughtStepStatus`

## Built on

[text-shimmer](text-shimmer.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
