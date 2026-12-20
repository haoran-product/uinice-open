# PromptInput

`import { … } from "@/components/cyanotype/prompt-input"` · source: `components/cyanotype/prompt-input.tsx`

Blueprint drafting composer on an 8px .hb-board artboard with subtle .hb-grid backdrop, auto-growing textarea,
crisp 1.5px primary focus lock, 0.5px-ruled toolbar footer, and a circular 36px .hb-indicator send disc.
  <PromptInput onSubmit={(text) => send(text)} loading={busy}>
    <PromptInputTextarea placeholder="Ask anything about your orders…" />
    <PromptInputToolbar>
      <PromptInputTool><PaperclipIcon />Attach</PromptInputTool>
      <PromptInputSubmit />
    </PromptInputToolbar>
  </PromptInput>

Secondary xs blueprint tool button for the toolbar (Attach, model picker…).

Circular 36px .hb-indicator blueprint send button. Becomes Stop while loading when PromptInput has `onStop`.

## Exports

`PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit`, `usePromptInput`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
