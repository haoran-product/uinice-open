"use client"

import * as React from "react"
import { EllipsisIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/cerulean/dropdown-menu"
import { cn } from "@/lib/utils"

/**
 * ChatList · Cerulean Air
 * Measured directly from Cerulean Air's 260px Recent Analysis rail: 40px borderless sunken sky-mist search pill (--ca-sunken),
 * 10px Micro group headings ("Recent"), and 40px 14px-rounded thread rows (.ca-active-row with a 6px cerulean dot
 * when active and a subtle pill timestamp).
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
          "flex w-full min-w-0 flex-col gap-[12px] text-[13px] [&:has([data-slot=chat-list-item])_[data-slot=chat-list-empty]]:hidden",
          className
        )}
        {...props}
      />
    </ChatListContext.Provider>
  )
}

function ChatListSearch({ className, placeholder = "Search analyses", ...props }: React.ComponentProps<"input">) {
  const { query, setQuery } = React.useContext(ChatListContext)
  return (
    <label
      data-slot="chat-list-search"
      className={cn(
        "flex h-[40px] items-center gap-[8px] rounded-full bg-(--ca-sunken) px-[14px] text-(--ca-muted-2) transition-colors duration-200 ease-ca has-[input:focus-visible]:bg-card has-[input:focus-visible]:outline-[1.5px] has-[input:focus-visible]:outline-offset-[2px] has-[input:focus-visible]:outline-ring",
        className
      )}
    >
      <SearchIcon aria-hidden strokeWidth={1.35} className="size-[15px] shrink-0" />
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
        className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-foreground outline-none placeholder:text-(--ca-muted-2) [&::-webkit-search-cancel-button]:hidden"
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
      className={cn("grid grid-cols-[minmax(0,1fr)] gap-[4px] [&:not(:has([data-slot=chat-list-item]))]:hidden", className)}
      {...props}
    >
      <div id={id} data-slot="chat-list-group-label" className="ca-micro px-[12px] pt-[6px] pb-[2px] uppercase">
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
        "group/chat-item relative flex h-[40px] items-center rounded-[14px] transition-colors duration-150 ease-ca hover:bg-(--ca-sunken)",
        active && "ca-active-row hover:bg-(--ca-tint-hover)",
        "data-menu-open:bg-(--ca-sunken)",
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
          className="mx-[6px] h-[28px] min-w-0 flex-1 rounded-full border border-ring bg-card px-[10px] text-[13px] text-foreground outline-none"
        />
      ) : (
        <button
          ref={rowRef}
          type="button"
          data-slot="chat-list-item-button"
          aria-current={active ? "page" : undefined}
          onClick={onSelect}
          className={cn(
            "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-[9px] rounded-[14px] px-[12px] text-left text-[13px] font-normal outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.35]",
            active ? "text-(--ca-tint-ink) [&_svg]:text-(--ca-tint-ink)" : "text-foreground [&_svg]:text-muted-foreground",
            hasMenu && "pr-[36px]"
          )}
        >
          {active && !icon && <span aria-hidden className="size-[6px] shrink-0 rounded-full bg-(--ca-cerulean)" />}
          {icon}
          <span className="min-w-0 flex-1 truncate">{title}</span>
          {meta != null && (
            <span
              className={cn(
                "shrink-0 rounded-full bg-card/75 px-[7px] py-[1px] text-[10px] text-(--ca-muted-2) tabular-nums",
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
            className="ca-tile-btn absolute right-[5px] size-[28px] cursor-pointer text-(--ca-muted-2) opacity-0 outline-none transition-[opacity,background-color] group-focus-within/chat-item:opacity-100 group-hover/chat-item:opacity-100 focus-visible:opacity-100 focus-visible:outline-[1.5px] focus-visible:outline-ring data-popup-open:bg-card data-popup-open:text-foreground data-popup-open:opacity-100 pointer-coarse:opacity-100 [&_svg]:size-[14px]"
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

function ChatListEmpty({ className, children = "No analyses found", ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="chat-list-empty" className={cn("ca-sunken-row px-[14px] py-[22px] text-center text-[12px] text-(--ca-muted-2)", className)} {...props}>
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
