# PromptInput

`import { … } from "@/components/terracotta/prompt-input"` · source: `components/terracotta/prompt-input.tsx`

Measured warm-linen chat input composer: a 16px-radius card (`.tl-composer`)
with a 0.5px warm-charcoal hairline, measured composer elevation (`0 2px 8px`), auto-growing 15px textarea,
hairline tool chips, and a 32px matte terracotta 8px-squircle submit button.
  <PromptInput onSubmit={(text) => send(text)} loading={busy}>
    <PromptInputTextarea placeholder="Ask anything about your orders…" />
    <PromptInputToolbar>
      <PromptInputTool><PaperclipIcon />Attach</PromptInputTool>
      <PromptInputSubmit />
    </PromptInputToolbar>
  </PromptInput>

28px hairline secondary button for the composer toolbar (Attach, model picker…).

32px matte terracotta 8px-squircle send button; switches to Stop while loading with `onStop`.

## Exports

`PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit`, `usePromptInput`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
