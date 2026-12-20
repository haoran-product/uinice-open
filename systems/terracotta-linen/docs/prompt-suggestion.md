# PromptSuggestions

`import { … } from "@/components/terracotta/prompt-suggestion"` · source: `components/terracotta/prompt-suggestion.tsx`

Starter prompts above an empty composer: `chips` renders 32px 8px-radius 0.5px-hairline action chips (`.tl-hair-btn`),
while `cards` arranges flat 10px-radius `.tl-frame` cards with 8px linen icon tiles and 1.4-leading copy.
  <PromptSuggestions onSelect={setDraft}>
    <PromptSuggestion>Why did refunds go up?</PromptSuggestion>
    <PromptSuggestion icon={<MailIcon />} value="Draft a renewal reminder email">Renewal email</PromptSuggestion>
  </PromptSuggestions>

## Exports

`PromptSuggestions`, `PromptSuggestion`

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
