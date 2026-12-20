"use client"

import * as React from "react"
import { EllipsisIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/helios/dropdown-menu"
import { cn } from "@/lib/utils"

/**
 * ChatList · Helios HUD
 * Narrow comms channel index: 34px (--hh-ctl) console filter field, `// BUCKET` mono group headers,
 * 34px hairline-separated channel rows locking to .hh-selected (amber wash + full 1.5px gold frame) when active, and tabular timestamps.
 * Usage: <ChatList><ChatListSearch /><ChatListGroup label="ACTIVE"><ChatListItem title="NODE-04" active /></ChatListGroup></ChatList>
 */
type ChatListContextValue = { query: string; setQuery: (q: string) => void }

const ChatListContext = React.createContext<ChatListContextValue>({ query: "", setQuery: () => {} })

function ChatList({
  className,
  query: queryProp,
  defaultQuery = "",
  onQueryChange,
  ...props
}: React.ComponentProps<"nav"> & {
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
}) {
  const [inner, setInner] = React.useState(defaultQuery)
  const query = queryProp ?? inner
  const setQuery = React.useCallback(
    (q: string) => {
      if (queryProp === undefined) setInner(q)
      onQueryChange?.(q)
    },
    [queryProp, onQueryChange]
  )
  const ctx = React.useMemo(() => ({ query, setQuery }), [query, setQuery])

  return (
    <ChatListContext.Provider value={ctx}>
      <nav
        data-slot="chat-list"
        aria-label={props["aria-label"] ?? "Dispatch history"}
        className={cn(
          "flex w-full min-w-0 flex-col gap-(--hh-gap-chip) font-hh-mono text-hh-ctl [&:has([data-slot=chat-list-item])_[data-slot=chat-list-empty]]:hidden",
          className
        )}
        {...props}
      />
    </ChatListContext.Provider>
  )
}

function ChatListSearch({ className, placeholder = "FILTER CHANNELS...", ...props }: React.ComponentProps<"input">) {
  const { query, setQuery } = React.useContext(ChatListContext)
  return (
    <label
      data-slot="chat-list-search"
      className={cn(
        "hh-field flex h-(--hh-ctl) items-center gap-(--hh-gap-led) border-(length:--hh-frame) border-input bg-card px-(--hh-pad-chip) text-faint",
        className
      )}
    >
      <SearchIcon aria-hidden className="size-3.5 shrink-0 text-(--hh-brand-text)" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && query) {
            e.preventDefault()
            setQuery("")
          }
        }}
        placeholder={placeholder}
        aria-label={props["aria-label"] ?? placeholder}
        className="h-full min-w-0 flex-1 bg-transparent font-hh-mono text-hh-ctl text-foreground outline-none placeholder:font-hh-mono placeholder:text-hh-label placeholder:tracking-[0.06em] placeholder:uppercase placeholder:text-faint [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
    </label>
  )
}

