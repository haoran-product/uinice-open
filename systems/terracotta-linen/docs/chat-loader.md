# ChatLoader

`import { … } from "@/components/terracotta/chat-loader"` · source: `components/terracotta/chat-loader.tsx`

Polite live-region assistant thinking indicator in three editorial forms: three warm-charcoal dots (`dots`),
terracotta sparkle with shimmering text and optional parchment skeleton bars (`shimmer`), or a live step trail (`steps`).
Optional `bubble` wraps it in a flat `.tl-frame` (10px radius, 0.5px hairline).
  <ChatLoader />  <ChatLoader variant="shimmer" label="Thinking…" lines={3} />
  <ChatLoader variant="steps" steps={["Searching the web", "Reading 3 sources", "Writing the answer"]} current={1} />

## Exports

`ChatLoader`

## Built on

[text-shimmer](text-shimmer.md)

Props not listed here: read the type annotations in the source file.
