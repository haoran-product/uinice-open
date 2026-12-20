# PromptSuggestions

`import { … } from "@/components/cyanotype/prompt-suggestion"` · source: `components/cyanotype/prompt-suggestion.tsx`

Blueprint starter prompts above an empty composer. `chips` render as 30px bordered .hb-pill capsules;
`cards` render as a two-column grid of 8px .hb-board drafting cards with 36px .hb-indicator icon tiles
and Space Grotesk titles. Clicking one calls `onSelect(value)` on the group.
  <PromptSuggestions onSelect={setDraft}><PromptSuggestion>Why did refunds go up?</PromptSuggestion></PromptSuggestions>
  <PromptSuggestions variant="cards" onSelect={send}><PromptSuggestion icon={<ChartColumnIcon />} title="Weekly revenue" description="Compare with last week" /></PromptSuggestions>

## Exports

`PromptSuggestions`, `PromptSuggestion`

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
