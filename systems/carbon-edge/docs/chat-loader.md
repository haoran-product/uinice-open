# ChatLoader

`import { … } from "@/components/carbon/chat-loader"` · source: `components/carbon/chat-loader.tsx`

Live-region assistant progress indicator built with sharp 0px Carbon geometry:
  dots    three 6px square IBM Blue blocks pulsing in sequence
  shimmer sparkle + shimmering 12px `.ce-label`, with optional sharp 0px Skeleton bars (`lines`)
  steps   ordered status trail: done = muted check, current = IBM Blue spinner + shimmering label
Setting `bubble` wraps the loader in a 0px `.ce-tile` with a `2px` top IBM Blue rail (`border-t-2 border-t-(--ce-brand)`).
  <ChatLoader />  <ChatLoader variant="shimmer" label="Thinking…" lines={3} />
  <ChatLoader variant="steps" steps={["Searching the web", "Reading 3 sources", "Writing the answer"]} current={1} />

## Exports

`ChatLoader`

## Built on

[text-shimmer](text-shimmer.md)

Props not listed here: read the type annotations in the source file.
