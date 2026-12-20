# PromptSuggestions

`import { … } from "@/components/carbon/prompt-suggestion"` · source: `components/carbon/prompt-suggestion.tsx`

Starter prompts above an empty composer in sharp 0px Carbon geometry:
`chips` renders 32px sharp 0px bordered prompt buttons (`h-(--ce-ctl-sm) px-4`, flat `--ce-layer-01` hover step);
`cards` renders a 2-column hairline grid of `.ce-tile-click` 16px-padded Carbon tiles with a sharp icon cell, semibold title, and 12px description.
Clicking any item calls `onSelect(value)` on the group (`value` defaults to title/text).
  const [draft, setDraft] = useState("")
  <PromptSuggestions onSelect={setDraft}>
    <PromptSuggestion>Why did refunds go up?</PromptSuggestion>
    <PromptSuggestion icon={<MailIcon />} value="Draft a renewal reminder email">Renewal email</PromptSuggestion>
  </PromptSuggestions>
  <PromptSuggestions variant="cards" onSelect={send}>
    <PromptSuggestion icon={<ChartColumnIcon />} title="Weekly revenue" description="Compare with last week" />
  </PromptSuggestions>
  <PromptInput value={draft} onValueChange={setDraft}>…</PromptInput>

## Exports

`PromptSuggestions`, `PromptSuggestion`

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
