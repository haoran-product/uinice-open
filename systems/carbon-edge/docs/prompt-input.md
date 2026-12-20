# PromptInput

`import { … } from "@/components/carbon/prompt-input"` · source: `components/carbon/prompt-input.tsx`

IBM Carbon bottom-bordered `.ce-field` chat composer (`p-4`, `border-b border-(--ce-field-line)`, crisp 2px inset `--ce-focus` outline)
with an auto-growing 14px/20px textarea and footer toolbar: sharp 0px Carbon Gray 80 (`variant="secondary"`) tool buttons left,
and a 32px square 0px IBM Blue (`.ce-primary`) send/stop button right. Enter sends, Shift+Enter adds a newline, IME composition is respected.
  <PromptInput onSubmit={(text) => send(text)} loading={busy}>
    <PromptInputTextarea placeholder="Ask anything about your orders…" />
    <PromptInputToolbar>
      <PromptInputTool><PaperclipIcon />Attach</PromptInputTool>
      <PromptInputSubmit />
    </PromptInputToolbar>
  </PromptInput>

Sharp 0px Carbon secondary xs button for the toolbar (Attach, model picker…).

Sharp 32px square IBM Blue send button (zero pill rounding). Becomes Stop while loading when PromptInput has `onStop`.

## Exports

`PromptInput`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTool`, `PromptInputSubmit`, `usePromptInput`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
