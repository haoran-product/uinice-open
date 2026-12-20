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
import { Button } from "@/components/helve/button"

/**
 * Emoji Picker · Helve Foundry
 * 316px Swiss specimen glyph matrix inside a 2px carbon-crowned .ha-menu-panel bg-popover popup: compact .ha-window-bar
 * header with hairline header, baseline .ha-rule-field search, square-cut category tabs with cadmium bottom rule,
 * 8-column hairline cell grid with .ha-meta headers, and an IBM Plex Mono specimen preview strip.
 */

type EmojiPickerItem = { emoji: string; name: string; keywords?: string }

const parse = (s: string): EmojiPickerItem[] =>
  s.split(";").map((p) => {
    const at = p.indexOf(" ")
    const [name, keywords = ""] = p.slice(at + 1).split(":")
    return { emoji: p.slice(0, at), name, keywords }
  })

const CATEGORIES = [
  { id: "smileys", label: "Smileys", icon: SmileIcon, items: parse("😀 grinning;😃 smiley;😄 smile;😁 grin;😆 laughing;😅 sweat smile;🤣 rolling on the floor:laughing lol;😂 tears of joy:laughing lol;🙂 slight smile;🙃 upside down;😉 wink;😊 blush;😇 halo:innocent;🥰 smiling with hearts;😍 heart eyes;🤩 star struck;😘 blowing a kiss:love;😋 yum;😛 tongue out;😜 winking tongue;🤪 zany;🤔 thinking;🤨 raised eyebrow;😐 neutral;😑 expressionless;😶 no mouth;🙄 eye roll;😏 smirk;😬 grimace;😌 relieved;😔 pensive;😴 sleeping;🤯 mind blown;🥳 party face;😎 cool sunglasses;🤓 nerd;🧐 monocle;😕 confused;😟 worried;😮 open mouth:surprised;😲 astonished;🥺 pleading;😢 crying;😭 sobbing;😱 scream;😤 triumph:huff;😡 angry;🤬 cursing;💀 skull:dead;🤖 robot") },
  { id: "people", label: "People", icon: HandIcon, items: parse("👍 thumbs up:yes like;👎 thumbs down:no dislike;👏 clapping;🙌 raised hands:hooray;👋 waving hand:hello hi;🤝 handshake:deal;🙏 folded hands:thanks please pray;✌️ victory:peace;🤞 crossed fingers:luck;👌 ok hand;🤙 call me;👊 fist bump;✊ raised fist;💪 muscle:strong;👀 eyes:looking;✍️ writing;🤷 shrug;🙋 raising hand;🧠 brain;🫶 heart hands") },
  { id: "nature", label: "Animals & nature", icon: LeafIcon, items: parse("🐶 dog;🐱 cat;🦊 fox;🐻 bear;🐼 panda;🐨 koala;🦁 lion;🐸 frog;🐵 monkey;🐧 penguin;🦄 unicorn;🐝 bee;🦋 butterfly;🐢 turtle;🐙 octopus;🌸 cherry blossom;🌻 sunflower;🌵 cactus;🌲 evergreen tree;🍀 four leaf clover:luck;🔥 fire:hot lit;🌈 rainbow;⭐ star;🌙 crescent moon;☀️ sun;⚡ lightning:zap;❄️ snowflake:cold;🌊 water wave") },
  { id: "food", label: "Food & drink", icon: AppleIcon, items: parse("🍎 red apple;🍋 lemon;🍌 banana;🍉 watermelon;🍓 strawberry;🥑 avocado;🌶️ hot pepper:spicy;🍕 pizza;🍔 burger;🍟 fries;🌮 taco;🍣 sushi;🍜 ramen:noodles;🍩 doughnut;🍪 cookie;🎂 birthday cake;🍿 popcorn;☕ coffee;🍵 tea;🍺 beer;🍷 wine;🥂 clinking glasses:cheers toast") },
  { id: "activity", label: "Activity & travel", icon: PlaneIcon, items: parse("⚽ soccer ball:football;🏀 basketball;🎾 tennis;🏆 trophy:win;🥇 gold medal:first;🎯 bullseye:target goal;🎮 video game;🎲 dice;🎨 art palette;🎸 guitar;🎧 headphones;🎉 party popper:tada celebrate;🎁 gift:present;🚀 rocket:launch ship;✈️ airplane:travel;🚗 car;🚲 bicycle;🏠 house:home;🏖️ beach;🗺️ world map") },
  { id: "objects", label: "Objects", icon: LightbulbIcon, items: parse("💡 light bulb:idea;📌 pushpin;📎 paperclip;📝 memo:note;📅 calendar:date;📈 chart increasing;📉 chart decreasing;📊 bar chart;💻 laptop;📱 mobile phone;⌨️ keyboard;🔒 locked;🔑 key;🛠️ tools;⚙️ gear:settings;🔍 magnifying glass:search;📦 package:box;💰 money bag;💳 credit card;⏰ alarm clock;🔔 bell:notification;📣 megaphone:announce") },
  { id: "symbols", label: "Symbols", icon: HeartIcon, items: parse("❤️ red heart:love;🧡 orange heart;💛 yellow heart;💚 green heart;💙 blue heart;💜 purple heart;🖤 black heart;💔 broken heart;✨ sparkles;💯 hundred points;✅ check mark:done yes;❌ cross mark;⚠️ warning;❓ question;❗ exclamation;➕ plus;🆗 ok button;🆕 new;🔴 red circle;🟢 green circle") },
]