function ChatListGroup({
  className,
  label,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { label: React.ReactNode }) {
  const id = React.useId()
  return (
    <div
      data-slot="chat-list-group"
      className={cn("grid grid-cols-[minmax(0,1fr)] gap-(--hh-gap-led) [&:not(:has([data-slot=chat-list-item]))]:hidden", className)}
      {...props}
    >
      <div
        id={id}
        data-slot="chat-list-group-label"
        className="border-b-(length:--hh-hair) border-border px-(--hh-gap-led) pb-1 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:text-primary before:content-['//']"
      >
        {label}
      </div>
      <ul aria-labelledby={id} className="grid grid-cols-[minmax(0,1fr)] divide-y divide-border/70">
        {children}
      </ul>
    </div>
  )
}

function ChatListItem({
  className,
  title,
  meta,
  icon,
  active = false,
  onSelect,
  onRename,
  onDelete,
  ...props
}: Omit<React.ComponentProps<"li">, "title" | "onSelect"> & {
  title: string
  meta?: React.ReactNode
  icon?: React.ReactNode
  active?: boolean
  onSelect?: () => void
  onRename?: (title: string) => void
  onDelete?: () => void
}) {
  const { query } = React.useContext(ChatListContext)
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(title)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const rowRef = React.useRef<HTMLButtonElement>(null)
  const hasMenu = !!onRename || !!onDelete

  React.useEffect(() => {
    if (!editing) return
    const t = setTimeout(() => {
      inputRef.current?.focus()
      inputRef.current?.select()
    }, 0)
    return () => clearTimeout(t)
  }, [editing])

  const q = query.trim().toLowerCase()
  if (q && !title.toLowerCase().includes(q)) return null

  const commit = () => {
    const next = draft.trim()
    setEditing(false)
    if (next && next !== title) onRename?.(next)
    requestAnimationFrame(() => rowRef.current?.focus())
  }
  const cancel = () => {
    setDraft(title)
    setEditing(false)
    requestAnimationFrame(() => rowRef.current?.focus())
  }

  return (
    <li
      data-slot="chat-list-item"
      data-active={active || undefined}
      data-editing={editing || undefined}
      data-menu-open={menuOpen || undefined}
      className={cn(
        "group/chat-item relative flex h-(--hh-ctl) items-center rounded-none transition-colors duration-(--hh-quick) ease-hh hover:bg-surface-2",
        "data-active:hh-selected data-menu-open:bg-surface-2",
        className
      )}
      {...props}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          aria-label="Channel title"
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault()
              commit()
            } else if (e.key === "Escape") {
              e.preventDefault()
              cancel()
            }
          }}
          className="hh-field mx-1 h-(--hh-ctl-sm) min-w-0 flex-1 px-(--hh-gap-led) font-hh-mono text-hh-ctl outline-none"
        />
      ) : (
        <button
          ref={rowRef}
          type="button"
          data-slot="chat-list-item-button"
          aria-current={active ? "page" : undefined}
          onClick={onSelect}
          className={cn(
            "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-(--hh-gap-led) px-(--hh-pad-chip) text-left font-hh-mono text-hh-ctl tracking-[0.04em] uppercase outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary [&_svg]:size-3.5 [&_svg]:shrink-0",
            active ? "font-bold text-soft-foreground [&_svg]:text-brand" : "text-foreground [&_svg]:text-muted-foreground",
            hasMenu && "pr-[34px]"
          )}
        >
          {icon}
          <span className="min-w-0 flex-1 truncate">{title}</span>
          {meta != null && (
            <span
              className={cn(
                "shrink-0 font-hh-mono text-hh-micro text-faint tabular-nums",
                hasMenu && "group-focus-within/chat-item:hidden group-hover/chat-item:hidden group-data-menu-open/chat-item:hidden"
              )}
            >
              {meta}
            </span>
          )}
        </button>
      )}
      {hasMenu && !editing && (
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger
            data-slot="chat-list-item-actions"
            aria-label={`More actions for ${title}`}
            className="absolute right-1 grid size-(--hh-ctl-sm) cursor-pointer place-items-center rounded-none border-(length:--hh-hair) border-transparent text-muted-foreground opacity-0 outline-none transition-opacity group-focus-within/chat-item:opacity-100 group-hover/chat-item:opacity-100 hover:border-border hover:bg-card hover:text-foreground focus-visible:opacity-100 focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary data-popup-open:opacity-100 pointer-coarse:opacity-100 [&_svg]:size-3.5"
          >
            <EllipsisIcon aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[156px]">
            {onRename && (
              <DropdownMenuItem
                onClick={() => {
                  setDraft(title)
                  setEditing(true)
                }}
              >
                <PencilIcon />
                Rename
              </DropdownMenuItem>
            )}
            {onRename && onDelete && <DropdownMenuSeparator />}
            {onDelete && (
              <DropdownMenuItem variant="destructive" onClick={onDelete}>
                <Trash2Icon />
                Delete
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </li>
  )
}

function ChatListEmpty({ className, children = "NO CHANNELS FOUND", ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="chat-list-empty"
      className={cn("px-(--hh-pad-chip) py-(--hh-pad-tile) text-center font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-faint", className)}
      {...props}
    >
      {children}
    </p>
  )
}

type DatedChat = { date: Date | string | number }

const defaultLabels = {
  today: "TODAY",
  yesterday: "YESTERDAY",
  week: "PREVIOUS 7 DAYS",
  month: "PREVIOUS 30 DAYS",
  older: "ARCHIVE",
}

function groupChatsByDate<T extends DatedChat>(
  chats: T[],
  { now = new Date(), labels = defaultLabels }: { now?: Date; labels?: typeof defaultLabels } = {}
): { label: string; items: T[] }[] {
  const day = 86_400_000
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const order = ["today", "yesterday", "week", "month", "older"] as const
  const buckets: Record<(typeof order)[number], T[]> = { today: [], yesterday: [], week: [], month: [], older: [] }
  const sorted = [...chats].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  for (const c of sorted) {
    const t = new Date(c.date).getTime()
    const key = t >= start ? "today" : t >= start - day ? "yesterday" : t >= start - 7 * day ? "week" : t >= start - 30 * day ? "month" : "older"
    buckets[key].push(c)
  }
  return order.filter((k) => buckets[k].length).map((k) => ({ label: labels[k], items: buckets[k] }))
}

export { ChatList, ChatListSearch, ChatListGroup, ChatListItem, ChatListEmpty, groupChatsByDate }
