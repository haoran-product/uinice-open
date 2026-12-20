"use client"

import * as React from "react"
import { EllipsisIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/cyanotype/dropdown-menu"
import { cn } from "@/lib/utils"

/**
 * ChatList · Cyanotype Plan
 * Blueprint conversation index: 36px search field (.hb-field),  10px mono group headers (.hb-coord),
 * 38px rows with full-perimeter .hb-selected active locking (zero left vertical bar), inline rename field,
 * and .hb-overlay row action menu.
 *   <ChatList><ChatListSearch /><ChatListGroup label="Today"><ChatListItem title="…" active /></ChatListGroup></ChatList>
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
        aria-label={props["aria-label"] ?? "Chat history"}
        className={cn(
          "flex w-full min-w-0 flex-col gap-(--hb-gap-node) font-hb-sans text-[13px] [&:has([data-slot=chat-list-item])_[data-slot=chat-list-empty]]:hidden",
          className
        )}
        {...props}
      />
    </ChatListContext.Provider>
  )
}

function ChatListSearch({ className, placeholder = "Search chats", ...props }: React.ComponentProps<"input">) {
  const { query, setQuery } = React.useContext(ChatListContext)
  return (
    <label
      data-slot="chat-list-search"
      className={cn(
        "hb-field flex h-(--hb-h-ind) items-center gap-(--hb-gap-item) px-(--hb-pad-btn) text-(--hb-ink-dim)",
        className
      )}
    >
      <SearchIcon aria-hidden className="size-[14px] shrink-0 stroke-[1.5]" />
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
        className="h-full min-w-0 flex-1 bg-transparent font-hb-sans text-[13px] text-foreground outline-none placeholder:font-hb-mono placeholder:text-[11px] placeholder:tracking-[0.04em] placeholder:text-(--hb-ink-dim) [&::-webkit-search-cancel-button]:hidden"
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
      className={cn("grid grid-cols-[minmax(0,1fr)] gap-(--hb-gap-tight) [&:not(:has([data-slot=chat-list-item]))]:hidden", className)}
      {...props}
    >
      <div id={id} data-slot="chat-list-group-label" className="hb-coord hb-rule px-(--hb-gap-item) pb-[4px] text-(--hb-ink-dim)">
        {label}
      </div>
      <ul aria-labelledby={id} className="grid grid-cols-[minmax(0,1fr)] gap-[4px]">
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
        "group/chat-item relative flex h-[38px] items-center rounded-(--hb-r-ctl) border border-transparent transition-[background-color,border-color] duration-140 hover:border-(--hb-hair) hover:bg-(--hb-well)/75",
        "data-active:hb-selected data-active:border-primary data-menu-open:border-(--hb-rule) data-menu-open:bg-(--hb-well)",
        className
      )}
      {...props}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          aria-label="Chat title"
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
          className="hb-field mx-[4px] h-[28px] min-w-0 flex-1 px-[8px] text-[13px] text-foreground outline-none"
        />
      ) : (
        <button
          ref={rowRef}
          type="button"
          data-slot="chat-list-item-button"
          aria-current={active ? "page" : undefined}
          onClick={onSelect}
          className={cn(
            "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-[8px] rounded-(--hb-r-ctl) px-[10px] text-left text-[13px] outline-none focus-visible:outline-[1.5px] focus-visible:outline-primary [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
            active ? "font-semibold text-(--hb-select-ink) [&_svg]:text-(--hb-brand)" : "text-foreground",
            hasMenu && "pr-[32px]"
          )}
        >
          {icon}
          <span className="min-w-0 flex-1 truncate">{title}</span>
          {meta != null && (
            <span
              className={cn(
                "shrink-0 font-hb-mono text-[10px] text-(--hb-ink-dim) tabular-nums",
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
            className="absolute right-[4px] grid size-[26px] cursor-pointer place-items-center rounded-(--hb-r-ctl) text-muted-foreground opacity-0 outline-none transition-[opacity,background-color] group-focus-within/chat-item:opacity-100 group-hover/chat-item:opacity-100 hover:bg-(--hb-well-deep) hover:text-foreground focus-visible:opacity-100 focus-visible:outline-[1.5px] focus-visible:outline-primary data-popup-open:bg-(--hb-well-deep) data-popup-open:text-foreground data-popup-open:opacity-100 pointer-coarse:opacity-100 [&_svg]:size-[14px]"
          >
            <EllipsisIcon aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[148px]">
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

function ChatListEmpty({ className, children = "No chats found", ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="chat-list-empty"
      className={cn("hb-zone px-[12px] py-[20px] text-center font-hb-mono text-[11px] text-(--hb-ink-dim)", className)}
      {...props}
    >
      {children}
    </p>
  )
}

type DatedChat = { date: Date | string | number }

const defaultLabels = {
  today: "Today",
  yesterday: "Yesterday",
  week: "Previous 7 days",
  month: "Previous 30 days",
  older: "Older",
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
