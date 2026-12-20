"use client"

import * as React from "react"
import { EllipsisIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/riso/dropdown-menu"
import { cn } from "@/lib/utils"

/**
 * ChatList · Riso Press
 * Conversation history set as a contents page: each date group opens on a 9px mono label over a 2px ink rule,
 * rows are 34px ledger lines split by 1px hairlines, the open chat highlights in soft carmine fill with bold drum-1 type; meta is a
 * 10px mono folio. Search is a form line (2px under-rule). Hover / focus shows a ⋯ menu: Rename (Enter saves, Esc
 * cancels) and Delete. ChatListSearch filters by title; groups with no match hide themselves.
 * groupChatsByDate() buckets your chats into Today / Yesterday / Previous 7 days / Previous 30 days / Older.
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
          "grid w-full min-w-0 content-start gap-[18px] font-dr-sans text-[14px] [&:has([data-slot=chat-list-item])_[data-slot=chat-list-empty]]:hidden",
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
        "dr-line-field flex h-(--dr-ctl-h-sm) items-center gap-[8px] text-muted-foreground",
        className
      )}
    >
      <SearchIcon aria-hidden strokeWidth={2.5} className="size-[14px] flex-none" />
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
        className="h-full min-w-0 flex-1 bg-transparent font-dr-mono text-[11px] font-bold tracking-[0.18em] text-foreground uppercase outline-none placeholder:text-faint [&::-webkit-search-cancel-button]:hidden"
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
      className={cn("grid grid-cols-[minmax(0,1fr)] [&:not(:has([data-slot=chat-list-item]))]:hidden", className)}
      {...props}
    >
      <div id={id} data-slot="chat-list-group-label" className="dr-label border-b-2 border-(--dr-rule) pb-[4px] text-(--dr-ink-blue)">
        {label}
      </div>
      <ul aria-labelledby={id} className="grid grid-cols-[minmax(0,1fr)] divide-y divide-foreground/40">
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
    // after the menu has closed and returned focus to its trigger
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
        "group/chat-item relative flex h-(--dr-row-h) items-center hover:bg-surface-2",
        "data-active:bg-(--dr-pink-soft) data-menu-open:bg-surface-2",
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
          className="dr-line-field mx-[10px] h-[23px] min-w-0 flex-1 text-[14px] text-foreground"
        />
      ) : (
        <button
          ref={rowRef}
          type="button"
          data-slot="chat-list-item-button"
          aria-current={active ? "page" : undefined}
          onClick={onSelect}
          className={cn(
            "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-[10px] pr-[6px] pl-[12px] text-left outline-none focus-visible:shadow-[inset_0_-2px_0_0_var(--primary)] [&_svg]:size-[14px] [&_svg]:flex-none",
            active ? "font-bold text-(--dr-brand-text) [&_svg]:text-primary" : "[&_svg]:text-muted-foreground",
            hasMenu && "pr-[34px]"
          )}
        >
          {icon}
          <span className="min-w-0 flex-1 truncate">{title}</span>
          {meta != null && (
            <span
              className={cn(
                "dr-folio flex-none tabular-nums",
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
            className="absolute right-[2px] grid size-[30px] cursor-pointer place-items-center invisible outline-none group-focus-within/chat-item:visible group-hover/chat-item:visible hover:text-primary focus-visible:visible focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--dr-ink-blue) data-popup-open:visible data-popup-open:bg-foreground data-popup-open:text-background pointer-coarse:visible [&_svg]:size-[14px]"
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

/** Shown only when no row matches (or the list is empty). */
function ChatListEmpty({ className, children = "No chats found", ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="chat-list-empty" className={cn("dr-folio border-y border-dashed border-foreground/40 py-[18px] text-center", className)} {...props}>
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
    const key = t >= start ? "today" : t >= start - day ? "yesterday" : t >= start - 7 * day ? "week" : t >= start - 30 * day ? "month" : "older"
    buckets[key].push(c)
  }
  return order.filter((k) => buckets[k].length).map((k) => ({ label: labels[k], items: buckets[k] }))
}

export { ChatList, ChatListSearch, ChatListGroup, ChatListItem, ChatListEmpty, groupChatsByDate }
