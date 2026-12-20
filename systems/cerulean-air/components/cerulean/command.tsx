"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Command · Cerulean Air
 * 28px .ca-float command palette with Elevation/Float shadow, a 42px full-pill sunken search capsule (--ca-sunken),
 * 10px Micro section labels, pill-framed shortcut chips, and 40px 14px-rounded rows washed in --ca-tint on selection.
 */

type CommandContextValue = {
  search: string
  setSearch: (value: string) => void
  filter: (text: string, search: string) => boolean
  shouldFilter: boolean
  activeId: string | null
  setActiveId: (id: string | null) => void
  listId: string
  listRef: React.RefObject<HTMLDivElement | null>
  visibleCount: number
  move: (delta: number | "first" | "last") => void
  runActive: () => void
}

const CommandContext = React.createContext<CommandContextValue | null>(null)

function useCommand() {
  const ctx = React.useContext(CommandContext)
  if (!ctx) throw new Error("Command parts must be used inside <Command>.")
  return ctx
}

function defaultFilter(text: string, search: string) {
  const hay = text.toLowerCase()
  return search
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word))
}

const ITEM_SELECTOR = '[data-slot="command-item"]:not([hidden]):not([data-disabled])'

function Command({
  className,
  search: searchProp,
  defaultSearch = "",
  onSearchChange,
  filter = defaultFilter,
  shouldFilter = true,
  loop = true,
  children,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  search?: string
  defaultSearch?: string
  onSearchChange?: (value: string) => void
  filter?: (text: string, search: string) => boolean
  shouldFilter?: boolean
  loop?: boolean
}) {
  const [searchState, setSearchState] = React.useState(defaultSearch)
  const search = searchProp ?? searchState
  const setSearch = React.useCallback(
    (value: string) => {
      if (searchProp === undefined) setSearchState(value)
      onSearchChange?.(value)
    },
    [searchProp, onSearchChange]
  )
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const [visibleCount, setVisibleCount] = React.useState(0)
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const listId = React.useId()

  const getItems = React.useCallback(
    () => Array.from(listRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? []),
    []
  )

  const syncItems = React.useCallback(() => {
    const items = getItems()
    setVisibleCount(items.length)
    setActiveId((current) => (items.some((el) => el.id === current) ? current : items[0]?.id ?? null))
  }, [getItems])

  React.useLayoutEffect(() => {
    queueMicrotask(syncItems)
  })

  React.useLayoutEffect(() => {
    queueMicrotask(() => setActiveId(getItems()[0]?.id ?? null))
  }, [search, getItems])

  const move = React.useCallback(
    (delta: number | "first" | "last") => {
      const items = getItems()
      if (!items.length) return
      const current = items.findIndex((el) => el.id === activeId)
      let next: number
      if (delta === "first") next = 0
      else if (delta === "last") next = items.length - 1
      else {
        next = current + delta
        if (loop) next = (next + items.length) % items.length
        else next = Math.max(0, Math.min(items.length - 1, next))
      }
      const el = items[next]
      setActiveId(el.id)
      el.scrollIntoView({ block: "nearest" })
    },
    [activeId, getItems, loop]
  )

  const runActive = React.useCallback(() => {
    if (!activeId) return
    listRef.current?.querySelector<HTMLElement>(`[id="${CSS.escape(activeId)}"]`)?.click()
  }, [activeId])

  const value = React.useMemo<CommandContextValue>(
    () => ({ search, setSearch, filter, shouldFilter, activeId, setActiveId, listId, listRef, visibleCount, move, runActive }),
    [search, setSearch, filter, shouldFilter, activeId, listId, visibleCount, move, runActive]
  )

  return (
    <CommandContext.Provider value={value}>
      <div
        data-slot="command"
        className={cn(
          "ca-float flex w-full flex-col overflow-hidden rounded-[28px] p-[12px] text-[13px]",
          className
        )}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.defaultPrevented || event.nativeEvent.isComposing) return
          if (event.key === "ArrowDown" || (event.ctrlKey && event.key === "n")) {
            event.preventDefault()
            move(1)
          } else if (event.key === "ArrowUp" || (event.ctrlKey && event.key === "p")) {
            event.preventDefault()
            move(-1)
          } else if (event.key === "Home" && event.target instanceof HTMLElement && event.target.tagName !== "INPUT") {
            event.preventDefault()
            move("first")
          } else if (event.key === "End" && event.target instanceof HTMLElement && event.target.tagName !== "INPUT") {
            event.preventDefault()
            move("last")
          } else if (event.key === "Enter") {
            event.preventDefault()
            runActive()
          }
        }}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  )
}

