# ChatLoader

`import { … } from "@/components/citron/chat-loader"` · source: `components/citron/chat-loader.tsx`

Neo-brutal assistant thinking indicator:
  dots    three 8×8px black-bordered citron squares pulsing in turn (inside a `cb-block` bubble when `bubble` is set)
  shimmer sparkle + shimmering mono kicker label with optional 2px-bordered skeleton bars
  steps   step trail with square 18×18px bordered check / spinner boxes
  <ChatLoader />  <ChatLoader variant="shimmer" label="Thinking…" lines={3} />
  <ChatLoader variant="steps" steps={["Searching the web", "Reading 3 sources", "Writing the answer"]} current={1} />

## Exports

`ChatLoader`

## Built on

[text-shimmer](text-shimmer.md)

Props not listed here: read the type annotations in the source file.
