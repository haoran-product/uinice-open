# Emoji Picker

`import { … } from "@/components/carbon/emoji-picker"` · source: `components/carbon/emoji-picker.tsx`

Sharp 0px Carbon floating picker (`.ce-float` with `shadow-ce-float` and 2px IBM Blue top accent):
32px bottom-bordered `.ce-field` search bar, 32px category strip with 2px IBM Blue bottom indicator,
scrolling 8-column grid of sharp 0px emoji cells (`110ms` hover step, `.ce-focus` 2px inset focus), and 40px preview footer.
Built-in ~180 common emoji with localStorage "Recent" history. Keyboard: type to search, ↓ into grid, arrows move, Enter picks, Esc closes.
  <EmojiPicker onSelect={(e) => react(e.emoji)} trigger={<EmojiReactionAdd />} />
  <EmojiPickerContent onSelect={(e) => insert(e.emoji)} className="border border-(--ce-rule)" />

## Exports

`EmojiPicker`, `EmojiPickerContent`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
