# Emoji Picker

`import { … } from "@/components/helios/emoji-picker"` · source: `components/helios/emoji-picker.tsx`

Signal-matrix glyph selector on a bracketed --popover bezel (.hh-brackets, .hh-rail-top, shadow-hh-overlay).
Features a 24px `// GLYPH MATRIX` status bar, 34px .hh-field filter slot, square category tabs with 3px gold
active bottom rail, sticky `// CATEGORY` headers, 8-column square grid with gold focus lock, and mono preview strip.
Usage: <EmojiPicker onSelect={(e) => react(e.emoji)} trigger={<EmojiReactionAdd />} />

## Exports

`EmojiPicker`, `EmojiPickerContent`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
