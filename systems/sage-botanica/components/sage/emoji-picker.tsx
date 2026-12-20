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
import { Button } from "@/components/sage/button"

/**
 * Emoji Picker · Sage Botanica
 * Leaf-cut `.sb-canopy` emoji popover featuring a sage-wash header band with Sage Botanica's 46px stem search field,
 * flush-left `18×2px` active stem category tabs, 9px uppercase sticky spec headers, and a botanical footer pairing
 * a 30×30px `.sb-squircle-mini` preview tile with a right-edge `.sb-scoop` category bay.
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

const RECENT_EVENT = "sb-emoji-recent"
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
  storageKey = "sb-emoji-recent",
  inputRef,
  placeholder = "Search emoji",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  onSelect?: (item: EmojiPickerItem) => void
  columns?: number
  /** How many recent picks to keep (0 hides the row). */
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
    ? [{ id: "results", label: "Search results", items: ALL.filter((e) => e.name.includes(q) || e.keywords?.includes(q)) }]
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
  const activeTabLabel = tabs.find((t) => t.id === section)?.label ?? "Smileys"
  let index = 0

  return (
    <div
      data-slot="emoji-picker"
      className={cn("flex w-[332px] max-w-full flex-col bg-popover text-[14px] text-popover-foreground", className)}
      {...props}
    >
      <div className="bg-(--sb-leaf)/60 px-[12px] pt-[12px] pb-[10px]">
        <label className="sb-field flex h-[44px] items-center gap-[10px] rounded-[14px] border border-(--sb-stem) bg-card px-[14px] text-(--sb-mist) focus-within:border-primary">
          <SearchIcon className="size-[16px] shrink-0 stroke-[1.5] text-(--sb-brand-text)" aria-hidden />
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
            className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-foreground outline-none placeholder:text-(--sb-mist) [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
      </div>
      <div
        className="flex items-center gap-[4px] border-b border-(--sb-vein) bg-(--sb-dew)/65 px-[12px] py-[7px]"
        aria-label="Emoji categories"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-label={t.label}
            title={t.label}
            aria-current={!q && section === t.id ? "true" : undefined}
            onClick={() => jump(t.id)}
            className="sb-press relative grid size-[32px] cursor-pointer place-items-center rounded-[10px] text-(--sb-mist) transition-colors duration-[180ms] ease-(--sb-ease) outline-none hover:bg-(--sb-leaf) hover:text-(--sb-leaf-ink) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-[current=true]:bg-(--sb-leaf) aria-[current=true]:text-(--sb-brand-text) aria-[current=true]:after:absolute aria-[current=true]:after:bottom-[2px] aria-[current=true]:after:left-1/2 aria-[current=true]:after:h-[2px] aria-[current=true]:after:w-[14px] aria-[current=true]:after:-translate-x-1/2 aria-[current=true]:after:rounded-full aria-[current=true]:after:bg-primary [&_svg]:size-[15px] [&_svg]:stroke-[1.5]"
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
        className="relative h-[236px] overflow-y-auto overscroll-contain px-[12px] pb-[12px] [scrollbar-color:var(--sb-scoop)_transparent] [scrollbar-width:thin]"
      >
        {flat.length === 0 && (
          <p className="sb-kicker py-[44px] text-center text-(--sb-mist)">No emoji found</p>
        )}
        {sections.map((s) =>
          s.items.length ? (
            <div key={s.id} data-section={s.id} role="group" aria-label={s.label}>
              <div className="sb-spec-label sticky top-0 z-10 bg-popover/95 pt-[12px] pb-[5px] text-(--sb-brand-text)">
                {s.label}
              </div>
              <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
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
                      className="sb-press grid aspect-square cursor-pointer place-items-center rounded-[10px] text-[20px] leading-none transition-[background-color,transform] duration-[180ms] ease-(--sb-ease) outline-none hover:bg-(--sb-leaf) focus-visible:bg-(--sb-leaf) focus-visible:outline-[1.5px] focus-visible:outline-ring motion-reduce:transition-none"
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
      <div className="flex h-[46px] items-center gap-[10px] border-t border-(--sb-vein) bg-(--sb-dew)/80 pl-[12px] text-[12px] text-(--sb-mist)">
        {shown ? (
          <>
            <span
              aria-hidden
              className="sb-squircle-mini grid size-[30px] shrink-0 place-items-center rounded-[10px] bg-(--sb-leaf) text-[17px] leading-none"
            >
              {shown.emoji}
            </span>
            <span className="min-w-0 flex-1 truncate font-sb-display text-[13px] font-semibold text-foreground">
              {shown.name.charAt(0).toUpperCase() + shown.name.slice(1)}
            </span>
            <span className="sb-scoop flex h-full items-center rounded-l-[48px] rounded-r-none bg-(--sb-scoop) pr-[12px] pl-[18px] text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-leaf-ink)">
              {activeTabLabel.split(" ")[0]}
            </span>
          </>
        ) : (
          <span className="sb-spec-label pr-[12px]">Pick an emoji</span>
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
  sideOffset = 8,
  open,
  defaultOpen,
  onOpenChange,
  contentProps,
}: Pick<PopoverPrimitive.Positioner.Props, "side" | "align" | "sideOffset"> & {
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    onSelect?: (item: EmojiPickerItem) => void
    /** Element that opens the picker. Defaults to a botanical squircle smiley icon button. */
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
          render={<Button variant="secondary" size="icon-sm" aria-label="Add emoji" />}
        >
          <SmilePlusIcon />
        </PopoverPrimitive.Trigger>
      )}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="isolate z-50">
          <PopoverPrimitive.Popup
            data-slot="emoji-picker-popup"
            initialFocus={searchRef}
            className="sb-canopy origin-(--transform-origin) overflow-hidden rounded-[14px] rounded-bl-[32px] border border-(--sb-vein) shadow-sb-canopy outline-none transition-[opacity,scale] duration-[180ms] ease-(--sb-ease) data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none"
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
