# Emoji Reaction

`import { … } from "@/components/carbon/emoji-reaction"` · source: `components/carbon/emoji-reaction.tsx`

Pill Tag reaction chips (`.ce-tag` geometry, `24px`/`28px` height) with tabular count (`ce-meta`) and `aria-pressed` toggle state.
Unpressed = flat `--ce-layer-01` tag with 1px `--ce-rule` border; pressed = Carbon Blue tag fill (`--ce-brand-tag-bg` / `--ce-brand-tag-fg`)
with 1px IBM Blue border and semibold count. EmojiReactionAdd is a matching crisp add-reaction trigger with `.ce-focus`.
  <EmojiReactions><EmojiReactionButton emoji="👍" label="Thumbs up" count={4} defaultPressed /><EmojiReactionAdd /></EmojiReactions>

## Exports

`EmojiReactionButton`, `EmojiReactions`, `EmojiReactionAdd`

Props not listed here: read the type annotations in the source file.
