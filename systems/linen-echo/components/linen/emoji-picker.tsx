"use client"

/**
 * EmojiPicker · Linen Echo
 * 16px 6-layer floating glyph palette (.le-float-6) with a 36px hairline search field and
 * 32px 8px-radius wash-hover reaction cells for exhibition review notes.
 */

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { SearchIcon, SmilePlusIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

type EmojiPickerItem = {
  emoji: string
  name: string
  label?: string
  keywords?: string[]
}

const DEFAULT_EMOJIS: EmojiPickerItem[] = [
  { emoji: "🎧", name: "Headphones", keywords: ["audio", "guide", "listen"] },
  { emoji: "🎙️", name: "Studio mic", keywords: ["voice", "record"] },
  { emoji: "🖼️", name: "Framed picture", keywords: ["art", "gallery"] },
  { emoji: "🏛️", name: "Museum", keywords: ["hall", "architecture"] },
  { emoji: "✨", name: "Sparkles", keywords: ["highlight", "feature"] },
  { emoji: "👍", name: "Approve", keywords: ["ok", "yes"] },
  { emoji: "📝", name: "Script note", keywords: ["edit", "copy"] },
  { emoji: "🔔", name: "Cue", keywords: ["bell", "alert"] },
  { emoji: "🎼", name: "Score", keywords: ["music", "sound"] },
  { emoji: "🔖", name: "Bookmark", keywords: ["save", "stop"] },
  { emoji: "🌿", name: "Calm", keywords: ["quiet", "ambient"] },
  { emoji: "💡", name: "Insight", keywords: ["idea", "curator"] },
  { emoji: "🧭", name: "Wayfinding", keywords: ["route", "map"] },
  { emoji: "⏱️", name: "Pacing", keywords: ["tempo", "timer"] },
  { emoji: "🔊", name: "Volume", keywords: ["loud", "play"] },
  { emoji: "✅", name: "Published", keywords: ["done", "check"] },
]

function EmojiPickerContent({
  items = DEFAULT_EMOJIS,
  onSelect,
  columns = 8,
  inputRef,
  placeholder = "Search symbols...",
  className,
}: {
  items?: EmojiPickerItem[]
  onSelect?: (item: EmojiPickerItem) => void
  columns?: number
  inputRef?: React.RefObject<HTMLInputElement | null>
  placeholder?: string
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (it) =>
        (it.name ?? it.label ?? "").toLowerCase().includes(q) ||
        (it.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false)
    )
  }, [items, query])

  return (
    <div
      data-slot="emoji-picker-content"
      className={cn("flex w-[280px] flex-col gap-[8px] p-[10px] font-le-sans", className)}
    >
      <div className="flex h-[34px] items-center gap-[8px] rounded-[10px] border border-(--le-edge) bg-(--le-rail) px-[10px]">
        <SearchIcon className="size-[14px] shrink-0 text-(--le-muted)" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full min-w-0 bg-transparent text-[13px] text-foreground placeholder:text-(--le-faint) focus:outline-none"
        />
      </div>
      <div
        className="grid gap-[2px]"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {filtered.map((item) => {
          const title = item.name ?? item.label ?? item.emoji
          return (
            <button
              key={title}
              type="button"
              title={title}
              aria-label={title}
              onClick={() => onSelect?.(item)}
              className="le-press inline-flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] text-[16px] transition-colors duration-[75ms] hover:bg-(--le-wash)"
            >
              {item.emoji}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function EmojiPicker({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  trigger,
  closeOnSelect = true,
  contentProps,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onSelect?: (item: EmojiPickerItem) => void
  trigger?: React.ReactElement
  closeOnSelect?: boolean
  contentProps?: Omit<React.ComponentProps<typeof EmojiPickerContent>, "onSelect">
}) {
  const [internal, setInternal] = React.useState(defaultOpen)
  const open = controlled ?? internal
  const setOpen = (next: boolean) => {
    if (controlled === undefined) setInternal(next)
    onOpenChange?.(next)
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        render={
          trigger ?? (
            <Button variant="outline" size="icon-sm" aria-label="Pick reaction">
              <SmilePlusIcon />
            </Button>
          )
        }
      />
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="top" align="start" sideOffset={6} className="z-50">
          <PopoverPrimitive.Popup className="le-float-6 rounded-[16px] outline-none">
            <EmojiPickerContent
              {...contentProps}
              onSelect={(item) => {
                onSelect?.(item)
                if (closeOnSelect) setOpen(false)
              }}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { EmojiPicker, EmojiPickerContent, type EmojiPickerItem }
