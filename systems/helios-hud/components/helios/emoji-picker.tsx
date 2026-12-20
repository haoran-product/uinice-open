"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import {
  AppleIcon,
  ClockIcon,
  HandIcon,
  HeartIcon,
  LeafIcon,
  LightbulbIcon,
  PlaneIcon,
  SearchIcon,
  SmileIcon,
  SmilePlusIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helios/button"

/**
 * Emoji Picker · Helios HUD
 * Signal-matrix glyph selector on a bracketed --popover bezel (.hh-brackets, .hh-rail-top, shadow-hh-overlay).
 * Features a 24px `// GLYPH MATRIX` status bar, 34px .hh-field filter slot, square category tabs with 3px gold
 * active bottom rail, sticky `// CATEGORY` headers, 8-column square grid with gold focus lock, and mono preview strip.
 * Usage: <EmojiPicker onSelect={(e) => react(e.emoji)} trigger={<EmojiReactionAdd />} />
 */

type EmojiPickerItem = { emoji: string; name: string; keywords?: string }

type GlyphRow = readonly [emoji: string, name: string, keywords?: string]

const toItems = (rows: readonly GlyphRow[]): EmojiPickerItem[] =>
  rows.map(([emoji, name, keywords = ""]) => ({ emoji, name, keywords }))

