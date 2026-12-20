# PromptSuggestions

`import { … } from "@/components/citron/prompt-suggestion"` · source: `components/citron/prompt-suggestion.tsx`

Neo-brutal starter prompts above a composer: chips = 36px 5px-radius bordered neutral blocks
(`cb-neutral`, not rounded pills) that sink into their shadow on hover; cards = two-column grid
of 2px-bordered `cb-block cb-sink` cards with a 36×36px citron-yellow framed icon tile.
  <PromptSuggestions onSelect={setDraft}>
    <PromptSuggestion>Why did refunds go up?</PromptSuggestion>
    <PromptSuggestion icon={<MailIcon />} value="Draft a renewal reminder email">Renewal email</PromptSuggestion>
  </PromptSuggestions>
  <PromptSuggestions variant="cards" onSelect={send}>
    <PromptSuggestion icon={<ChartColumnIcon />} title="Weekly revenue" description="Compare with last week" />
  </PromptSuggestions>

## Exports

`PromptSuggestions`, `PromptSuggestion`

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
