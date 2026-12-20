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
import { Button } from "@/components/riso/button"

/**
 * Emoji Picker · Riso Press
 * Square-cut .dr-overlay stamp tray (2px ink frame, 3px blue plate): .dr-line-field search, 30px category slugs,
 * 9px mono sticky section heads, 8-column keyboard grid, and a .dr-folio preview bar.
 * <EmojiPicker onSelect={(e) => react(e.emoji)} trigger={<EmojiReactionAdd />} />
 */

type EmojiPickerItem = { emoji: string; name: string; keywords?: string }

const unpackGroup = (raw: string): EmojiPickerItem[] =>
  raw.split("|").map((entry) => {
    const [emoji, desc = "", keywords = ""] = entry.split("~")
    return { emoji, name: desc, keywords }
  })

const GROUPS = [
  { id: "smileys", label: "Smileys", icon: SmileIcon, items: unpackGroup("😀~grinning|😃~smiley|😄~smile|😁~grin|😆~laughing|😅~sweat smile|🤣~rolling on the floor~laughing lol|😂~tears of joy~laughing lol|🙂~slight smile|🙃~upside down|😉~wink|😊~blush|😇~halo~innocent|🥰~smiling with hearts|😍~heart eyes|🤩~star struck|😘~blowing a kiss~love|😋~yum|😛~tongue out|😜~winking tongue|🤪~zany|🤔~thinking|🤨~raised eyebrow|😐~neutral|😑~expressionless|😶~no mouth|🙄~eye roll|😏~smirk|😬~grimace|😌~relieved|😔~pensive|😴~sleeping|🤯~mind blown|🥳~party face|😎~cool sunglasses|🤓~nerd|🧐~monocle|😕~confused|😟~worried|😮~open mouth~surprised|😲~astonished|🥺~pleading|😢~crying|😭~sobbing|😱~scream|😤~triumph~huff|😡~angry|🤬~cursing|💀~skull~dead|🤖~robot") },
  { id: "people", label: "People", icon: HandIcon, items: unpackGroup("👍~thumbs up~yes like|👎~thumbs down~no dislike|👏~clapping|🙌~raised hands~hooray|👋~waving hand~hello hi|🤝~handshake~deal|🙏~folded hands~thanks please pray|✌️~victory~peace|🤞~crossed fingers~luck|👌~ok hand|🤙~call me|👊~fist bump|✊~raised fist|💪~muscle~strong|👀~eyes~looking|✍️~writing|🤷~shrug|🙋~raising hand|🧠~brain|🫶~heart hands") },
  { id: "nature", label: "Animals & nature", icon: LeafIcon, items: unpackGroup("🐶~dog|🐱~cat|🦊~fox|🐻~bear|🐼~panda|🐨~koala|🦁~lion|🐸~frog|🐵~monkey|🐧~penguin|🦄~unicorn|🐝~bee|🦋~butterfly|🐢~turtle|🐙~octopus|🌸~cherry blossom|🌻~sunflower|🌵~cactus|🌲~evergreen tree|🍀~four leaf clover~luck|🔥~fire~hot lit|🌈~rainbow|⭐~star|🌙~crescent moon|☀️~sun|⚡~lightning~zap|❄️~snowflake~cold|🌊~water wave") },
  { id: "food", label: "Food & drink", icon: AppleIcon, items: unpackGroup("🍎~red apple|🍋~lemon|🍌~banana|🍉~watermelon|🍓~strawberry|🥑~avocado|🌶️~hot pepper~spicy|🍕~pizza|🍔~burger|🍟~fries|🌮~taco|🍣~sushi|🍜~ramen~noodles|🍩~doughnut|🍪~cookie|🎂~birthday cake|🍿~popcorn|☕~coffee|🍵~tea|🍺~beer|🍷~wine|🥂~clinking glasses~cheers toast") },
  { id: "activity", label: "Activity & travel", icon: PlaneIcon, items: unpackGroup("⚽~soccer ball~football|🏀~basketball|🎾~tennis|🏆~trophy~win|🥇~gold medal~first|🎯~bullseye~target goal|🎮~video game|🎲~dice|🎨~art palette|🎸~guitar|🎧~headphones|🎉~party popper~tada celebrate|🎁~gift~present|🚀~rocket~launch ship|✈️~airplane~travel|🚗~car|🚲~bicycle|🏠~house~home|🏖️~beach|🗺️~world map") },
  { id: "objects", label: "Objects", icon: LightbulbIcon, items: unpackGroup("💡~light bulb~idea|📌~pushpin|📎~paperclip|📝~memo~note|📅~calendar~date|📈~chart increasing|📉~chart decreasing|📊~bar chart|💻~laptop|📱~mobile phone|⌨️~keyboard|🔒~locked|🔑~key|🛠️~tools|⚙️~gear~settings|🔍~magnifying glass~search|📦~package~box|💰~money bag|💳~credit card|⏰~alarm clock|🔔~bell~notification|📣~megaphone~announce") },
  { id: "symbols", label: "Symbols", icon: HeartIcon, items: unpackGroup("❤️~red heart~love|🧡~orange heart|💛~yellow heart|💚~green heart|💙~blue heart|💜~purple heart|🖤~black heart|💔~broken heart|✨~sparkles|💯~hundred points|✅~check mark~done yes|❌~cross mark|⚠️~warning|❓~question|❗~exclamation|➕~plus|🆗~ok button|🆕~new|🔴~red circle|🟢~green circle") },
]