const CATEGORIES = [
  {
    id: "smileys",
    label: "Smileys",
    icon: SmileIcon,
    items: toItems([
      ["😀", "grinning"], ["😃", "smiley"], ["😄", "smile"], ["😁", "grin"], ["😆", "laughing"],
      ["😅", "sweat smile"], ["🤣", "rolling on the floor", "laughing lol"], ["😂", "tears of joy", "laughing lol"],
      ["🙂", "slight smile"], ["🙃", "upside down"], ["😉", "wink"], ["😊", "blush"], ["😇", "halo", "innocent"],
      ["🥰", "smiling with hearts"], ["😍", "heart eyes"], ["🤩", "star struck"], ["😘", "blowing a kiss", "love"],
      ["😋", "yum"], ["😛", "tongue out"], ["😜", "winking tongue"], ["🤪", "zany"], ["🤔", "thinking"],
      ["🤨", "raised eyebrow"], ["😐", "neutral"], ["😑", "expressionless"], ["😶", "no mouth"], ["🙄", "eye roll"],
      ["😏", "smirk"], ["😬", "grimace"], ["😌", "relieved"], ["😔", "pensive"], ["😴", "sleeping"],
      ["🤯", "mind blown"], ["🥳", "party face"], ["😎", "cool sunglasses"], ["🤓", "nerd"], ["🧐", "monocle"],
      ["😕", "confused"], ["😟", "worried"], ["😮", "open mouth", "surprised"], ["😲", "astonished"],
      ["🥺", "pleading"], ["😢", "crying"], ["😭", "sobbing"], ["😱", "scream"], ["😤", "triumph", "huff"],
      ["😡", "angry"], ["🤬", "cursing"], ["💀", "skull", "dead"], ["🤖", "robot"],
    ]),
  },
  {
    id: "people",
    label: "People",
    icon: HandIcon,
    items: toItems([
      ["👍", "thumbs up", "yes like"], ["👎", "thumbs down", "no dislike"], ["👏", "clapping"],
      ["🙌", "raised hands", "hooray"], ["👋", "waving hand", "hello hi"], ["🤝", "handshake", "deal"],
      ["🙏", "folded hands", "thanks please pray"], ["✌️", "victory", "peace"], ["🤞", "crossed fingers", "luck"],
      ["👌", "ok hand"], ["🤙", "call me"], ["👊", "fist bump"], ["✊", "raised fist"],
      ["💪", "muscle", "strong"], ["👀", "eyes", "looking"], ["✍️", "writing"], ["🤷", "shrug"],
      ["🙋", "raising hand"], ["🧠", "brain"], ["🫶", "heart hands"],
    ]),
  },
  {
    id: "nature",
    label: "Animals & nature",
    icon: LeafIcon,
    items: toItems([
      ["🐶", "dog"], ["🐱", "cat"], ["🦊", "fox"], ["🐻", "bear"], ["🐼", "panda"], ["🐨", "koala"],
      ["🦁", "lion"], ["🐸", "frog"], ["🐵", "monkey"], ["🐧", "penguin"], ["🦄", "unicorn"], ["🐝", "bee"],
      ["🦋", "butterfly"], ["🐢", "turtle"], ["🐙", "octopus"], ["🌸", "cherry blossom"], ["🌻", "sunflower"],
      ["🌵", "cactus"], ["🌲", "evergreen tree"], ["🍀", "four leaf clover", "luck"], ["🔥", "fire", "hot lit"],
      ["🌈", "rainbow"], ["⭐", "star"], ["🌙", "crescent moon"], ["☀️", "sun"], ["⚡", "lightning", "zap"],
      ["❄️", "snowflake", "cold"], ["🌊", "water wave"],
    ]),
  },
  {
    id: "food",
    label: "Food & drink",
    icon: AppleIcon,
    items: toItems([
      ["🍎", "red apple"], ["🍋", "lemon"], ["🍌", "banana"], ["🍉", "watermelon"], ["🍓", "strawberry"],
      ["🥑", "avocado"], ["🌶️", "hot pepper", "spicy"], ["🍕", "pizza"], ["🍔", "burger"], ["🍟", "fries"],
      ["🌮", "taco"], ["🍣", "sushi"], ["🍜", "ramen", "noodles"], ["🍩", "doughnut"], ["🍪", "cookie"],
      ["🎂", "birthday cake"], ["🍿", "popcorn"], ["☕", "coffee"], ["🍵", "tea"], ["🍺", "beer"],
      ["🍷", "wine"], ["🥂", "clinking glasses", "cheers toast"],
    ]),
  },
  {
    id: "activity",
    label: "Activity & travel",
    icon: PlaneIcon,
    items: toItems([
      ["⚽", "soccer ball", "football"], ["🏀", "basketball"], ["🎾", "tennis"], ["🏆", "trophy", "win"],
      ["🥇", "gold medal", "first"], ["🎯", "bullseye", "target goal"], ["🎮", "video game"], ["🎲", "dice"],
      ["🎨", "art palette"], ["🎸", "guitar"], ["🎧", "headphones"], ["🎉", "party popper", "tada celebrate"],
      ["🎁", "gift", "present"], ["🚀", "rocket", "launch ship"], ["✈️", "airplane", "travel"], ["🚗", "car"],
      ["🚲", "bicycle"], ["🏠", "house", "home"], ["🏖️", "beach"], ["🗺️", "world map"],
    ]),
  },
  {
    id: "objects",
    label: "Objects",
    icon: LightbulbIcon,
    items: toItems([
      ["💡", "light bulb", "idea"], ["📌", "pushpin"], ["📎", "paperclip"], ["📝", "memo", "note"],
      ["📅", "calendar", "date"], ["📈", "chart increasing"], ["📉", "chart decreasing"], ["📊", "bar chart"],
      ["💻", "laptop"], ["📱", "mobile phone"], ["⌨️", "keyboard"], ["🔒", "locked"], ["🔑", "key"],
      ["🛠️", "tools"], ["⚙️", "gear", "settings"], ["🔍", "magnifying glass", "search"], ["📦", "package", "box"],
      ["💰", "money bag"], ["💳", "credit card"], ["⏰", "alarm clock"], ["🔔", "bell", "notification"],
      ["📣", "megaphone", "announce"],
    ]),
  },
  {
    id: "symbols",
    label: "Symbols",
    icon: HeartIcon,
    items: toItems([
      ["❤️", "red heart", "love"], ["🧡", "orange heart"], ["💛", "yellow heart"], ["💚", "green heart"],
      ["💙", "blue heart"], ["💜", "purple heart"], ["🖤", "black heart"], ["💔", "broken heart"],
      ["✨", "sparkles"], ["💯", "hundred points"], ["✅", "check mark", "done yes"], ["❌", "cross mark"],
      ["⚠️", "warning"], ["❓", "question"], ["❗", "exclamation"], ["➕", "plus"], ["🆗", "ok button"],
      ["🆕", "new"], ["🔴", "red circle"], ["🟢", "green circle"],
    ]),
  },
]

