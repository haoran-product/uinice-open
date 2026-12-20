"use client"

/**
 * ChatList · Linen Echo
 * #FAFAFA studio thread directory with a 36px 10px-radius search bar, date-grouped sections,
 * and 34px 8px-radius thread rows highlighting via 4.3% wash fill (zero left vertical bars).
 */

import * as React from "react"
import { MessageSquareIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

type ChatListCtxValue = {
  query: string
  setQuery: (q: string) => void
}

const ChatListCtx = React.createContext<ChatListCtxValue>({ query: "", setQuery: () => {} })

function ChatList({
  className,
  query: controlled,
  defaultQuery = "",
  onQueryChange,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  query?: string
  defaultQuery?: string
  onQueryChange?: (q: string) => void
}) {
  const [internal, setInternal] = React.useState(defaultQuery)
  const query = controlled ?? internal
  const setQuery = React.useCallback(
    (next: string) => {
      if (controlled === undefined) setInternal(next)
      onQueryChange?.(next)
    },
    [controlled, onQueryChange]
  )

  return (
    <ChatListCtx.Provider value={{ query, setQuery }}>
      <div
        data-slot="chat-list"
        className={cn("flex flex-col gap-[12px] font-le-sans", className)}
        {...props}
      >
        {children}
      </div>
    </ChatListCtx.Provider>
  )
}

function ChatListSearch({
  className,
  placeholder = "Search guide sessions...",
  ...props
}: React.ComponentProps<"input">) {
  const { query, setQuery } = React.useContext(ChatListCtx)
  return (
    <div
      data-slot="chat-list-search"
      className="le-focus flex h-[36px] items-center gap-[8px] rounded-[10px] border border-(--le-edge) bg-card px-[10px]"
    >
      <SearchIcon className="size-[14px] shrink-0 text-(--le-muted)" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full min-w-0 bg-transparent text-[13px] leading-[20px] text-foreground placeholder:text-(--le-faint) focus:outline-none",
          className
        )}
        {...props}
      />
    </div>
  )
}

function ChatListGroup({
  className,
  label,
  children,
  ...props
}: React.ComponentProps<"div"> & { label?: React.ReactNode }) {
  return (
    <div data-slot="chat-list-group" className={cn("flex flex-col gap-[2px]", className)} {...props}>
      {label && (
        <div className="px-[10px] py-[4px] text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-faint)">
          {label}
        </div>
      )}
      {children}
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
}: Omit<React.ComponentProps<"div">, "title" | "onSelect"> & {
  title: React.ReactNode
  meta?: React.ReactNode
  icon?: React.ReactNode
  active?: boolean
  onSelect?: () => void
  onRename?: (nextTitle: string) => void
  onDelete?: () => void
}) {
  return (
    <div
      data-slot="chat-list-item"
      data-active={active || undefined}
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect?.()
        }
      }}
      className={cn(
        "le-focus group/cli flex min-h-[36px] cursor-pointer items-center gap-[8px] rounded-[8px] px-[10px] py-[6px] transition-colors duration-[75ms] select-none hover:bg-(--le-wash)",
        active ? "bg-(--le-wash) text-foreground" : "text-(--le-muted)",
        className
      )}
      {...props}
    >
      <span className="shrink-0 text-(--le-faint) group-hover/cli:text-foreground">
        {icon ?? <MessageSquareIcon className="size-[15px]" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] leading-[18px] font-medium text-foreground">{title}</div>
        {meta && (
          <div className="le-figure truncate font-le-mono text-[11px] leading-[15px] text-(--le-faint)">
            {meta}
          </div>
        )}
      </div>
      {(onRename || onDelete) && (
        <div className="flex shrink-0 items-center gap-[2px] opacity-0 transition-opacity duration-[75ms] group-hover/cli:opacity-100">
          {onRename && (
            <button
              type="button"
              aria-label="Rename session"
              onClick={(e) => {
                e.stopPropagation()
                onRename(typeof title === "string" ? title : "Untitled")
              }}
              className="inline-flex size-[24px] cursor-pointer items-center justify-center rounded-[6px] text-(--le-muted) hover:bg-(--le-wash-strong) hover:text-foreground"
            >
              <PencilIcon className="size-[12px]" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              aria-label="Delete session"
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              className="inline-flex size-[24px] cursor-pointer items-center justify-center rounded-[6px] text-(--le-muted) hover:bg-(--le-bad-tint) hover:text-(--le-bad)"
            >
              <Trash2Icon className="size-[12px]" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function ChatListEmpty({
  className,
  children = "No guide sessions found.",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-list-empty"
      className={cn("px-[12px] py-[24px] text-center text-[13px] text-(--le-muted)", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function groupChatsByDate<T extends { updatedAt?: Date | string | number; date?: Date | string | number }>(
  items: T[]
): Array<{ label: string; items: T[] }> {
  const now = Date.now()
  const day = 86_400_000
  const buckets: Record<string, T[]> = { Today: [], "Past 7 days": [], Earlier: [] }

  for (const item of items) {
    const raw = item.updatedAt ?? item.date
    const ts = raw ? new Date(raw).getTime() : now
    const diff = now - ts
    if (diff < day) buckets["Today"].push(item)
    else if (diff < 7 * day) buckets["Past 7 days"].push(item)
    else buckets["Earlier"].push(item)
  }

  return Object.entries(buckets)
    .filter(([, arr]) => arr.length > 0)
    .map(([label, arr]) => ({ label, items: arr }))
}

export {
  ChatList,
  ChatListSearch,
  ChatListGroup,
  ChatListItem,
  ChatListEmpty,
  groupChatsByDate,
}