const CATALOG = GROUPS.flatMap((g) => g.items)
const STORAGE_EVT = "dr-emoji-recent"

function loadStored(key: string): string {
  try {
    return localStorage.getItem(key) ?? "[]"
  } catch {
    return "[]"
  }
}
function decodeRecent(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : []
  } catch {
    return []
  }
}
function watchRecent(cb: () => void) {
  window.addEventListener(STORAGE_EVT, cb)
  window.addEventListener("storage", cb)
  return () => {
    window.removeEventListener(STORAGE_EVT, cb)
    window.removeEventListener("storage", cb)
  }
}

function EmojiPickerContent({
  className,
  onSelect,
  columns = 8,
  recentLimit = 16,
  storageKey = "dr-emoji-recent",
  inputRef,
  placeholder = "Search emoji",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  onSelect?: (item: EmojiPickerItem) => void
  columns?: number
  /** How many recent picks to persist (0 hides the row). */
  recentLimit?: number
  storageKey?: string
  inputRef?: React.Ref<HTMLInputElement>
  placeholder?: string
}) {
  const [term, setTerm] = React.useState("")
  const raw = React.useSyncExternalStore(watchRecent, () => loadStored(storageKey), () => "[]")
  const recentList = React.useMemo(() => decodeRecent(raw), [raw])
  const [cursor, setCursor] = React.useState(0)
  const [hovered, setHovered] = React.useState<EmojiPickerItem | null>(null)
  const [groupId, setGroupId] = React.useState("smileys")
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const searchEl = React.useRef<HTMLInputElement | null>(null)
  const cellRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const gridId = React.useId()

  React.useImperativeHandle(inputRef, () => searchEl.current as HTMLInputElement, [])

  const needle = term.trim().toLowerCase()
  const sections = needle
    ? [{ id: "results", label: "Matches", items: CATALOG.filter((e) => e.name.includes(needle) || e.keywords?.includes(needle)) }]
    : [
        ...(recentLimit > 0 && recentList.length
          ? [{ id: "recent", label: "Recent", items: recentList.map((e) => CATALOG.find((x) => x.emoji === e) ?? { emoji: e, name: e }) }]
          : []),
        ...GROUPS,
      ]

  const flatItems: EmojiPickerItem[] = []
  const coords: { row: number; col: number }[] = []
  let rowOffset = 0
  for (const sec of sections) {
    sec.items.forEach((item, j) => {
      flatItems.push(item)
      coords.push({ row: rowOffset + Math.floor(j / columns), col: j % columns })
    })
    rowOffset += Math.ceil(sec.items.length / columns) + 1
  }
  const activeIdx = Math.min(cursor, Math.max(0, flatItems.length - 1))
  const currentItem = hovered ?? flatItems[activeIdx] ?? null

  function selectEmoji(item: EmojiPickerItem) {
    if (recentLimit > 0) {
      const updated = [item.emoji, ...recentList.filter((e) => e !== item.emoji)].slice(0, recentLimit)
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated))
      } catch (err) {
        console.warn("EmojiPicker: could not save recent picks", err)
      }
      window.dispatchEvent(new Event(STORAGE_EVT))
    }
    onSelect?.(item)
  }

  function focusCell(idx: number) {
    setCursor(idx)
    const btn = cellRefs.current[idx]
    btn?.focus()
    btn?.scrollIntoView({ block: "nearest" })
  }

  function moveRow(idx: number, step: 1 | -1) {
    const startRow = coords[idx].row
    for (let r = startRow + step; step > 0 ? r <= rowOffset : r >= 0; r += step) {
      const candidates = coords.map((p, k) => (p.row === r ? k : -1)).filter((k) => k >= 0)
      if (candidates.length) return candidates.find((k) => coords[k].col === coords[idx].col) ?? candidates[candidates.length - 1]
    }
    return step < 0 ? -1 : idx
  }

  function handleGridKey(e: React.KeyboardEvent) {
    const i = activeIdx
    const next =
      e.key === "ArrowRight" ? Math.min(flatItems.length - 1, i + 1)
      : e.key === "ArrowLeft" ? Math.max(0, i - 1)
      : e.key === "ArrowDown" ? moveRow(i, 1)
      : e.key === "ArrowUp" ? moveRow(i, -1)
      : e.key === "Home" ? 0
      : e.key === "End" ? flatItems.length - 1
      : undefined
    if (next === undefined) return
    e.preventDefault()
    if (next < 0) searchEl.current?.focus()
    else focusCell(next)
  }

  function syncSection() {
    const el = bodyRef.current
    if (!el || needle) return
    let activeSec = sections[0]?.id
    for (const s of sections) {
      const node = el.querySelector<HTMLElement>(`[data-section="${s.id}"]`)
      if (node && node.offsetTop <= el.scrollTop + 8) activeSec = s.id
    }
    if (activeSec) setGroupId(activeSec)
  }

  function scrollToGroup(id: string) {
    setTerm("")
    setGroupId(id)
    requestAnimationFrame(() => {
      const el = bodyRef.current
      const node = el?.querySelector<HTMLElement>(`[data-section="${id}"]`)
      if (el && node) el.scrollTop = node.offsetTop
    })
  }

  const tabBar = [...(recentLimit > 0 && recentList.length ? [{ id: "recent", label: "Recent", icon: ClockIcon }] : []), ...GROUPS]
  let seq = 0

  return (
    <div data-slot="emoji-picker" className={cn("flex w-[308px] max-w-full flex-col rounded-none bg-popover text-[14px] text-popover-foreground", className)} {...props}>
      <div className="px-[12px] pt-[10px] pb-[8px]">
        <label className="dr-line-field flex h-(--dr-ctl-h-sm) items-center gap-[8px] text-muted-foreground">
          <SearchIcon className="size-[13px] shrink-0" aria-hidden />
          <input
            ref={searchEl}
            type="search"
            value={term}
            placeholder={placeholder}
            aria-label={placeholder}
            aria-controls={gridId}
            onChange={(e) => {
              setTerm(e.target.value)
              setCursor(0)
              bodyRef.current?.scrollTo({ top: 0 })
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && flatItems.length) {
                e.preventDefault()
                focusCell(0)
              } else if (e.key === "Enter" && needle && flatItems[0]) {
                e.preventDefault()
                selectEmoji(flatItems[0])
              }
            }}
            className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-foreground outline-none placeholder:font-dr-mono placeholder:text-[10px] placeholder:tracking-[0.1em] placeholder:text-faint placeholder:uppercase [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
      </div>
      <div className="flex items-center gap-[2px] border-b-2 border-(--dr-rule) px-[10px] pb-[8px]" aria-label="Emoji categories">
        {tabBar.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-label={t.label}
            title={t.label}
            aria-current={!needle && groupId === t.id ? "true" : undefined}
            onClick={() => scrollToGroup(t.id)}
            className="grid size-(--dr-ctl-h-sm) cursor-pointer place-items-center rounded-none text-muted-foreground outline-none transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-[current=true]:bg-foreground aria-[current=true]:text-background [&_svg]:size-[13px]"
          >
            <t.icon aria-hidden />
          </button>
        ))}
      </div>
      <div ref={bodyRef} id={gridId} onScroll={syncSection} onKeyDown={handleGridKey} className="relative h-[232px] overflow-y-auto overscroll-contain px-[10px] pb-[10px]">
        {flatItems.length === 0 && <p className="dr-folio py-[32px] text-center text-muted-foreground">No stamp found</p>}
        {sections.map((sec) =>
          sec.items.length ? (
            <div key={sec.id} data-section={sec.id} role="group" aria-label={sec.label}>
              <div className="dr-label sticky top-0 z-10 bg-popover pt-[10px] pb-[4px] text-muted-foreground">{sec.label}</div>
              <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                {sec.items.map((item) => {
                  const idx = seq++
                  return (
                    <button
                      key={`${sec.id}-${item.emoji}`}
                      ref={(el) => {
                        cellRefs.current[idx] = el
                      }}
                      type="button"
                      tabIndex={idx === activeIdx ? 0 : -1}
                      aria-label={item.name}
                      onClick={() => selectEmoji(item)}
                      onFocus={() => setCursor(idx)}
                      onPointerEnter={() => setHovered(item)}
                      onPointerLeave={() => setHovered(null)}
                      className="grid aspect-square cursor-pointer place-items-center rounded-none text-[18px] leading-none outline-none transition-colors duration-(--dr-quick) hover:bg-surface-2 focus-visible:bg-(--dr-pink-soft) focus-visible:outline-2 focus-visible:outline-(--dr-ink-blue)"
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
      <div className="dr-folio flex h-(--dr-ctl-h) items-center gap-[8px] border-t-2 border-(--dr-rule) bg-surface-2 px-[12px] text-muted-foreground">
        {currentItem ? (
          <>
            <span aria-hidden className="text-[18px] leading-none">{currentItem.emoji}</span>
            <span className="truncate text-foreground">{currentItem.name}</span>
          </>
        ) : (
          <span>Select a mark</span>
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
  /** Element that opens the picker. Defaults to a ghost icon button. */
  trigger?: React.ReactElement
  closeOnSelect?: boolean
  contentProps?: Omit<React.ComponentProps<typeof EmojiPickerContent>, "onSelect">
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? innerOpen
  const searchEl = React.useRef<HTMLInputElement>(null)

  return (
    <PopoverPrimitive.Root
      open={isOpen}
      onOpenChange={(next) => {
        setInnerOpen(next)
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
            initialFocus={searchEl}
            className="dr-overlay origin-(--transform-origin) overflow-hidden rounded-none outline-none transition-[opacity,scale] duration-(--dr-quick) ease-dr data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <PopoverPrimitive.Title className="sr-only">Emoji picker</PopoverPrimitive.Title>
            <EmojiPickerContent
              {...contentProps}
              inputRef={searchEl}
              onSelect={(item) => {
                onSelect?.(item)
                if (closeOnSelect) {
                  setInnerOpen(false)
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