const ALL = CATEGORIES.flatMap((c) => c.items)

const RECENT_EVENT = "hh-emoji-recent"
function readRaw(key: string): string {
  try {
    return localStorage.getItem(key) ?? "[]"
  } catch {
    return "[]"
  }
}
function parseRecent(raw: string): string[] {
  try {
    const v = JSON.parse(raw)
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []
  } catch {
    return []
  }
}
function subscribeRecent(on: () => void) {
  window.addEventListener(RECENT_EVENT, on)
  window.addEventListener("storage", on)
  return () => {
    window.removeEventListener(RECENT_EVENT, on)
    window.removeEventListener("storage", on)
  }
}

function EmojiPickerContent({
  className,
  onSelect,
  columns = 8,
  recentLimit = 16,
  storageKey = "pt-emoji-recent",
  inputRef,
  placeholder = "SEARCH GLYPHS...",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  onSelect?: (item: EmojiPickerItem) => void
  columns?: number
  recentLimit?: number
  storageKey?: string
  inputRef?: React.Ref<HTMLInputElement>
  placeholder?: string
}) {
  const [query, setQuery] = React.useState("")
  const raw = React.useSyncExternalStore(subscribeRecent, () => readRaw(storageKey), () => "[]")
  const recent = React.useMemo(() => parseRecent(raw), [raw])
  const [active, setActive] = React.useState(0)
  const [preview, setPreview] = React.useState<EmojiPickerItem | null>(null)
  const [section, setSection] = React.useState("smileys")
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const searchRef = React.useRef<HTMLInputElement | null>(null)
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const listId = React.useId()

  React.useImperativeHandle(inputRef, () => searchRef.current as HTMLInputElement, [])

  const q = query.trim().toLowerCase()
  const sections = q
    ? [{ id: "results", label: "SEARCH RESULTS", items: ALL.filter((e) => e.name.includes(q) || e.keywords?.includes(q)) }]
    : [
        ...(recentLimit > 0 && recent.length
          ? [{ id: "recent", label: "RECENT", items: recent.map((e) => ALL.find((x) => x.emoji === e) ?? { emoji: e, name: e }) }]
          : []),
        ...CATEGORIES,
      ]

  const flat: EmojiPickerItem[] = []
  const pos: { row: number; col: number }[] = []
  let rowBase = 0
  for (const s of sections) {
    s.items.forEach((item, j) => {
      flat.push(item)
      pos.push({ row: rowBase + Math.floor(j / columns), col: j % columns })
    })
    rowBase += Math.ceil(s.items.length / columns) + 1
  }
  const current = Math.min(active, Math.max(0, flat.length - 1))
  const shown = preview ?? flat[current] ?? null

  function pick(item: EmojiPickerItem) {
    if (recentLimit > 0) {
      const next = [item.emoji, ...recent.filter((e) => e !== item.emoji)].slice(0, recentLimit)
      try {
        localStorage.setItem(storageKey, JSON.stringify(next))
      } catch (error) {
        console.warn("EmojiPicker: could not save recent picks", error)
      }
      window.dispatchEvent(new Event(RECENT_EVENT))
    }
    onSelect?.(item)
  }

  function focusAt(i: number) {
    setActive(i)
    const el = buttons.current[i]
    el?.focus()
    el?.scrollIntoView({ block: "nearest" })
  }

  function vertical(i: number, dir: 1 | -1) {
    const row = pos[i].row
    for (let r = row + dir; dir > 0 ? r <= rowBase : r >= 0; r += dir) {
      const inRow = pos.map((p, k) => (p.row === r ? k : -1)).filter((k) => k >= 0)
      if (inRow.length) return inRow.find((k) => pos[k].col === pos[i].col) ?? inRow[inRow.length - 1]
    }
    return dir < 0 ? -1 : i
  }

  function onGridKey(e: React.KeyboardEvent) {
    const i = current
    const next =
      e.key === "ArrowRight" ? Math.min(flat.length - 1, i + 1)
      : e.key === "ArrowLeft" ? Math.max(0, i - 1)
      : e.key === "ArrowDown" ? vertical(i, 1)
      : e.key === "ArrowUp" ? vertical(i, -1)
      : e.key === "Home" ? 0
      : e.key === "End" ? flat.length - 1
      : undefined
    if (next === undefined) return
    e.preventDefault()
    if (next < 0) searchRef.current?.focus()
    else focusAt(next)
  }

  function onScroll() {
    const el = scrollRef.current
    if (!el || q) return
    let id = sections[0]?.id
    for (const s of sections) {
      const node = el.querySelector<HTMLElement>(`[data-section="${s.id}"]`)
      if (node && node.offsetTop <= el.scrollTop + 8) id = s.id
    }
    if (id) setSection(id)
  }

  function jump(id: string) {
    setQuery("")
    setSection(id)
    requestAnimationFrame(() => {
      const el = scrollRef.current
      const node = el?.querySelector<HTMLElement>(`[data-section="${id}"]`)
      if (el && node) el.scrollTop = node.offsetTop
    })
  }

  const tabs = [...(recentLimit > 0 && recent.length ? [{ id: "recent", label: "Recent", icon: ClockIcon }] : []), ...CATEGORIES]
  let index = 0

  return (
    <div
      data-slot="emoji-picker"
      className={cn(
        "hh-rail-top flex w-[312px] max-w-full flex-col rounded-none bg-popover pt-(--hh-rail) font-hh-mono text-hh-ctl text-popover-foreground",
        className
      )}
      {...props}
    >
      <div
        aria-hidden
        className="flex h-(--hh-ctl-xs) items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) font-hh-mono text-hh-micro font-semibold tracking-[0.1em] uppercase"
      >
        <span className="inline-flex items-center gap-(--hh-gap-led) text-muted-foreground">
          <span className="hh-dot" style={{ ["--hh-dot-c" as string]: "var(--primary)" }} />
          <span>// GLYPH MATRIX</span>
        </span>
        <span className="text-(--hh-brand-text) tabular-nums">[{flat.length} SYM]</span>
      </div>
      <div className="border-b-(length:--hh-hair) border-border bg-surface-2 p-(--hh-gap-led)">
        <label className="hh-field flex h-(--hh-ctl) items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-input bg-card px-(--hh-pad-chip) text-faint">
          <SearchIcon className="size-3.5 shrink-0 text-(--hh-brand-text)" aria-hidden />
          <input
            ref={searchRef}
            type="search"
            value={query}
            placeholder={placeholder}
            aria-label={placeholder}
            aria-controls={listId}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
              scrollRef.current?.scrollTo({ top: 0 })
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && flat.length) {
                e.preventDefault()
                focusAt(0)
              } else if (e.key === "Enter" && q && flat[0]) {
                e.preventDefault()
                pick(flat[0])
              }
            }}
            className="h-full min-w-0 flex-1 bg-transparent font-hh-mono text-hh-ctl text-foreground outline-none placeholder:font-hh-mono placeholder:text-hh-label placeholder:tracking-[0.06em] placeholder:uppercase placeholder:text-faint [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
      </div>
      <div className="flex items-center border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-gap-led)" aria-label="Emoji categories">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-label={t.label}
            title={t.label}
            aria-current={!q && section === t.id ? "true" : undefined}
            onClick={() => jump(t.id)}
            className="grid size-(--hh-ctl-sm) flex-1 cursor-pointer place-items-center rounded-none border-b-(length:--hh-rail) border-transparent text-muted-foreground outline-none transition-colors duration-(--hh-quick) ease-hh hover:bg-card hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary aria-[current=true]:border-primary aria-[current=true]:bg-soft aria-[current=true]:text-(--hh-brand-text) [&_svg]:size-3.5"
          >
            <t.icon aria-hidden />
          </button>
        ))}
      </div>
      <div
        ref={scrollRef}
        id={listId}
        onScroll={onScroll}
        onKeyDown={onGridKey}
        className="relative h-[232px] overflow-y-auto overscroll-contain px-(--hh-gap-led) pb-(--hh-gap-led)"
      >
        {flat.length === 0 && (
          <p className="py-(--hh-pad-page) text-center font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground">
            // NO GLYPHS FOUND
          </p>
        )}
        {sections.map((s) =>
          s.items.length ? (
            <div key={s.id} data-section={s.id} role="group" aria-label={s.label}>
              <div className="sticky top-0 z-10 border-b-(length:--hh-hair) border-border bg-popover pt-(--hh-gap-led) pb-1 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:text-primary before:content-['//']">
                {s.label}
              </div>
              <div className="mt-1 grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                {s.items.map((item) => {
                  const i = index++
                  return (
                    <button
                      key={`${s.id}-${item.emoji}`}
                      ref={(el) => {
                        buttons.current[i] = el
                      }}
                      type="button"
                      tabIndex={i === current ? 0 : -1}
                      aria-label={item.name}
                      onClick={() => pick(item)}
                      onFocus={() => setActive(i)}
                      onPointerEnter={() => setPreview(item)}
                      onPointerLeave={() => setPreview(null)}
                      className="grid aspect-square cursor-pointer place-items-center rounded-none border-(length:--hh-hair) border-transparent text-[19px] leading-none outline-none transition-[background-color,border-color] duration-(--hh-quick) ease-hh hover:border-primary hover:bg-soft focus-visible:border-primary focus-visible:bg-soft motion-reduce:transition-none"
                    >
                      {item.emoji}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : null
        )}
      </div>
      <div className="flex h-(--hh-ctl) items-center gap-(--hh-gap-led) border-t-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground">
        {shown ? (
          <>
            <span aria-hidden className="text-[18px] leading-none">{shown.emoji}</span>
            <span className="truncate text-foreground">{shown.name}</span>
          </>
        ) : (
          <span>// SELECT GLYPH</span>
        )}
      </div>
    </div>
  )
}