function CommandInput({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { search, setSearch, listId, activeId } = useCommand()
  return (
    <div
      data-slot="command-input-wrapper"
      className="mb-[8px] flex h-[44px] items-center gap-[10px] rounded-full bg-(--ca-sunken) px-[16px] text-(--ca-muted-2) focus-within:bg-card focus-within:outline-[1.5px] focus-within:outline-ring"
    >
      <Search className="size-[17px] shrink-0" strokeWidth={1.35} aria-hidden />
      <input
        data-slot="command-input"
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeId ?? undefined}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value={search}
        onChange={(event) => {
          onChange?.(event)
          setSearch(event.target.value)
        }}
        className={cn(
          "h-full w-full min-w-0 bg-transparent text-[14px] text-foreground outline-none placeholder:text-(--ca-muted-2) disabled:cursor-not-allowed disabled:opacity-45",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<"div">) {
  const { listId, listRef } = useCommand()
  return (
    <div
      ref={listRef}
      id={listId}
      role="listbox"
      data-slot="command-list"
      className={cn("max-h-[320px] scroll-py-[6px] overflow-x-hidden overflow-y-auto outline-none", className)}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  const { visibleCount } = useCommand()
  if (visibleCount > 0) return null
  return (
    <div
      data-slot="command-empty"
      role="presentation"
      className={cn("py-[28px] text-center text-[13px] text-muted-foreground", className)}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  heading,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { heading?: React.ReactNode }) {
  const headingId = React.useId()
  return (
    <div
      role="group"
      aria-labelledby={heading ? headingId : undefined}
      data-slot="command-group"
      className={cn(
        "overflow-hidden text-foreground [&:not(:has([data-slot=command-item]:not([hidden])))]:hidden",
        className
      )}
      {...props}
    >
      {heading ? (
        <div id={headingId} data-slot="command-group-heading" className="ca-micro px-[12px] pt-[10px] pb-[4px] uppercase">
          {heading}
        </div>
      ) : null}
      {children}
    </div>
  )
}

function CommandSeparator({ className, ...props }: React.ComponentProps<"div">) {
  const { search } = useCommand()
  if (search) return null
  return <div role="separator" data-slot="command-separator" className={cn("my-[8px] h-px bg-border/80", className)} {...props} />
}

function CommandItem({
  className,
  value,
  keywords,
  disabled = false,
  forceMount = false,
  onSelect,
  onClick,
  onPointerMove,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  value?: string
  keywords?: string[]
  disabled?: boolean
  forceMount?: boolean
  onSelect?: (value: string) => void
}) {
  const { search, filter, shouldFilter, activeId, setActiveId } = useCommand()
  const id = React.useId()
  const ref = React.useRef<HTMLDivElement>(null)
  const [text, setText] = React.useState(value ?? "")

  React.useLayoutEffect(() => {
    let next = value
    if (next === undefined && ref.current) {
      const clone = ref.current.cloneNode(true) as HTMLElement
      clone.querySelectorAll('[data-slot="command-shortcut"]').forEach((node) => node.remove())
      next = clone.textContent?.trim() ?? ""
    }
    next ??= ""
    setText((prev) => (prev === next ? prev : next))
  }, [value, children])

  const haystack = keywords?.length ? `${text} ${keywords.join(" ")}` : text
  const visible = forceMount || !shouldFilter || !search || filter(haystack, search)
  const active = activeId === id

  return (
    <div
      ref={ref}
      id={id}
      role="option"
      aria-selected={active}
      aria-disabled={disabled || undefined}
      data-slot="command-item"
      data-selected={active || undefined}
      data-disabled={disabled || undefined}
      hidden={!visible}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (!disabled && !active) setActiveId(id)
      }}
      onClick={(event) => {
        onClick?.(event)
        if (!disabled) onSelect?.(text)
      }}
      className={cn(
        "relative flex h-[40px] cursor-pointer items-center gap-[10px] rounded-[14px] px-[12px] text-[13px] outline-none select-none [&[hidden]]:hidden data-disabled:pointer-events-none data-disabled:opacity-40 data-selected:bg-(--ca-tint) data-selected:text-(--ca-tint-ink) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px] [&>svg]:text-muted-foreground data-selected:[&>svg]:text-(--ca-tint-ink)",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ml-auto rounded-full bg-(--ca-sunken) px-[8px] py-[2px] font-ca-mono text-[11px] text-(--ca-muted-2)", className)}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Command palette",
  description = "Search for a command to run…",
  children,
  className,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  hotkey,
  commandProps,
}: {
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  hotkey?: string
  commandProps?: Omit<React.ComponentProps<typeof Command>, "children">
}) {
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )

  React.useEffect(() => {
    if (!hotkey) return
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === hotkey.toLowerCase()) {
        event.preventDefault()
        setOpen(!open)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [hotkey, open, setOpen])

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => setOpen(next)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          data-slot="command-dialog-backdrop"
          className="fixed inset-0 z-50 bg-(--ca-backdrop) backdrop-blur-[4px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
        />
        <DialogPrimitive.Popup
          data-slot="command-dialog"
          className={cn(
            "fixed top-[18vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-[540px] -translate-x-1/2 outline-none transition-[opacity,scale] duration-200 ease-ca data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">{description}</DialogPrimitive.Description>
          <Command {...commandProps}>{children}</Command>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
