"use client"

/**
 * Command · Linen Echo
 * Measured 18px-radius Cmd+K studio command palette (.le-float-6) with a 54px hairline-divided
 * search input, 48px 12px-radius rows highlighting on 4.3% black wash, and Fragment Mono keycaps.
 */

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type CommandCtxValue = {
  search: string
  setSearch: (v: string) => void
  filter: (text: string, search: string) => boolean
}

const CommandCtx = React.createContext<CommandCtxValue | null>(null)

function useCommand() {
  const ctx = React.useContext(CommandCtx)
  if (!ctx) throw new Error("Command subcomponents must be used inside <Command>")
  return ctx
}

function defaultFilter(text: string, search: string) {
  const q = search.trim().toLowerCase()
  if (!q) return true
  return text.toLowerCase().includes(q)
}

function Command({
  className,
  filter = defaultFilter,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  filter?: (text: string, search: string) => boolean
}) {
  const [search, setSearch] = React.useState("")
  const value = React.useMemo(() => ({ search, setSearch, filter }), [search, filter])

  return (
    <CommandCtx.Provider value={value}>
      <div
        data-slot="command"
        className={cn("le-cmd-panel", className)}
        {...props}
      >
        {children}
      </div>
    </CommandCtx.Provider>
  )
}

function CommandDialog({
  open,
  onOpenChange,
  children,
  className,
}: {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="le-scrim-backdrop" />
        <DialogPrimitive.Popup
          data-slot="command-dialog"
          className={cn(
            "fixed top-[14%] left-1/2 z-50 w-[calc(100%-32px)] max-w-[640px] -translate-x-1/2 outline-none",
            className
          )}
        >
          <Command>{children}</Command>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function CommandInput({
  className,
  placeholder = "Search galleries, voices, or commands...",
  ...props
}: React.ComponentProps<"input">) {
  const { search, setSearch } = useCommand()
  return (
    <div
      data-slot="command-input-wrapper"
      className="le-cmd-input-bar"
    >
      <SearchIcon className="size-[16px] shrink-0 text-(--le-muted)" />
      <input
        data-slot="command-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-full w-full bg-transparent font-le-sans text-[14px] leading-[20px] text-foreground placeholder:text-(--le-faint) focus:outline-none",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-list"
      className={cn("flex max-h-[360px] flex-col gap-[4px] overflow-y-auto p-[8px]", className)}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  children = "No matching exhibits or commands.",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-empty"
      className={cn("py-[28px] text-center text-[13px] text-(--le-muted)", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function CommandGroup({
  className,
  heading,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { heading?: React.ReactNode }) {
  return (
    <div data-slot="command-group" className={cn("flex flex-col gap-[2px]", className)} {...props}>
      {heading && (
        <div className="px-[10px] pt-[8px] pb-[4px] text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-faint)">
          {heading}
        </div>
      )}
      {children}
    </div>
  )
}

function CommandSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="command-separator" className={cn("my-[4px] h-[1px] bg-(--le-hair)", className)} {...props} />
}

function CommandItem({
  className,
  value,
  keywords,
  disabled,
  onSelect,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "onSelect"> & {
  value?: string
  keywords?: string[]
  onSelect?: (value: string) => void
}) {
  const { search, filter } = useCommand()
  const labelText = [value ?? "", ...(keywords ?? []), typeof children === "string" ? children : ""].join(" ")
  if (!filter(labelText, search)) return null

  return (
    <button
      type="button"
      data-slot="command-item"
      disabled={disabled}
      onClick={() => onSelect?.(value ?? labelText.trim())}
      className={cn("le-cmd-row le-focus [&_svg]:size-[16px] [&_svg]:text-(--le-muted)", className)}
      {...props}
    >
      {children}
    </button>
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("le-cmd-kbd", className)}
      {...props}
    />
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