const ALL = CATEGORIES.flatMap((c) => c.items)

const RECENT_EVENT = "ha-emoji-recent"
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
  storageKey = "ha-emoji-recent",
  inputRef,
  placeholder = "Filter glyph specimen…",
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
    ? [{ id: "results", label: "Matches", items: ALL.filter((e) => e.name.includes(q) || e.keywords?.includes(q)) }]
    : [
        ...(recentLimit > 0 && recent.length
          ? [{ id: "recent", label: "Recent", items: recent.map((e) => ALL.find((x) => x.emoji === e) ?? { emoji: e, name: e }) }]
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
      className={cn("flex w-[320px] max-w-full flex-col rounded-(--ha-ctl-r) bg-popover font-ha-sans text-[14px] text-popover-foreground", className)}
      {...props}
    >
      <div className="ha-window-bar h-[38px] justify-between ha-strip px-[12px]">
        <span className="ha-index ha-num font-ha-mono text-[10px] text-(--ha-dim)">
          GLYPHS · {flat.length}
        </span>
      </div>
      <div className="ha-foundry-rule bg-popover px-[12px] py-[8px]">
        <label className="ha-rule-field flex h-(--ha-ctl-sm) items-center gap-[8px] border-b border-(--ha-ink-line) px-0 text-(--ha-dim)">
          <SearchIcon className="size-[15px] shrink-0" strokeWidth={1.5} aria-hidden />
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
            className="h-full min-w-0 flex-1 bg-transparent font-ha-sans text-[14px] text-foreground outline-none placeholder:text-(--ha-dim) [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
      </div>
      <div className="flex items-center gap-[2px] border-b border-(--ha-ink-line) bg-(--ha-tray)/65 px-[12px] py-[6px]" aria-label="Emoji categories">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-label={t.label}
            title={t.label}
            aria-current={!q && section === t.id ? "true" : undefined}
            onClick={() => jump(t.id)}
            className="ha-focus grid size-[28px] cursor-pointer place-items-center rounded-(--ha-ctl-r) border border-transparent border-b font-ha-sans text-muted-foreground transition-colors duration-(--ha-quick) ease-(--ha-ease) hover:border-(--ha-hair) hover:bg-card hover:text-foreground aria-[current=true]:border-foreground aria-[current=true]:border-b-primary aria-[current=true]:bg-foreground aria-[current=true]:text-background [&_svg]:size-[15px] [&_svg]:stroke-[1.5]"
          >
            <t.icon aria-hidden />
          </button>
        ))}
      </div>
      <div ref={scrollRef} id={listId} onScroll={onScroll} onKeyDown={onGridKey} className="relative h-[232px] overflow-y-auto overscroll-contain px-[10px] pb-[10px]">
        {flat.length === 0 && <p className="ha-meta py-[40px] text-center font-ha-mono text-(--ha-dim)">No glyph match</p>}
        {sections.map((s) =>
          s.items.length ? (
            <div key={s.id} data-section={s.id} role="group" aria-label={s.label}>
              <div className="ha-meta sticky top-0 z-10 flex items-center justify-between border-b border-(--ha-ink-line)/30 bg-popover pt-[10px] pb-[4px] font-ha-mono text-[10px] text-(--ha-dim)">
                <span className="ha-index">{s.label}</span>
                <span className="ha-num">{s.items.length}</span>
              </div>
              <div className="mt-[4px] grid gap-px border border-(--ha-hair) bg-(--ha-hair)" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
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
                      className="ha-focus grid aspect-square cursor-pointer place-items-center rounded-(--ha-ctl-r) bg-popover text-[18px] leading-none transition-colors duration-(--ha-quick) ease-(--ha-ease) hover:bg-(--ha-wash) focus-visible:bg-(--ha-wash) motion-reduce:transition-none"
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
      <div className="ha-plate flex h-[38px] items-center justify-between gap-[8px] rounded-(--ha-ctl-r) px-[12px]">
        {shown ? (
          <>
            <span className="flex min-w-0 items-center gap-[8px]">
              <span aria-hidden className="text-[18px] leading-none">{shown.emoji}</span>
              <span className="ha-meta truncate font-ha-mono text-[11px] text-(--ha-plate-ink)">{shown.name}</span>
            </span>
            <span aria-hidden className="ha-index font-ha-mono text-[10px] text-primary">SPECIMEN</span>
          </>
        ) : (
          <span className="ha-meta font-ha-mono text-[11px] text-(--ha-plate-dim)">SELECT GLYPH</span>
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
        <PopoverPrimitive.Trigger data-slot="emoji-picker-trigger" render={<Button variant="ghost" size="icon-sm" aria-label="Add emoji" />}>
          <SmilePlusIcon />
        </PopoverPrimitive.Trigger>
      )}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="isolate z-50">
          <PopoverPrimitive.Popup
            data-slot="emoji-picker-popup"
            initialFocus={searchRef}
            className="ha-menu-panel bg-popover origin-(--transform-origin) overflow-hidden p-0 outline-none transition-[opacity,scale] duration-(--ha-quick) ease-(--ha-ease) data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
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
