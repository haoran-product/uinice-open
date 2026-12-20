"use client"

import * as React from "react"
import { EllipsisIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/terracotta/dropdown-menu"
import { cn } from "@/lib/utils"

/**
 * ChatList · Terracotta Linen
 * Measured warm-linen Recents history rail: 32px 8px-radius rows with warm terracotta-wash selection framed
 * by a full 0.5px hairline, a 32px 0.5px-hairline search box, inline rename, and date-bucket helpers.
 *   <ChatList>
 *     <ChatListSearch />
 *     {groupChatsByDate(chats).map((g) => (
 *       <ChatListGroup key={g.label} label={g.label}>
 *         {g.items.map((c) => <ChatListItem key={c.id} title={c.title} active={c.id === activeId}
 *           onSelect={() => open(c.id)} onRename={(t) => rename(c.id, t)} onDelete={() => remove(c.id)} />)}
 *       </ChatListGroup>
 *     ))}
 *     <ChatListEmpty />
 *   </ChatList>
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
          "flex w-full min-w-0 flex-col gap-(--tl-pad-card) text-(length:--tl-text-body) leading-(--tl-leading) [&:has([data-slot=chat-list-item])_[data-slot=chat-list-empty]]:hidden",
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
        "flex h-(--tl-h-md) items-center gap-(--tl-gap-sm) rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card px-(--tl-pad-ctrl) text-(--tl-ink-3) transition-[border-color,outline-color] duration-(--tl-quick) has-[input:focus-visible]:border-(--tl-hair-strong) has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-(--tl-focus)",
        className
      )}
    >
      <SearchIcon aria-hidden className="size-[15px] shrink-0 stroke-[1.5]" />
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
        className="h-full min-w-0 flex-1 bg-transparent text-(length:--tl-text-sm) leading-(--tl-leading) text-foreground outline-none placeholder:text-(--tl-ink-3) [&::-webkit-search-cancel-button]:hidden"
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
      <div id={id} data-slot="chat-list-group-label" className="px-(--tl-px-sm) pb-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-3)">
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
  /** Plain text: shown, searched and edited. */
  title: string
  /** Right-hand hint (time, count). Hidden while the actions show. */
  meta?: React.ReactNode
  icon?: React.ReactNode
  active?: boolean
  onSelect?: () => void
  /** Adds "Rename" to the menu; called with the trimmed new title. */
  onRename?: (title: string) => void
  /** Adds "Delete" to the menu. Confirm in a Dialog first if the chat can't be restored. */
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
        "group/chat-item relative flex h-(--tl-h-md) items-center rounded-(--tl-r-ctrl) transition-colors duration-(--tl-quick) hover:bg-(--tl-stone)/70",
        "data-active:bg-(--tl-wash) data-active:shadow-[inset_0_0_0_0.5px_var(--tl-wash-line)] data-menu-open:bg-(--tl-stone)/70",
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
          className="tl-focus mx-[4px] h-[26px] min-w-0 flex-1 rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-(--tl-hair-strong) bg-card px-(--tl-px-sm) text-(length:--tl-text-sm) leading-(--tl-leading) text-foreground outline-none"
        />
      ) : (
        <button
          ref={rowRef}
          type="button"
          data-slot="chat-list-item-button"
          aria-current={active ? "page" : undefined}
          onClick={onSelect}
          className={cn(
            "tl-focus flex h-full min-w-0 flex-1 cursor-pointer items-center gap-(--tl-gap-sm) rounded-(--tl-r-ctrl) px-(--tl-px-sm) text-left text-(length:--tl-text-sm) leading-(--tl-leading) outline-none [&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
            active
              ? "font-medium text-(--tl-wash-ink) [&_svg]:text-primary"
              : "text-(--tl-ink-2) hover:text-foreground [&_svg]:text-(--tl-ink-3)",
            hasMenu && "pr-[30px]"
          )}
        >
          {icon}
          <span className="min-w-0 flex-1 truncate">{title}</span>
          {meta != null && (
            <span
              className={cn(
                "shrink-0 font-tl-mono text-(length:--tl-text-xs) text-(--tl-ink-3) tabular-nums",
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
            className="tl-focus absolute right-[4px] grid size-[24px] cursor-pointer place-items-center rounded-(--tl-r-tag) text-(--tl-ink-3) opacity-0 outline-none transition-[opacity,background-color] duration-(--tl-quick) group-focus-within/chat-item:opacity-100 group-hover/chat-item:opacity-100 hover:bg-(--tl-stone) hover:text-foreground focus-visible:opacity-100 data-popup-open:bg-(--tl-stone) data-popup-open:text-foreground data-popup-open:opacity-100 pointer-coarse:opacity-100 [&_svg]:size-[14px] [&_svg]:stroke-[1.5]"
          >
            <EllipsisIcon aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[144px]">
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

/** Shown only when no row matches (or the list is empty). */
function ChatListEmpty({ className, children = "No chats found", ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="chat-list-empty"
      className={cn("px-(--tl-px-sm) py-[24px] text-center text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)", className)}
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

/** Buckets chats (newest first) by calendar day relative to `now`. Empty buckets are left out. */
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
    const key =
      t >= start
        ? "today"
        : t >= start - day
          ? "yesterday"
          : t >= start - 7 * day
            ? "week"
            : t >= start - 30 * day
              ? "month"
              : "older"
    buckets[key].push(c)
  }
  return order.filter((k) => buckets[k].length).map((k) => ({ label: labels[k], items: buckets[k] }))
}

export { ChatList, ChatListSearch, ChatListGroup, ChatListItem, ChatListEmpty, groupChatsByDate }