function EmojiPicker({
  onSelect,
  trigger,
  closeOnSelect = true,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  open,
  defaultOpen,
  onOpenChange,
  contentProps,
}: Pick<PopoverPrimitive.Positioner.Props, "side" | "align" | "sideOffset"> & {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onSelect?: (item: EmojiPickerItem) => void
  trigger?: React.ReactElement
  closeOnSelect?: boolean
  contentProps?: Omit<React.ComponentProps<typeof EmojiPickerContent>, "onSelect">
}) {
  const [inner, setInner] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? inner
  const searchRef = React.useRef<HTMLInputElement>(null)

  return (
    <PopoverPrimitive.Root
      open={isOpen}
      onOpenChange={(next) => {
        setInner(next)
        onOpenChange?.(next)
      }}
    >
      {trigger ? (
        <PopoverPrimitive.Trigger data-slot="emoji-picker-trigger" render={trigger} />
      ) : (
        <PopoverPrimitive.Trigger
          data-slot="emoji-picker-trigger"
          render={<Button variant="outline" size="icon-sm" aria-label="Add emoji" />}
        >
          <SmilePlusIcon />
        </PopoverPrimitive.Trigger>
      )}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="isolate z-50">
          <PopoverPrimitive.Popup
            data-slot="emoji-picker-popup"
            initialFocus={searchRef}
            className="hh-brackets origin-(--transform-origin) overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover shadow-hh-overlay outline-none transition-[opacity,scale] duration-(--hh-quick) ease-hh data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <PopoverPrimitive.Title className="sr-only">Emoji picker</PopoverPrimitive.Title>
            <EmojiPickerContent
              {...contentProps}
              inputRef={searchRef}
              onSelect={(item) => {
                onSelect?.(item)
                if (closeOnSelect) {
                  setInner(false)
                  onOpenChange?.(false)
                }
              }}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { EmojiPicker, EmojiPickerContent }
export type { EmojiPickerItem }
